import { getQuery } from 'h3'
import { getDb, pickValue, toBooleanOr, toNumberOr, toStringOr, type DbRow } from '../utils/db'

interface ProductDetails {
  id: string
  name: string
  subtitle: string
  price: number
  inStock: boolean
  isOriginal: boolean
  image: string
}

interface AIInsight {
  title: string
  description: string
}

interface RelatedProduct {
  id: string
  name: string
  description: string
  price: number
  image: string
}

export default defineEventHandler(async (event) => {
  const sql = getDb()
  const query = getQuery(event)
  const requestedId = typeof query.id === 'string' ? query.id : ''

  try {
    let selectedRows: DbRow[] = []

    if (requestedId) {
      selectedRows = await sql<DbRow[]>`select * from products where id::text = ${requestedId} limit 1`
    }

    if (selectedRows.length === 0) {
      selectedRows = await sql<DbRow[]>`select * from products order by 1 limit 1`
    }

    const productRow = selectedRows[0]
    if (!productRow) {
      throw createError({
        statusCode: 404,
        statusMessage: 'No product found',
      })
    }

    const productId = toStringOr(pickValue(productRow, ['id', 'product_id']), '1')

    const relatedRows = await sql<DbRow[]>`
      select * from products
      where id::text <> ${productId}
      order by 1
      limit 6
    `

    let faqRows: DbRow[] = []
    try {
      faqRows = await sql<DbRow[]>`select * from symptoms_faq order by 1 limit 1`
    } catch {
      faqRows = []
    }

    const product: ProductDetails = {
      id: productId,
      name: toStringOr(pickValue(productRow, ['name', 'product_name']), 'ไม่มีชื่อสินค้า'),
      subtitle: toStringOr(
        pickValue(productRow, ['type', 'subtitle', 'category']),
        'ข้อมูลยา',
      ),
      price: toNumberOr(pickValue(productRow, ['price']), 0),
      inStock: toNumberOr(pickValue(productRow, ['stock']), 0) > 0,
      isOriginal: toBooleanOr(pickValue(productRow, ['is_original', 'original']), true),
      image: toStringOr(
        pickValue(productRow, ['image', 'image_url', 'thumbnail', 'thumbnail_url']),
        'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=640&auto=format&fit=crop',
      ),
    }

    const insight: AIInsight = {
      title: `แนะนำสำหรับผู้ใช้ ${toStringOr(pickValue(productRow, ['customer_id']), 'ทั่วไป')}`,
      description: toStringOr(
        pickValue(faqRows[0] || {}, ['answer', 'advice', 'description']),
        'จากข้อมูลสุขภาพเบื้องต้น ยานี้เหมาะสำหรับบรรเทาอาการตามข้อบ่งใช้ โปรดอ่านคำเตือนก่อนใช้ยาและปรึกษาเภสัชกรหากมีโรคประจำตัว',
      ),
    }

    const relatedProducts: RelatedProduct[] = relatedRows.map((row) => ({
      id: toStringOr(pickValue(row, ['id', 'product_id']), crypto.randomUUID()),
      name: toStringOr(pickValue(row, ['name', 'product_name']), 'สินค้าแนะนำ'),
      description: toStringOr(pickValue(row, ['description']), '-'),
      price: toNumberOr(pickValue(row, ['price']), 0),
      image: toStringOr(
        pickValue(row, ['image', 'image_url', 'thumbnail', 'thumbnail_url']),
        'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=640&auto=format&fit=crop',
      ),
    }))

    return {
      product,
      insight,
      relatedProducts,
    }
  } catch (error) {
    if (typeof error === 'object' && error && 'statusCode' in error) {
      throw error
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to load product detail from DB',
      data: error,
    })
  }
})
