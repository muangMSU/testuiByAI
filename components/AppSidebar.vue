<script setup lang="ts">
// Common Side Navigation
const navItems = [
  { label: 'แดชบอร์ด', icon: 'dashboard', to: '/', active: true },
  { label: 'ปรึกษา AI', icon: 'smart_toy', to: '/ai-consultation', active: false },
  { label: 'ร้านยา', icon: 'medication', to: '/shop', active: false },
  { label: 'ประวัติการสั่งซื้อ', icon: 'receipt_long', to: '/orders', active: false },
]
</script>

<template>
  <aside class="hidden lg:flex flex-col h-screen fixed left-0 top-0 w-64 bg-surface-container-lowest border-r border-outline-variant p-md gap-md z-40">
    <div class="flex items-center gap-sm mb-lg">
      <div class="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center">
        <span class="material-symbols-outlined text-primary font-bold">medical_services</span>
      </div>
      <div>
        <h1 class="font-headline-md text-headline-md font-black text-primary">MedBot AI</h1>
        <p class="font-label-sm text-label-sm text-on-surface-variant">Clinical Intelligence</p>
      </div>
    </div>
    <nav class="flex-1 flex flex-col gap-sm">
      <NuxtLink v-for="item in navItems" :key="item.label" :to="item.to"
        :class="[
          'flex items-center gap-sm rounded-lg px-sm py-base transition-all',
          item.active 
            ? 'bg-primary-container text-on-primary-container translate-x-1 duration-200' 
            : 'text-on-surface-variant hover:bg-surface-container-high'
        ]">
        <span :class="['material-symbols-outlined', { 'fill-icon': item.active }]">{{ item.icon }}</span>
        <span class="font-label-md text-label-md" :class="{'font-bold': item.active}">{{ item.label }}</span>
      </NuxtLink>
    </nav>
    <button class="w-full bg-primary text-on-primary font-label-md text-label-md rounded-lg py-sm flex items-center justify-center gap-xs hover:bg-primary-container hover:text-on-primary-container transition-colors min-h-[48px]">
      <span class="material-symbols-outlined text-[20px]">add</span>
      ปรึกษาครั้งใหม่
    </button>
  </aside>
</template>