import { b as defineEventHandler, k as getQuery, c as createError } from '../../_/nitro.mjs';
import { g as getDb, c as toStringOr, p as pickValue, a as toBooleanOr, b as toNumberOr } from '../../_/db.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'postgres';

const productDetail_get = defineEventHandler(async (event) => {
  const sql = getDb();
  const query = getQuery(event);
  const requestedId = typeof query.id === "string" ? query.id : "";
  try {
    let selectedRows = [];
    if (requestedId) {
      selectedRows = await sql`select * from products where id::text = ${requestedId} limit 1`;
    }
    if (selectedRows.length === 0) {
      selectedRows = await sql`select * from products order by 1 limit 1`;
    }
    const productRow = selectedRows[0];
    if (!productRow) {
      throw createError({
        statusCode: 404,
        statusMessage: "No product found"
      });
    }
    const productId = toStringOr(pickValue(productRow, ["id", "product_id"]), "1");
    const relatedRows = await sql`
      select * from products
      where id::text <> ${productId}
      order by 1
      limit 6
    `;
    let faqRows = [];
    try {
      faqRows = await sql`select * from symptoms_faq order by 1 limit 1`;
    } catch {
      faqRows = [];
    }
    const product = {
      id: productId,
      name: toStringOr(pickValue(productRow, ["name", "product_name"]), "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E0A\u0E37\u0E48\u0E2D\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32"),
      subtitle: toStringOr(
        pickValue(productRow, ["type", "subtitle", "category"]),
        "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E22\u0E32"
      ),
      price: toNumberOr(pickValue(productRow, ["price"]), 0),
      inStock: toNumberOr(pickValue(productRow, ["stock"]), 0) > 0,
      isOriginal: toBooleanOr(pickValue(productRow, ["is_original", "original"]), true),
      image: toStringOr(
        pickValue(productRow, ["image", "image_url", "thumbnail", "thumbnail_url"]),
        "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=640&auto=format&fit=crop"
      )
    };
    const insight = {
      title: `\u0E41\u0E19\u0E30\u0E19\u0E33\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 ${toStringOr(pickValue(productRow, ["customer_id"]), "\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B")}`,
      description: toStringOr(
        pickValue(faqRows[0] || {}, ["answer", "advice", "description"]),
        "\u0E08\u0E32\u0E01\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2A\u0E38\u0E02\u0E20\u0E32\u0E1E\u0E40\u0E1A\u0E37\u0E49\u0E2D\u0E07\u0E15\u0E49\u0E19 \u0E22\u0E32\u0E19\u0E35\u0E49\u0E40\u0E2B\u0E21\u0E32\u0E30\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E1A\u0E23\u0E23\u0E40\u0E17\u0E32\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E15\u0E32\u0E21\u0E02\u0E49\u0E2D\u0E1A\u0E48\u0E07\u0E43\u0E0A\u0E49 \u0E42\u0E1B\u0E23\u0E14\u0E2D\u0E48\u0E32\u0E19\u0E04\u0E33\u0E40\u0E15\u0E37\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19\u0E43\u0E0A\u0E49\u0E22\u0E32\u0E41\u0E25\u0E30\u0E1B\u0E23\u0E36\u0E01\u0E29\u0E32\u0E40\u0E20\u0E2A\u0E31\u0E0A\u0E01\u0E23\u0E2B\u0E32\u0E01\u0E21\u0E35\u0E42\u0E23\u0E04\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E15\u0E31\u0E27"
      )
    };
    const relatedProducts = relatedRows.map((row) => ({
      id: toStringOr(pickValue(row, ["id", "product_id"]), crypto.randomUUID()),
      name: toStringOr(pickValue(row, ["name", "product_name"]), "\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E41\u0E19\u0E30\u0E19\u0E33"),
      description: toStringOr(pickValue(row, ["description"]), "-"),
      price: toNumberOr(pickValue(row, ["price"]), 0),
      image: toStringOr(
        pickValue(row, ["image", "image_url", "thumbnail", "thumbnail_url"]),
        "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=640&auto=format&fit=crop"
      )
    }));
    return {
      product,
      insight,
      relatedProducts
    };
  } catch (error) {
    if (typeof error === "object" && error && "statusCode" in error) {
      throw error;
    }
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to load product detail from DB",
      data: error
    });
  }
});

export { productDetail_get as default };
//# sourceMappingURL=product-detail.get.mjs.map
