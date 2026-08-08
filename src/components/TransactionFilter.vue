<script setup>
import { computed } from 'vue'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/stores/transactionStore'

const search = defineModel('search', { default: '' })
const type = defineModel('type', { default: 'all' })
const category = defineModel('category', { default: 'all' })

const categories = computed(() => [...new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])].sort())
</script>

<template>
  <div class="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
    <div class="relative flex-1">
      <svg
        class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        v-model="search"
        type="text"
        placeholder="Cari transaksi..."
        class="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      />
    </div>

    <select
      v-model="type"
      class="rounded-lg border border-slate-200 py-2 px-3 text-sm text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
    >
      <option value="all">Semua Tipe</option>
      <option value="income">Pemasukan</option>
      <option value="expense">Pengeluaran</option>
    </select>

    <select
      v-model="category"
      class="rounded-lg border border-slate-200 py-2 px-3 text-sm text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
    >
      <option value="all">Semua Kategori</option>
      <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
    </select>
  </div>
</template>
