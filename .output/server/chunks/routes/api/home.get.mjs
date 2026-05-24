import { b as defineEventHandler, c as createError } from '../../_/nitro.mjs';
import { g as getDb, c as toStringOr, p as pickValue, b as toNumberOr, t as toArrayOfStrings } from '../../_/db.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'postgres';

function mapOrderStatus(status) {
  const normalized = status.toLowerCase();
  if (["delivered", "success", "completed"].some((item) => normalized.includes(item))) {
    return { text: "\u0E2A\u0E48\u0E07\u0E21\u0E2D\u0E1A\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08", isSuccess: true };
  }
  if (["shipping", "shipped", "transit"].some((item) => normalized.includes(item))) {
    return { text: "\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07", isSuccess: false };
  }
  if (["processing", "preparing", "pending"].some((item) => normalized.includes(item))) {
    return { text: "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E15\u0E23\u0E35\u0E22\u0E21\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32", isSuccess: false };
  }
  return { text: "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23", isSuccess: false };
}
function mapProfile(row) {
  return {
    id: toStringOr(row ? pickValue(row, ["id", "customer_id", "code"]) : null, "C001"),
    name: toStringOr(row ? pickValue(row, ["name", "full_name", "customer_name"]) : null, "Guest"),
    age: toNumberOr(row ? pickValue(row, ["age"]) : null, 0),
    gender: toStringOr(row ? pickValue(row, ["gender", "sex"]) : null, "-"),
    bloodType: toStringOr(row ? pickValue(row, ["blood_type", "bloodType"]) : null, "-"),
    conditions: toArrayOfStrings(row ? pickValue(row, ["conditions", "medical_conditions"]) : null),
    image: toStringOr(
      row ? pickValue(row, ["image", "image_url", "avatar", "avatar_url"]) : null,
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop"
    )
  };
}
function formatDate(input) {
  const text = toStringOr(input, "");
  if (!text) {
    return "-";
  }
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) {
    return text;
  }
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
const home_get = defineEventHandler(async () => {
  const sql = getDb();
  try {
    let customerRows = [];
    try {
      customerRows = await sql`select * from customers order by 1 limit 1`;
    } catch {
      customerRows = await sql`select * from customer order by 1 limit 1`;
    }
    const orderRows = await sql`select * from orders order by 1 desc limit 5`;
    const profile = mapProfile(customerRows[0]);
    const latestOrder = orderRows[0];
    const latestStatus = mapOrderStatus(toStringOr(latestOrder ? pickValue(latestOrder, ["status"]) : null, "processing"));
    const delivery = {
      orderId: toStringOr(latestOrder ? pickValue(latestOrder, ["id", "order_id"]) : null, "-"),
      statusStr: latestStatus.text,
      eta: toStringOr(
        latestOrder ? pickValue(latestOrder, ["eta", "estimated_delivery", "delivery_eta"]) : null,
        "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38"
      )
    };
    const orderHistory = orderRows.map((row) => {
      const statusMeta = mapOrderStatus(toStringOr(pickValue(row, ["status"]), "processing"));
      const orderId = toStringOr(pickValue(row, ["id", "order_id"]), "-");
      const amount = toNumberOr(pickValue(row, ["total", "total_amount", "amount"]), 0);
      return {
        id: orderId,
        title: toStringOr(pickValue(row, ["title", "order_title"]), `\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D #${orderId}`),
        subtitle: `${formatDate(pickValue(row, ["order_date", "created_at", "date"]))} \u2022 Order #${orderId}`,
        date: formatDate(pickValue(row, ["order_date", "created_at", "date"])),
        priceStr: `$${amount.toFixed(2)}`,
        statusStr: statusMeta.text,
        icon: statusMeta.isSuccess ? "check_circle" : "local_shipping",
        isSuccess: statusMeta.isSuccess
      };
    });
    return {
      profile,
      delivery,
      orderHistory
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to load home dashboard data from DB",
      data: error
    });
  }
});

export { home_get as default };
//# sourceMappingURL=home.get.mjs.map
