<script setup lang="ts">
import { useFetch } from 'nuxt/app'
import { computed } from 'vue'

// pages/orders.vue (เทียบเท่าหน้า Checkout Tracking)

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

interface OrdersApiResponse {
  trackingSteps: TrackingStep[]
  orderSummary: OrderSummary
  etaText: string
}

const defaultTrackingSteps: TrackingStep[] = [
  {
    id: 1,
    title: 'ยืนยันคำสั่งซื้อแล้ว',
    description: 'ร้านยาได้รับคำสั่งซื้อของคุณแล้ว',
    time: '10:00 AM',
    icon: 'check',
    status: 'completed'
  },
  {
    id: 2,
    title: 'กำลังดำเนินการ',
    description: 'เภสัชกรกำลังตรวจสอบและจัดเตรียมสินค้าของคุณ',
    time: '10:15 AM',
    icon: 'medication',
    status: 'completed'
  },
  {
    id: 3,
    title: 'จัดส่งแล้ว',
    description: 'พนักงานรับสินค้าไปและกำลังอยู่ระหว่างการจัดส่ง',
    time: '1:30 PM',
    icon: 'local_shipping',
    status: 'current'
  },
  {
    id: 4,
    title: 'ส่งมอบสำเร็จ',
    description: 'กำลังจะมาถึง',
    icon: 'home',
    status: 'pending'
  }
]

const defaultOrderSummary: OrderSummary = {
  items: [
    {
      id: '1',
      name: 'Cetirizine 10mg',
      description: 'บรรเทาภูมิแพ้ • 30 เม็ด',
      price: 12.99
    }
  ] as OrderItem[],
  subtotal: 12.99,
  shipping: 4.99,
  tax: 1.04,
  total: 19.02,
  paymentMethod: 'บัตรเครดิต',
  paymentLast4: '4242'
}

const { data } = await useFetch<OrdersApiResponse>('/api/orders')

const trackingSteps = computed(() => data.value?.trackingSteps || defaultTrackingSteps)
const orderSummary = computed(() => data.value?.orderSummary || defaultOrderSummary)
const etaText = computed(() => data.value?.etaText || 'ยังไม่ระบุ')
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter">
    <!-- Left Column: Map & Timeline -->
    <div class="md:col-span-7 flex flex-col gap-md">
      <!-- Map View -->
      <section class="bg-surface-container-lowest rounded-xl overflow-hidden medical-shadow border border-[#E2E8F0]">
        <div class="h-64 bg-surface-container relative">
          <!-- Placeholder Map Image -->
          <img alt="Delivery Map" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoKH_Wum9GWVfGqket2aE86YNRyJtVydgcZj4LMotLdJ6k5QvZrsGBNobu6i89hnPClhJE7J7RlnryQ8kaTkd9fDpz3H-jBTs31-OC0CyM7CzDxMcXdNVA38qnE-0SCIZapbR3YIMtytijKUr_JIi-av4hCVzNZ-VMpCoWzutUFD-KzJXiysQhf4bF9-65UQYSjw0gWY_Xdl8BnbyHLkhCHrIcnPY3Bzz8HUUcfRmoKf8NTwL-F1bLlBLCVWWJdpagOIjUGt0rrmM"/>
          <div class="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 to-transparent flex items-end p-md">
            <div class="bg-surface-container-lowest px-md py-sm rounded-lg shadow-md border border-outline-variant flex items-center gap-sm">
              <div class="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <span class="material-symbols-outlined">local_shipping</span>
              </div>
              <div>
                <p class="font-label-sm text-label-sm text-on-surface-variant">คาดว่าจะได้รับสินค้า</p>
                <p class="font-headline-md text-headline-md text-primary">{{ etaText }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Tracking Timeline -->
      <section class="bg-surface-container-lowest rounded-xl p-md medical-shadow border border-[#E2E8F0]">
        <h2 class="font-headline-md text-headline-md text-primary mb-md">สถานะการจัดส่ง</h2>
        <div class="relative pl-xs">
          
          <div v-for="(step, index) in trackingSteps" :key="step.id" class="relative flex gap-md" :class="index !== trackingSteps.length - 1 ? 'mb-lg' : ''">
            
            <div v-if="index !== trackingSteps.length - 1" class="timeline-line">
              <div :class="{'timeline-line-active': step.status === 'completed'}"></div>
            </div>
            
            <div class="relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-4 border-surface-container-lowest"
                 :class="{
                   'bg-primary text-on-primary': step.status === 'completed',
                   'bg-primary-container text-primary animate-pulse': step.status === 'current',
                   'bg-surface-container text-outline': step.status === 'pending'
                 }">
              <span class="material-symbols-outlined text-[16px]">{{ step.icon }}</span>
            </div>
            
            <div class="flex-grow pt-xs">
              <h3 class="font-label-md text-label-md" 
                  :class="step.status === 'pending' ? 'text-on-surface-variant' : (step.status === 'current' ? 'text-primary font-bold' : 'text-primary')">
                {{ step.title }}
              </h3>
              <p class="font-body-sm text-body-sm" :class="step.status === 'pending' ? 'text-outline' : 'text-on-surface-variant'">{{ step.description }}</p>
              <p v-if="step.time" class="font-label-sm text-label-sm text-outline mt-xs">{{ step.time }}</p>
            </div>
          </div>

        </div>
      </section>
    </div>

    <!-- Right Column: Order Summary & Payment -->
    <div class="md:col-span-5 flex flex-col gap-md">
      <!-- Order Summary -->
      <section class="bg-surface-container-lowest rounded-xl p-md medical-shadow border-t-4 border-t-primary border-l border-r border-b border-[#E2E8F0]">
        <h2 class="font-headline-md text-headline-md text-primary mb-md border-b border-outline-variant pb-sm">สรุปคำสั่งซื้อ</h2>
        <div class="flex flex-col gap-sm mb-md">
          <!-- Item -->
          <div v-for="item in orderSummary.items" :key="item.id" class="flex justify-between items-start">
            <div class="flex gap-sm items-center">
              <div class="w-12 h-12 bg-surface-container-low rounded-md flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">pill</span>
              </div>
              <div>
                <p class="font-label-md text-label-md text-on-surface">{{ item.name }}</p>
                <p class="font-label-sm text-label-sm text-on-surface-variant">{{ item.description }}</p>
              </div>
            </div>
            <p class="font-label-md text-label-md text-on-surface">${{ item.price.toFixed(2) }}</p>
          </div>
        </div>

        <div class="border-t border-outline-variant pt-md flex flex-col gap-xs">
          <div class="flex justify-between font-body-sm text-body-sm text-on-surface-variant">
            <span>ยอดรวมสินค้า</span>
            <span>${{ orderSummary.subtotal.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between font-body-sm text-body-sm text-on-surface-variant">
            <span>ค่าจัดส่ง</span>
            <span>${{ orderSummary.shipping.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between font-body-sm text-body-sm text-on-surface-variant">
            <span>ภาษี</span>
            <span>${{ orderSummary.tax.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between font-headline-md text-headline-md text-primary mt-sm pt-sm border-t border-outline-variant">
            <span>ยอดรวมสุทธิ</span>
            <span>${{ orderSummary.total.toFixed(2) }}</span>
          </div>
        </div>
      </section>

      <!-- Payment Information -->
      <section class="bg-surface-container-lowest rounded-xl p-md medical-shadow border border-[#E2E8F0]">
        <h2 class="font-headline-md text-headline-md text-primary mb-md border-b border-outline-variant pb-sm">วิธีการชำระเงิน</h2>
        <div class="flex items-center gap-md p-sm border border-outline-variant rounded-lg bg-surface-container-low">
          <div class="w-10 h-10 bg-primary-container text-primary rounded-md flex items-center justify-center">
            <span class="material-symbols-outlined">credit_card</span>
          </div>
          <div class="flex-grow">
            <p class="font-label-md text-label-md text-on-surface">{{ orderSummary.paymentMethod }}</p>
            <p class="font-label-sm text-label-sm text-on-surface-variant">เลขท้าย •••• {{ orderSummary.paymentLast4 }}</p>
          </div>
          <span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 1;">check_circle</span>
        </div>
        <button class="w-full mt-md bg-surface border border-outline-variant text-primary font-label-md text-label-md py-sm rounded-lg hover:bg-surface-container transition-colors flex items-center justify-center gap-xs">
          <span class="material-symbols-outlined text-[18px]">receipt_long</span>
          ดาวน์โหลดใบเสร็จ
        </button>
      </section>
    </div>
  </div>
</template>