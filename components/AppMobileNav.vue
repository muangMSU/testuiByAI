<template>
  <nav class="lg:hidden fixed bottom-0 left-0 w-full z-50 bg-surface shadow-lg border-t border-outline-variant flex justify-around items-center px-margin-mobile py-base pb-[env(safe-area-inset-bottom,8px)]">
    <NuxtLink to="/" class="flex flex-col items-center justify-center text-primary font-bold active:bg-surface-container-high transition-colors scale-90 duration-100 p-sm rounded-lg">
      <span class="material-symbols-outlined fill-icon">home</span>
      <span class="font-label-sm text-label-sm mt-xs">Home</span>
    </NuxtLink>
    <NuxtLink to="/ai-consultation" class="flex flex-col items-center justify-center text-on-surface-variant active:bg-surface-container-high transition-colors p-sm rounded-lg">
      <span class="material-symbols-outlined">chat_bubble</span>
      <span class="font-label-sm text-label-sm mt-xs">AI Chat</span>
    </NuxtLink>
    <NuxtLink to="/shop" class="flex flex-col items-center justify-center text-on-surface-variant active:bg-surface-container-high transition-colors p-sm rounded-lg">
      <span class="material-symbols-outlined">shopping_cart</span>
      <span class="font-label-sm text-label-sm mt-xs">Shop</span>
    </NuxtLink>
    <NuxtLink to="/orders" class="flex flex-col items-center justify-center text-on-surface-variant active:bg-surface-container-high transition-colors p-sm rounded-lg">
      <span class="material-symbols-outlined">history</span>
      <span class="font-label-sm text-label-sm mt-xs">Orders</span>
    </NuxtLink>
  </nav>
</template>