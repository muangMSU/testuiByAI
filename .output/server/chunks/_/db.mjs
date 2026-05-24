import { c as createError } from './nitro.mjs';
import postgres from 'postgres';

function getDb() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: "DATABASE_URL is not configured"
    });
  }
  return postgres(databaseUrl, { prepare: false });
}
function pickValue(row, keys) {
  for (const key of keys) {
    const value = row[key];
    if (value !== void 0 && value !== null) {
      return value;
    }
  }
  return null;
}
function toStringOr(value, fallback) {
  if (value === void 0 || value === null) {
    return fallback;
  }
  const text = String(value).trim();
  return text.length > 0 ? text : fallback;
}
function toNumberOr(value, fallback) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return fallback;
}
function toBooleanOr(value, fallback) {
  if (typeof value === "boolean") {
    return value;
  }
  if (typeof value === "number") {
    return value !== 0;
  }
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (["true", "1", "yes", "y"].includes(normalized)) {
      return true;
    }
    if (["false", "0", "no", "n"].includes(normalized)) {
      return false;
    }
  }
  return fallback;
}
function toArrayOfStrings(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) {
      return [];
    }
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
    }
    return trimmed.split(",").map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

export { toBooleanOr as a, toNumberOr as b, toStringOr as c, getDb as g, pickValue as p, toArrayOfStrings as t };
//# sourceMappingURL=db.mjs.map
