<script setup lang="ts">
import { useFetch } from 'nuxt/app'

interface ProductItem {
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

interface ProductApiResponse {
	sourceTable: string
	count: number
	items: ProductItem[]
}

const { data, pending, error, refresh } = await useFetch<ProductApiResponse>('/api/test-products')
</script>

<template>
	<section class="space-y-md">
		<header class="flex flex-wrap items-center justify-between gap-sm">
			<div>
				<h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
					ทดสอบดึงข้อมูลสินค้า
				</h2>
				<p class="font-body-md text-body-md text-on-surface-variant">
					แสดงข้อมูลจากตาราง
					<span class="font-semibold text-on-surface">{{ data?.sourceTable || 'product / products' }}</span>
				</p>
			</div>

			<button
				class="h-10 rounded-lg border border-outline px-md font-label-md text-label-md text-on-surface hover:bg-surface-container-low transition-colors"
				type="button"
				@click="refresh()"
			>
				รีเฟรช
			</button>
		</header>

		<div v-if="pending" class="rounded-xl border border-outline-variant bg-surface-container-low p-md text-on-surface-variant">
			กำลังโหลดข้อมูลจากฐานข้อมูล...
		</div>

		<div v-else-if="error" class="rounded-xl border border-error bg-error-container p-md text-error">
			โหลดข้อมูลไม่สำเร็จ: {{ error.message }}
		</div>

		<div v-else class="space-y-sm">
			<p class="font-label-md text-label-md text-on-surface-variant">
				จำนวนรายการทั้งหมด: <span class="text-on-surface font-semibold">{{ data?.count ?? 0 }}</span>
			</p>

			<div
				v-if="data?.items?.length"
				class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-md"
			>
				<article
					v-for="item in data.items"
					:key="item.id"
					class="rounded-xl border border-outline-variant bg-surface p-md shadow-medical-soft space-y-sm"
				>
					<div class="flex items-start justify-between gap-sm">
						<h3 class="font-headline-md text-headline-md text-on-surface leading-snug">{{ item.name }}</h3>
						<span class="rounded-full bg-surface-container-high px-sm py-1 text-label-sm text-on-surface-variant">
							{{ item.id }}
						</span>
					</div>

					<p class="font-body-sm text-body-sm text-on-surface-variant">
						{{ item.description || '-' }}
					</p>

					<div class="grid grid-cols-2 gap-y-1 gap-x-sm text-body-sm">
						<p class="text-on-surface-variant">แบรนด์</p>
						<p class="text-on-surface">{{ item.brand || '-' }}</p>

						<p class="text-on-surface-variant">หมวดหมู่</p>
						<p class="text-on-surface">{{ item.category || '-' }}</p>

						<p class="text-on-surface-variant">ประเภท</p>
						<p class="text-on-surface">{{ item.type || '-' }}</p>

						<p class="text-on-surface-variant">ราคา</p>
						<p class="text-primary font-semibold">{{ item.price !== null ? `${item.price} บาท` : '-' }}</p>

						<p class="text-on-surface-variant">คงเหลือ</p>
						<p class="text-on-surface">{{ item.stock !== null ? `${item.stock} ${item.unit || ''}` : '-' }}</p>
					</div>

					<p
						v-if="item.warning && item.warning !== '—'"
						class="rounded-lg border border-error/30 bg-error-container px-sm py-2 text-body-sm text-error"
					>
						คำเตือน: {{ item.warning }}
					</p>
				</article>
			</div>

			<div v-else class="rounded-xl border border-outline-variant bg-surface-container-low p-md text-on-surface-variant">
				ไม่พบข้อมูลสินค้าในตาราง
			</div>
		</div>
	</section>
</template>
