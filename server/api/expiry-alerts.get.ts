import { getDb, pickValue, toNumberOr, toStringOr, type DbRow } from '../utils/db'

interface ExpiryItem {
  id: string
  name: string
  category: string
  stock: number
  price: number
  expiryDate: string
  daysLeft: number
  status: 'expired' | 'critical' | 'warning'
}

function toDateOrNull(value: unknown): Date | null {
  if (!value) {
    return null
  }

  const date = new Date(String(value))
  return Number.isNaN(date.getTime()) ? null : date
}

function pickExpiryDate(row: DbRow): Date | null {
  const raw = pickValue(row, [
    'expiry_date',
    'expiration_date',
    'exp_date',
    'expired_at',
    'expiry',
    'expiration',
    'expire_date',
  ])

  return toDateOrNull(raw)
}

function toExpiryStatus(daysLeft: number): 'expired' | 'critical' | 'warning' {
  if (daysLeft < 0) {
    return 'expired'
  }

  if (daysLeft <= 14) {
    return 'critical'
  }

  return 'warning'
}

export default defineEventHandler(async () => {
  const sql = getDb()

  try {
    let rows: DbRow[] = []

    try {
      rows = await sql<DbRow[]>`select * from products order by 1 limit 500`
    } catch {
      rows = await sql<DbRow[]>`select * from product order by 1 limit 500`
    }

    const now = new Date()
    const msPerDay = 1000 * 60 * 60 * 24

    const items: ExpiryItem[] = rows
      .map((row) => {
        const expiryDateObj = pickExpiryDate(row)
        if (!expiryDateObj) {
          return null
        }

        const daysLeft = Math.ceil((expiryDateObj.getTime() - now.getTime()) / msPerDay)

        // Show items already expired or expiring in the next 90 days.
        if (daysLeft > 90) {
          return null
        }

        return {
          id: toStringOr(pickValue(row, ['id', 'product_id']), 'unknown'),
          name: toStringOr(pickValue(row, ['name', 'product_name']), 'ไม่มีชื่อสินค้า'),
          category: toStringOr(pickValue(row, ['category', 'type']), '-'),
          stock: toNumberOr(pickValue(row, ['stock']), 0),
          price: toNumberOr(pickValue(row, ['price']), 0),
          expiryDate: expiryDateObj.toISOString(),
          daysLeft,
          status: toExpiryStatus(daysLeft),
        } satisfies ExpiryItem
      })
      .filter((item): item is ExpiryItem => Boolean(item))
      .sort((a, b) => a.daysLeft - b.daysLeft)

    return {
      total: items.length,
      expiredCount: items.filter((item) => item.status === 'expired').length,
      criticalCount: items.filter((item) => item.status === 'critical').length,
      warningCount: items.filter((item) => item.status === 'warning').length,
      items,
      generatedAt: new Date().toISOString(),
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to load expiry alerts from DB',
      data: error,
    })
  }
})
