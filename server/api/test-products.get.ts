import postgres from 'postgres'

interface ProductView {
  id: string
  name: string
  brand: string | null
  category: string | null
  type: string | null
  price: number | null
  stock: number | null
  unit: string | null
  description: string | null
  warning: string | null
}

type DbRow = Record<string, unknown>

function pickValue(row: DbRow, keys: string[]): unknown {
  for (const key of keys) {
    const value = row[key]
    if (value !== undefined && value !== null) {
      return value
    }
  }
  return null
}

function toNumberOrNull(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null
  }

  if (typeof value === 'string' && value.trim().length > 0) {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : null
  }

  return null
}

function toProducts(rows: DbRow[]): ProductView[] {
  return rows.map((row) => {
    const rawId = pickValue(row, ['id', 'product_id'])
    const rawName = pickValue(row, ['name', 'product_name'])

    return {
      id: rawId ? String(rawId) : 'unknown',
      name: rawName ? String(rawName) : 'ไม่มีชื่อสินค้า',
      brand: pickValue(row, ['brand']) as string | null,
      category: pickValue(row, ['category']) as string | null,
      type: pickValue(row, ['type']) as string | null,
      price: toNumberOrNull(pickValue(row, ['price'])),
      stock: toNumberOrNull(pickValue(row, ['stock'])),
      unit: pickValue(row, ['unit']) as string | null,
      description: pickValue(row, ['description']) as string | null,
      warning: pickValue(row, ['warning']) as string | null,
    }
  })
}

export default defineEventHandler(async () => {
  const databaseUrl = process.env.DATABASE_URL

  if (!databaseUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: 'DATABASE_URL is not configured',
    })
  }

  const sql = postgres(databaseUrl, { prepare: false })

  try {
    try {
      const productRows = await sql<DbRow[]>`select * from "product" order by 1`

      return {
        sourceTable: 'product',
        count: productRows.length,
        items: toProducts(productRows),
      }
    } catch {
      const productsRows = await sql<DbRow[]>`select * from "products" order by 1`

      return {
        sourceTable: 'products',
        count: productsRows.length,
        items: toProducts(productsRows),
      }
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to load products from database',
      data: error,
    })
  }
})
