<script setup>
import AppSidebar from '@/components/AppSidebar.vue'
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-slate-50">
    <AppSidebar />
    <main class="flex-1 overflow-y-auto">
      <div class="mx-auto max-w-6xl p-6 lg:p-10">
        <RouterView />
      </div>
    </main>
  </div>
</template>
