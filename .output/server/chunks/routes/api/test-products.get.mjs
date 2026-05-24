import { b as defineEventHandler, c as createError } from '../../_/nitro.mjs';
import postgres from 'postgres';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

function pickValue(row, keys) {
  for (const key of keys) {
    const value = row[key];
    if (value !== void 0 && value !== null) {
      return value;
    }
  }
  return null;
}
function toNumberOrNull(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}
function toProducts(rows) {
  return rows.map((row) => {
    const rawId = pickValue(row, ["id", "product_id"]);
    const rawName = pickValue(row, ["name", "product_name"]);
    return {
      id: rawId ? String(rawId) : "unknown",
      name: rawName ? String(rawName) : "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E0A\u0E37\u0E48\u0E2D\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32",
      brand: pickValue(row, ["brand"]),
      category: pickValue(row, ["category"]),
      type: pickValue(row, ["type"]),
      price: toNumberOrNull(pickValue(row, ["price"])),
      stock: toNumberOrNull(pickValue(row, ["stock"])),
      unit: pickValue(row, ["unit"]),
      description: pickValue(row, ["description"]),
      warning: pickValue(row, ["warning"])
    };
  });
}
const testProducts_get = defineEventHandler(async () => {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: "DATABASE_URL is not configured"
    });
  }
  const sql = postgres(databaseUrl, { prepare: false });
  try {
    try {
      const productRows = await sql`select * from "product" order by 1`;
      return {
        sourceTable: "product",
        count: productRows.length,
        items: toProducts(productRows)
      };
    } catch {
      const productsRows = await sql`select * from "products" order by 1`;
      return {
        sourceTable: "products",
        count: productsRows.length,
        items: toProducts(productsRows)
      };
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to load products from database",
      data: error
    });
  }
});

export { testProducts_get as default };
//# sourceMappingURL=test-products.get.mjs.map
