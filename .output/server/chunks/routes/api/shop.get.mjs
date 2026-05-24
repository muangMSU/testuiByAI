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

const shop_get = defineEventHandler(async () => {
  const sql = getDb();
  try {
    let rows = [];
    try {
      rows = await sql`select * from products order by 1 limit 50`;
    } catch {
      rows = await sql`select * from product order by 1 limit 50`;
    }
    const products = rows.map((row) => {
      const warning = toStringOr(pickValue(row, ["warning", "warning_text"]), "");
      const hasWarning = warning.length > 0 && warning !== "-";
      const price = toNumberOr(pickValue(row, ["price"]), 0);
      return {
        id: toStringOr(pickValue(row, ["id", "product_id"]), crypto.randomUUID()),
        name: toStringOr(pickValue(row, ["name", "product_name"]), "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E0A\u0E37\u0E48\u0E2D\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32"),
        description: toStringOr(pickValue(row, ["description", "detail"]), "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14"),
        price,
        rating: toNumberOr(pickValue(row, ["rating"]), hasWarning ? 0 : 4.7),
        reviews: toNumberOr(pickValue(row, ["reviews", "review_count"]), hasWarning ? 0 : 1),
        image: toStringOr(
          pickValue(row, ["image", "image_url", "thumbnail", "thumbnail_url"]),
          "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=640&auto=format&fit=crop"
        ),
        isSafe: !hasWarning,
        isWarning: hasWarning,
        warningText: hasWarning ? "\u0E15\u0E23\u0E27\u0E08\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E02\u0E31\u0E14\u0E41\u0E22\u0E49\u0E07" : void 0,
        warningReason: hasWarning ? warning : void 0
      };
    });
    return {
      products
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to load shop data from DB",
      data: error
    });
  }
});

export { shop_get as default };
//# sourceMappingURL=shop.get.mjs.map
