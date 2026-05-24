<script setup lang="ts">
// Common Mobile Header
defineProps<{
  title?: string
}>()
</script>

<template>
  <header class="lg:hidden fixed top-0 w-full bg-surface border-b border-outline-variant flex justify-between items-center px-margin-mobile h-[64px] z-40">
    <h1 class="font-headline-md text-headline-md-mobile font-bold text-primary">{{ title || 'MedBot AI' }}</h1>
    <div class="flex items-center gap-md">
      <button class="text-on-surface-variant hover:bg-surface-container-low p-xs rounded-full transition-colors">
        <span class="material-symbols-outlined">notifications</span>
      </button>
      <img alt="User profile avatar" class="w-8 h-8 rounded-full border border-outline-variant object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLnw98gdJ3vdZ737WReUWiEQ8TEdNOsXosLo-R3O635kLXz3nIqe1VSg46WQabV6Y2vv_5ZaetPUGS2-TjvsysSAGOEeMtyZyPD_wkMpgFnZaae4nuuNRT26W2jDPLypuOzZ1SciVk8Xl5gfISrETgkiF_JzGAUZgA0pZ8cPyunqBnOKHd33VdCDPGGzqaS00FykEcQ3_Q4kJzWcvMJAne_318kiADK3_8ZRQT_E2PhZk5cP-gQBsLh9YPU-cMmy132MxypN9ZLYo"/>
    </div>
  </header>
</template>