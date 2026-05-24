<script setup lang="ts">
import { useFetch } from 'nuxt/app'
import { computed, ref } from 'vue'

// pages/recommendations.vue (เทียบเท่าหน้า Product List with Enhanced Safety Warnings)

interface ProductRecommendation {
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

const searchQuery = ref('ภูมิแพ้ / น้ำมูกไหล')

interface ShopApiResponse {
  products: ProductRecommendation[]
}

const defaultProducts: ProductRecommendation[] = [
  {
    id: 'p1',
    name: 'ลอราทาดีน 10 มก.',
    description: 'ยาแก้แพ้สูตรไม่ง่วง เพื่อการบรรเทาอาการจามและน้ำมูกไหลตลอด 24 ชั่วโมง',
    price: 12.99,
    rating: 4.8,
    reviews: 120,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_kDnIuGCY33UmoBVYzhQUeAz6WjSZcO4S2ipvbCc3AxHh-CzYE4DnrQcvVxSDzAFStBLDEHHJyAnWbrx5yoFndo87ZBA3imE3FisUt0YevWUzUuWYDl_Pc_0lZQtRiNIaBY2AxzdIrF-RabHT-3k9atLGccHBTzmQjlcbioY1u7-WwsTRtEpYhUx59D1SijjHixquWKzfKf_QoGyBwvvzFA4HxJeVOzdZfko1f2rA4rwgMqwhFKE5drcGU09kDVnaWxei-kysZ5E',
    isSafe: true,
    isWarning: false
  },
  {
    id: 'p2',
    name: 'ยาพ่นจมูกฟลูติคาโซน',
    description: 'สเปรย์พ่นจมูกกลุ่มกลูโคคอร์ติคอยด์ สำหรับอาการคัดจมูกรุนแรงและเยื่อบุจมูกอักเสบจากภูมิแพ้',
    price: 18.50,
    rating: 4.9,
    reviews: 85,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaBRV3abi5Gk0l_P7JGJ5Nwu-Xa_BQZmriJLJmkJ3740iU82cLi9jU5uzXZC0W2I8z3CcPyIlMhYI42QCWpPKoOfMkHJfMKEbPv-mfbLaUAS9wErDyRqQ0P3GCYpiCq85_ZbQ03jJwKXnNmwxVns7zXUc-i-UjaNOCNp-_q6WEOag4xzBkIAEEHu2b5QfpEZbuPG9rAhq-A-FnKHmll0s_8Dt3G9C3KhD9SwO6W07uRlxz2JMMGETq26wcm-Tk6pwtZpjzgn5brGk',
    isSafe: true,
    isWarning: false
  },
  {
    id: 'p3',
    name: 'ไอบูโพรเฟน 400 มก. (NSAID)',
    description: 'ยาสามัญสำหรับบรรเทาอาการปวดเมื่อยทั่วไป',
    price: 8.99,
    rating: 0,
    reviews: 0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu6v5I49Bk6FW45zijLEQZmpLyTg5DcNQ2tcVeRqROfN5Y16ijErs4u66deUT8f7zw-ZkGmgR1CcbtsbAbkOlwz_kkJNHvY73iiiXVQg7ghBMFoxE1TheO9ZfUxJ4kziJ9pbL0fhwlV4G5z0o_XuWLwF6pB1FtetoVC6PIIyOd1zknohUC2y8nR_p20z_Wmcf8DpQogqFFa6QXBCJFc1-BH_gTCMcCKnvgldP1Ikntyau8ajx16wY-NVy66i0kJ_yFWUKwkDrYY9w',
    isSafe: false,
    isWarning: true,
    warningText: 'ตรวจพบข้อขัดแย้ง',
    warningReason: 'การแจ้งเตือนจาก AI: ขัดกับข้อมูลสุขภาพของคุณ (ภาวะไวต่ออาการโรคกระเพาะ) โปรดพิจารณาทางเลือกอื่นด้านบน'
  }
]

const { data } = await useFetch<ShopApiResponse>('/api/shop')
const products = computed(() => data.value?.products || defaultProducts)
</script>

<template>
  <div>
    <!-- Header & Search -->
    <div class="mb-lg">
      <h2 class="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-md">
        แนะนำวิธีรักษาจาก AI สำหรับอาการของคุณ
      </h2>
      <div class="relative w-full max-w-2xl">
        <span class="material-symbols-outlined absolute left-sm top-1/2 transform -translate-y-1/2 text-on-surface-variant">search</span>
        <input
          v-model="searchQuery"
          aria-label="Search treatments"
          class="w-full bg-surface-container-lowest border border-outline rounded-lg py-sm pl-10 pr-sm font-body-md text-body-md text-on-surface focus:border-primary focus:border-2 focus:outline-none transition-all"
          type="text"
        />
        <span class="material-symbols-outlined absolute right-sm top-1/2 transform -translate-y-1/2 text-primary cursor-pointer">filter_list</span>
      </div>
    </div>

    <!-- Bento Grid Layout for Recommendations -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
      <span class="font-label-sm text-label-sm col-span-full">ปลอดภัยสำหรับคุณ</span>
      
      <template v-for="product in products" :key="product.id">
        <!-- Safe Card -->
        <div v-if="!product.isWarning" class="bg-surface-container-lowest border border-[#E2E8F0] border-t-4 border-t-primary rounded-xl p-md shadow-medical-soft flex flex-col relative overflow-hidden group">
          <div class="absolute top-sm right-sm z-10 flex items-center gap-xs bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full">
            <span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1">verified</span>
            <span v-if="product.id === 'p2'" class="font-label-sm text-label-sm">ปลอดภัยสำหรับคุณ</span>
          </div>
          <div class="h-32 bg-surface-container-low rounded-lg mb-sm flex items-center justify-center relative">
            <img :alt="product.name" class="object-cover h-full w-full rounded-lg mix-blend-multiply opacity-80" :src="product.image" />
          </div>
          <h3 class="font-headline-md text-headline-md text-on-surface mb-xs">{{ product.name }}</h3>
          <p class="font-body-sm text-body-sm text-on-surface-variant mb-sm flex-grow">{{ product.description }}</p>
          <div class="flex justify-between items-end mt-auto">
            <div>
              <div class="flex items-center gap-xs text-secondary font-label-sm text-label-sm mb-1">
                <span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1">star</span>
                {{ product.rating }} ({{ product.reviews }} รีวิว)
              </div>
              <span class="font-headline-md text-headline-md text-primary">${{ product.price.toFixed(2) }}</span>
            </div>
            <button class="bg-primary text-on-primary font-label-md text-label-md rounded-lg py-xs px-sm h-[48px] flex items-center gap-xs hover:bg-primary-container hover:text-on-primary-container transition-colors">
              <span class="material-symbols-outlined">add_shopping_cart</span> เพิ่มลงตะกร้า
            </button>
          </div>
        </div>

        <!-- WARNING CARD -->
        <div v-else class="bg-error-container border border-error rounded-xl p-md shadow-medical-soft flex flex-col relative overflow-hidden lg:col-span-1 md:col-span-2 ring-2 ring-error/30">
          <div class="absolute top-0 left-0 bg-error text-on-error px-md py-1 rounded-br-lg flex items-center gap-xs z-10">
            <span class="material-symbols-outlined text-base" style="font-variation-settings: 'FILL' 1">report</span>
            <span class="font-label-md text-label-md font-bold tracking-wide">{{ product.warningText }}</span>
          </div>
          <div class="h-32 bg-surface-container-lowest rounded-lg mb-sm mt-md flex items-center justify-center relative opacity-50 grayscale">
            <img :alt="product.name" class="object-cover h-full w-full rounded-lg mix-blend-multiply" :src="product.image" />
          </div>
          <h3 class="font-headline-md text-headline-md text-on-surface mb-xs">{{ product.name }}</h3>
          <p class="font-body-sm text-body-sm text-on-surface-variant mb-sm flex-grow">{{ product.description }}</p>
          
          <div class="mt-sm p-sm bg-error/10 border border-error/20 rounded-lg">
            <p class="text-error font-bold flex items-start gap-xs text-body-sm">
              <span class="material-symbols-outlined text-sm mt-0.5" style="font-variation-settings: 'FILL' 1">info</span>
              {{ product.warningReason }}
            </p>
          </div>
          
          <div class="flex justify-between items-end mt-auto pt-sm">
            <div>
              <span class="font-headline-md text-headline-md text-on-surface-variant line-through opacity-50">${{ product.price.toFixed(2) }}</span>
            </div>
            <div class="flex flex-col items-end gap-xs">
              <button class="bg-outline/20 text-on-surface/40 font-label-md text-label-md rounded-lg py-xs px-sm h-[48px] flex items-center gap-xs cursor-not-allowed border border-outline/10" disabled>
                <span class="material-symbols-outlined">block</span>จำกัดการซื้อ
              </button>
              <span class="text-[10px] text-error font-medium">ต้องได้รับการยืนยันทางการแพทย์</span>
            </div>
          </div>
        </div>

      </template>
    </div>
  </div>
</template>