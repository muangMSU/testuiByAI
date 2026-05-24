<script setup lang="ts">
import { useFetch } from 'nuxt/app'
import { computed } from 'vue'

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

interface ExpiryAlertsResponse {
  total: number
  expiredCount: number
  criticalCount: number
  warningCount: number
  generatedAt: string
  items: ExpiryItem[]
}

const { data, pending, error, refresh } = await useFetch<ExpiryAlertsResponse>('/api/expiry-alerts')

const items = computed(() => data.value?.items || [])
const stats = computed(() => ({
  total: data.value?.total || 0,
  expired: data.value?.expiredCount || 0,
  critical: data.value?.criticalCount || 0,
  warning: data.value?.warningCount || 0,
}))

function formatDate(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) {
    return '-'
  }

  return date.toLocaleDateString('th-TH', { day: '2-digit', month: 'short', year: 'numeric' })
}

function statusLabel(status: ExpiryItem['status']): string {
  if (status === 'expired') {
    return 'หมดอายุแล้ว'
  }
  if (status === 'critical') {
    return 'ใกล้หมดอายุ (วิกฤต)'
  }
  return 'ใกล้หมดอายุ'
}
</script>

<template>
  <section class="space-y-md">
    <header class="flex flex-wrap items-start justify-between gap-sm">
      <div>
        <h1 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">แจ้งเตือนสินค้าใกล้หมดอายุ</h1>
        <p class="font-body-md text-body-md text-on-surface-variant mt-xs">ดึงข้อมูลจากฐานข้อมูลแบบเรียลไทม์เพื่อติดตามความเสี่ยงสต็อกสินค้า</p>
      </div>

      <button
        type="button"
        class="h-10 rounded-lg border border-outline px-md font-label-md text-label-md text-on-surface hover:bg-surface-container-low transition-colors"
        @click="refresh()"
      >
        รีเฟรช
      </button>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-sm">
      <article class="rounded-xl border border-outline-variant bg-surface p-md">
        <p class="font-body-sm text-body-sm text-on-surface-variant">ทั้งหมด</p>
        <p class="font-headline-md text-headline-md text-primary mt-xs">{{ stats.total }}</p>
      </article>
      <article class="rounded-xl border border-error/40 bg-error-container/60 p-md">
        <p class="font-body-sm text-body-sm text-on-surface-variant">หมดอายุแล้ว</p>
        <p class="font-headline-md text-headline-md text-error mt-xs">{{ stats.expired }}</p>
      </article>
      <article class="rounded-xl border border-error/30 bg-error-container/40 p-md">
        <p class="font-body-sm text-body-sm text-on-surface-variant">วิกฤต (<= 14 วัน)</p>
        <p class="font-headline-md text-headline-md text-error mt-xs">{{ stats.critical }}</p>
      </article>
      <article class="rounded-xl border border-outline-variant bg-surface p-md">
        <p class="font-body-sm text-body-sm text-on-surface-variant">เตือน (<= 90 วัน)</p>
        <p class="font-headline-md text-headline-md text-primary mt-xs">{{ stats.warning }}</p>
      </article>
    </div>

    <div v-if="pending" class="rounded-xl border border-outline-variant bg-surface-container-low p-md text-on-surface-variant">
      กำลังโหลดข้อมูลสินค้าใกล้หมดอายุ...
    </div>

    <div v-else-if="error" class="rounded-xl border border-error bg-error-container p-md text-error">
      โหลดข้อมูลไม่สำเร็จ: {{ error.message }}
    </div>

    <div v-else-if="!items.length" class="rounded-xl border border-outline-variant bg-surface p-md text-on-surface-variant">
      ไม่พบข้อมูลวันหมดอายุในสินค้าที่อยู่ในระบบ (หรือยังไม่มีรายการที่ใกล้หมดอายุในช่วง 90 วัน)
    </div>

    <div v-else class="space-y-sm">
      <article
        v-for="item in items"
        :key="item.id"
        class="rounded-xl border p-md"
        :class="item.status === 'expired' ? 'border-error bg-error-container/40' : item.status === 'critical' ? 'border-error/40 bg-error-container/20' : 'border-outline-variant bg-surface'"
      >
        <div class="flex flex-wrap items-start justify-between gap-sm">
          <div>
            <h3 class="font-headline-md text-headline-md text-on-surface">{{ item.name }}</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant mt-xs">รหัสสินค้า: {{ item.id }} • หมวดหมู่: {{ item.category }}</p>
          </div>

          <span
            class="inline-flex items-center rounded-full px-sm py-xs font-label-sm text-label-sm"
            :class="item.status === 'expired' ? 'bg-error text-on-error' : item.status === 'critical' ? 'bg-error-container text-error' : 'bg-surface-container-high text-on-surface'"
          >
            {{ statusLabel(item.status) }}
          </span>
        </div>

        <div class="mt-sm grid grid-cols-1 md:grid-cols-4 gap-sm text-body-sm">
          <div>
            <p class="text-on-surface-variant">วันหมดอายุ</p>
            <p class="text-on-surface font-medium">{{ formatDate(item.expiryDate) }}</p>
          </div>
          <div>
            <p class="text-on-surface-variant">คงเหลือ</p>
            <p class="text-on-surface font-medium">{{ item.stock }}</p>
          </div>
          <div>
            <p class="text-on-surface-variant">ราคา</p>
            <p class="text-on-surface font-medium">{{ item.price.toFixed(2) }} บาท</p>
          </div>
          <div>
            <p class="text-on-surface-variant">เหลือเวลา</p>
            <p class="font-medium" :class="item.daysLeft < 0 ? 'text-error' : item.daysLeft <= 14 ? 'text-error' : 'text-primary'">
              {{ item.daysLeft < 0 ? `เลยมา ${Math.abs(item.daysLeft)} วัน` : `${item.daysLeft} วัน` }}
            </p>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
