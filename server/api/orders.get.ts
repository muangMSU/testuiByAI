import { getDb, pickValue, toNumberOr, toStringOr, type DbRow } from '../utils/db'

interface TrackingStep {
  id: number
  title: string
  description: string
  time?: string
  icon: string
  status: 'completed' | 'current' | 'pending'
}

interface OrderItem {
  id: string
  name: string
  description: string
  price: number
}

interface OrderSummary {
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  paymentMethod: string
  paymentLast4: string
}

function toTrackingSteps(status: string): TrackingStep[] {
  const normalized = status.toLowerCase()
  const shipped = ['shipping', 'shipped', 'transit'].some((item) => normalized.includes(item))
  const delivered = ['delivered', 'success', 'completed'].some((item) => normalized.includes(item))

  return [
    {
      id: 1,
      title: 'ยืนยันคำสั่งซื้อแล้ว',
      description: 'ร้านยาได้รับคำสั่งซื้อของคุณแล้ว',
      icon: 'check',
      status: 'completed',
    },
    {
      id: 2,
      title: 'กำลังดำเนินการ',
      description: 'เภสัชกรกำลังตรวจสอบและจัดเตรียมสินค้าของคุณ',
      icon: 'medication',
      status: 'completed',
    },
    {
      id: 3,
      title: 'จัดส่งแล้ว',
      description: 'พนักงานรับสินค้าไปและกำลังอยู่ระหว่างการจัดส่ง',
      icon: 'local_shipping',
      status: delivered ? 'completed' : shipped ? 'current' : 'pending',
    },
    {
      id: 4,
      title: 'ส่งมอบสำเร็จ',
      description: delivered ? 'จัดส่งเรียบร้อยแล้ว' : 'กำลังจะมาถึง',
      icon: 'home',
      status: delivered ? 'current' : 'pending',
    },
  ]
}

export default defineEventHandler(async () => {
  const sql = getDb()

  try {
    const orderRows = await sql<DbRow[]>`select * from orders order by 1 desc limit 1`

    const latestOrder = orderRows[0]
    if (!latestOrder) {
      return {
        trackingSteps: toTrackingSteps('pending'),
        orderSummary: {
          items: [],
          subtotal: 0,
          shipping: 0,
          tax: 0,
          total: 0,
          paymentMethod: '-',
          paymentLast4: '----',
        } satisfies OrderSummary,
        etaText: 'ยังไม่ระบุ',
      }
    }

    const orderId = toStringOr(pickValue(latestOrder, ['id', 'order_id']), '')

    const itemRows = await sql<DbRow[]>`
      select oi.*, p.name as product_name, p.description as product_description
      from order_items oi
      left join products p on p.id::text = oi.product_id::text
      where oi.order_id::text = ${orderId}
      order by oi.item_index nulls last, oi.id
    `

    const items: OrderItem[] = itemRows.map((row, index) => ({
      id: toStringOr(pickValue(row, ['id']), String(index + 1)),
      name: toStringOr(pickValue(row, ['product_name', 'name']), 'สินค้าไม่ระบุชื่อ'),
      description: toStringOr(pickValue(row, ['product_description', 'description']), '-'),
      price: toNumberOr(pickValue(row, ['price', 'unit_price']), 0),
    }))

    const subtotal = items.reduce((sum, item) => sum + item.price, 0)
    const shipping = toNumberOr(pickValue(latestOrder, ['shipping', 'shipping_fee']), 4.99)
    const tax = toNumberOr(pickValue(latestOrder, ['tax']), Number((subtotal * 0.07).toFixed(2)))
    const total = toNumberOr(pickValue(latestOrder, ['total', 'total_amount']), subtotal + shipping + tax)
    const status = toStringOr(pickValue(latestOrder, ['status']), 'pending')

    return {
      trackingSteps: toTrackingSteps(status),
      orderSummary: {
        items,
        subtotal,
        shipping,
        tax,
        total,
        paymentMethod: toStringOr(pickValue(latestOrder, ['payment_method']), 'บัตรเครดิต'),
        paymentLast4: toStringOr(pickValue(latestOrder, ['payment_last4']), '4242'),
      } satisfies OrderSummary,
      etaText: toStringOr(pickValue(latestOrder, ['eta', 'estimated_delivery', 'delivery_eta']), 'ยังไม่ระบุ'),
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to load order tracking data from DB',
      data: error,
    })
  }
})
