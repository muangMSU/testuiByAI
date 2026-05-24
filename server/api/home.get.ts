import { getDb, pickValue, toArrayOfStrings, toNumberOr, toStringOr, type DbRow } from '../utils/db'

interface HomeProfile {
  id: string
  name: string
  age: number
  gender: string
  bloodType: string
  conditions: string[]
  image: string
}

interface HomeDelivery {
  orderId: string
  statusStr: string
  eta: string
}

interface HomeOrderHistoryItem {
  id: string
  title: string
  date: string
  subtitle: string
  priceStr: string
  statusStr: string
  icon: string
  isSuccess?: boolean
}

function mapOrderStatus(status: string): { text: string; isSuccess: boolean } {
  const normalized = status.toLowerCase()

  if (['delivered', 'success', 'completed'].some((item) => normalized.includes(item))) {
    return { text: 'ส่งมอบสำเร็จ', isSuccess: true }
  }

  if (['shipping', 'shipped', 'transit'].some((item) => normalized.includes(item))) {
    return { text: 'อยู่ระหว่างจัดส่ง', isSuccess: false }
  }

  if (['processing', 'preparing', 'pending'].some((item) => normalized.includes(item))) {
    return { text: 'กำลังเตรียมสินค้า', isSuccess: false }
  }

  return { text: 'กำลังดำเนินการ', isSuccess: false }
}

function mapProfile(row?: DbRow): HomeProfile {
  return {
    id: toStringOr(row ? pickValue(row, ['id', 'customer_id', 'code']) : null, 'C001'),
    name: toStringOr(row ? pickValue(row, ['name', 'full_name', 'customer_name']) : null, 'Guest'),
    age: toNumberOr(row ? pickValue(row, ['age']) : null, 0),
    gender: toStringOr(row ? pickValue(row, ['gender', 'sex']) : null, '-'),
    bloodType: toStringOr(row ? pickValue(row, ['blood_type', 'bloodType']) : null, '-'),
    conditions: toArrayOfStrings(row ? pickValue(row, ['conditions', 'medical_conditions']) : null),
    image: toStringOr(
      row ? pickValue(row, ['image', 'image_url', 'avatar', 'avatar_url']) : null,
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop',
    ),
  }
}

function formatDate(input: unknown): string {
  const text = toStringOr(input, '')
  if (!text) {
    return '-'
  }

  const date = new Date(text)
  if (Number.isNaN(date.getTime())) {
    return text
  }

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default defineEventHandler(async () => {
  const sql = getDb()

  try {
    let customerRows: DbRow[] = []

    try {
      customerRows = await sql<DbRow[]>`select * from customers order by 1 limit 1`
    } catch {
      customerRows = await sql<DbRow[]>`select * from customer order by 1 limit 1`
    }

    const orderRows = await sql<DbRow[]>`select * from orders order by 1 desc limit 5`

    const profile = mapProfile(customerRows[0])

    const latestOrder = orderRows[0]
    const latestStatus = mapOrderStatus(toStringOr(latestOrder ? pickValue(latestOrder, ['status']) : null, 'processing'))
    const delivery: HomeDelivery = {
      orderId: toStringOr(latestOrder ? pickValue(latestOrder, ['id', 'order_id']) : null, '-'),
      statusStr: latestStatus.text,
      eta: toStringOr(
        latestOrder ? pickValue(latestOrder, ['eta', 'estimated_delivery', 'delivery_eta']) : null,
        'ยังไม่ระบุ',
      ),
    }

    const orderHistory: HomeOrderHistoryItem[] = orderRows.map((row) => {
      const statusMeta = mapOrderStatus(toStringOr(pickValue(row, ['status']), 'processing'))
      const orderId = toStringOr(pickValue(row, ['id', 'order_id']), '-')
      const amount = toNumberOr(pickValue(row, ['total', 'total_amount', 'amount']), 0)

      return {
        id: orderId,
        title: toStringOr(pickValue(row, ['title', 'order_title']), `คำสั่งซื้อ #${orderId}`),
        subtitle: `${formatDate(pickValue(row, ['order_date', 'created_at', 'date']))} • Order #${orderId}`,
        date: formatDate(pickValue(row, ['order_date', 'created_at', 'date'])),
        priceStr: `$${amount.toFixed(2)}`,
        statusStr: statusMeta.text,
        icon: statusMeta.isSuccess ? 'check_circle' : 'local_shipping',
        isSuccess: statusMeta.isSuccess,
      }
    })

    return {
      profile,
      delivery,
      orderHistory,
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to load home dashboard data from DB',
      data: error,
    })
  }
})
