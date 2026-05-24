import { b as defineEventHandler, c as createError } from '../../_/nitro.mjs';
import { g as getDb, c as toStringOr, p as pickValue, b as toNumberOr } from '../../_/db.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'postgres';

function toTrackingSteps(status) {
  const normalized = status.toLowerCase();
  const shipped = ["shipping", "shipped", "transit"].some((item) => normalized.includes(item));
  const delivered = ["delivered", "success", "completed"].some((item) => normalized.includes(item));
  return [
    {
      id: 1,
      title: "\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E41\u0E25\u0E49\u0E27",
      description: "\u0E23\u0E49\u0E32\u0E19\u0E22\u0E32\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13\u0E41\u0E25\u0E49\u0E27",
      icon: "check",
      status: "completed"
    },
    {
      id: 2,
      title: "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23",
      description: "\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E01\u0E23\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E41\u0E25\u0E30\u0E08\u0E31\u0E14\u0E40\u0E15\u0E23\u0E35\u0E22\u0E21\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13",
      icon: "medication",
      status: "completed"
    },
    {
      id: 3,
      title: "\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27",
      description: "\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19\u0E23\u0E31\u0E1A\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E44\u0E1B\u0E41\u0E25\u0E30\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E01\u0E32\u0E23\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07",
      icon: "local_shipping",
      status: delivered ? "completed" : shipped ? "current" : "pending"
    },
    {
      id: 4,
      title: "\u0E2A\u0E48\u0E07\u0E21\u0E2D\u0E1A\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08",
      description: delivered ? "\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07\u0E40\u0E23\u0E35\u0E22\u0E1A\u0E23\u0E49\u0E2D\u0E22\u0E41\u0E25\u0E49\u0E27" : "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E08\u0E30\u0E21\u0E32\u0E16\u0E36\u0E07",
      icon: "home",
      status: delivered ? "current" : "pending"
    }
  ];
}
const orders_get = defineEventHandler(async () => {
  const sql = getDb();
  try {
    const orderRows = await sql`select * from orders order by 1 desc limit 1`;
    const latestOrder = orderRows[0];
    if (!latestOrder) {
      return {
        trackingSteps: toTrackingSteps("pending"),
        orderSummary: {
          items: [],
          subtotal: 0,
          shipping: 0,
          tax: 0,
          total: 0,
          paymentMethod: "-",
          paymentLast4: "----"
        },
        etaText: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38"
      };
    }
    const orderId = toStringOr(pickValue(latestOrder, ["id", "order_id"]), "");
    const itemRows = await sql`
      select oi.*, p.name as product_name, p.description as product_description
      from order_items oi
      left join products p on p.id::text = oi.product_id::text
      where oi.order_id::text = ${orderId}
      order by oi.item_index nulls last, oi.id
    `;
    const items = itemRows.map((row, index) => ({
      id: toStringOr(pickValue(row, ["id"]), String(index + 1)),
      name: toStringOr(pickValue(row, ["product_name", "name"]), "\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38\u0E0A\u0E37\u0E48\u0E2D"),
      description: toStringOr(pickValue(row, ["product_description", "description"]), "-"),
      price: toNumberOr(pickValue(row, ["price", "unit_price"]), 0)
    }));
    const subtotal = items.reduce((sum, item) => sum + item.price, 0);
    const shipping = toNumberOr(pickValue(latestOrder, ["shipping", "shipping_fee"]), 4.99);
    const tax = toNumberOr(pickValue(latestOrder, ["tax"]), Number((subtotal * 0.07).toFixed(2)));
    const total = toNumberOr(pickValue(latestOrder, ["total", "total_amount"]), subtotal + shipping + tax);
    const status = toStringOr(pickValue(latestOrder, ["status"]), "pending");
    return {
      trackingSteps: toTrackingSteps(status),
      orderSummary: {
        items,
        subtotal,
        shipping,
        tax,
        total,
        paymentMethod: toStringOr(pickValue(latestOrder, ["payment_method"]), "\u0E1A\u0E31\u0E15\u0E23\u0E40\u0E04\u0E23\u0E14\u0E34\u0E15"),
        paymentLast4: toStringOr(pickValue(latestOrder, ["payment_last4"]), "4242")
      },
      etaText: toStringOr(pickValue(latestOrder, ["eta", "estimated_delivery", "delivery_eta"]), "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38")
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to load order tracking data from DB",
      data: error
    });
  }
});

export { orders_get as default };
//# sourceMappingURL=orders.get.mjs.map
