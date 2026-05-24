<template>
  <div class="font-body-md text-on-surface antialiased bg-tertiary-fixed min-h-screen flex">
    <AppSidebar />
    <AppMobileHeader />
    
    <main class="flex-1 lg:ml-64 pt-[80px] lg:pt-lg px-margin-mobile lg:px-lg pb-32 lg:pb-xl max-w-max-width mx-auto w-full">
      <slot />
    </main>

    <AppMobileNav />
  </div>
</template>