<script setup>
const navItems = [
  {
    to: '/',
    label: 'Dashboard',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
  },
  {
    to: '/transactions',
    label: 'Transaksi',
    icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
  }
]
</script>

<template>
  <aside class="flex w-64 flex-shrink-0 flex-col border-r border-slate-200 bg-white">
    <div class="flex items-center gap-2 px-6 py-6">
      <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white font-bold">
        S
      </div>
      <span class="text-lg font-bold text-slate-900">Spendly</span>
    </div>

    <nav class="flex-1 space-y-1 px-3">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        active-class="!bg-brand-50 !text-brand-700"
      >
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" :d="item.icon" />
        </svg>
        {{ item.label }}
      </RouterLink>
    </nav>

    <div class="px-6 py-6 text-xs text-slate-400">© 2026 Spendly</div>
  </aside>
</template>
