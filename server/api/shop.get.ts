import { getDb, pickValue, toNumberOr, toStringOr, type DbRow } from '../utils/db'

interface ShopProduct {
  id: string
  name: string
  description: string
  price: number
  rating: number
  reviews: number
  image: string
  isSafe: boolean
  isWarning: boolean
  warningText?: string
  warningReason?: string
}

export default defineEventHandler(async () => {
  const sql = getDb()

  try {
    let rows: DbRow[] = []

    try {
      rows = await sql<DbRow[]>`select * from products order by 1 limit 50`
    } catch {
      rows = await sql<DbRow[]>`select * from product order by 1 limit 50`
    }

    const products: ShopProduct[] = rows.map((row) => {
      const warning = toStringOr(pickValue(row, ['warning', 'warning_text']), '')
      const hasWarning = warning.length > 0 && warning !== '-'
      const price = toNumberOr(pickValue(row, ['price']), 0)

      return {
        id: toStringOr(pickValue(row, ['id', 'product_id']), crypto.randomUUID()),
        name: toStringOr(pickValue(row, ['name', 'product_name']), 'ไม่มีชื่อสินค้า'),
        description: toStringOr(pickValue(row, ['description', 'detail']), 'ไม่มีรายละเอียด'),
        price,
        rating: toNumberOr(pickValue(row, ['rating']), hasWarning ? 0 : 4.7),
        reviews: toNumberOr(pickValue(row, ['reviews', 'review_count']), hasWarning ? 0 : 1),
        image: toStringOr(
          pickValue(row, ['image', 'image_url', 'thumbnail', 'thumbnail_url']),
          'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=640&auto=format&fit=crop',
        ),
        isSafe: !hasWarning,
        isWarning: hasWarning,
        warningText: hasWarning ? 'ตรวจพบข้อขัดแย้ง' : undefined,
        warningReason: hasWarning ? warning : undefined,
      }
    })

    return {
      products,
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to load shop data from DB',
      data: error,
    })
  }
})
