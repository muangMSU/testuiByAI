import { b as defineEventHandler, c as createError } from '../../_/nitro.mjs';
import { g as getDb, b as toNumberOr, p as pickValue, c as toStringOr } from '../../_/db.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'postgres';

function toDateOrNull(value) {
  if (!value) {
    return null;
  }
  const date = new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date;
}
function pickExpiryDate(row) {
  const raw = pickValue(row, [
    "expiry_date",
    "expiration_date",
    "exp_date",
    "expired_at",
    "expiry",
    "expiration",
    "expire_date"
  ]);
  return toDateOrNull(raw);
}
function toExpiryStatus(daysLeft) {
  if (daysLeft < 0) {
    return "expired";
  }
  if (daysLeft <= 14) {
    return "critical";
  }
  return "warning";
}
const expiryAlerts_get = defineEventHandler(async () => {
  const sql = getDb();
  try {
    let rows = [];
    try {
      rows = await sql`select * from products order by 1 limit 500`;
    } catch {
      rows = await sql`select * from product order by 1 limit 500`;
    }
    const now = /* @__PURE__ */ new Date();
    const msPerDay = 1e3 * 60 * 60 * 24;
    const items = rows.map((row) => {
      const expiryDateObj = pickExpiryDate(row);
      if (!expiryDateObj) {
        return null;
      }
      const daysLeft = Math.ceil((expiryDateObj.getTime() - now.getTime()) / msPerDay);
      if (daysLeft > 90) {
        return null;
      }
      return {
        id: toStringOr(pickValue(row, ["id", "product_id"]), "unknown"),
        name: toStringOr(pickValue(row, ["name", "product_name"]), "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E0A\u0E37\u0E48\u0E2D\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32"),
        category: toStringOr(pickValue(row, ["category", "type"]), "-"),
        stock: toNumberOr(pickValue(row, ["stock"]), 0),
        price: toNumberOr(pickValue(row, ["price"]), 0),
        expiryDate: expiryDateObj.toISOString(),
        daysLeft,
        status: toExpiryStatus(daysLeft)
      };
    }).filter((item) => Boolean(item)).sort((a, b) => a.daysLeft - b.daysLeft);
    return {
      total: items.length,
      expiredCount: items.filter((item) => item.status === "expired").length,
      criticalCount: items.filter((item) => item.status === "critical").length,
      warningCount: items.filter((item) => item.status === "warning").length,
      items,
      generatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to load expiry alerts from DB",
      data: error
    });
  }
});

export { expiryAlerts_get as default };
//# sourceMappingURL=expiry-alerts.get.mjs.map
