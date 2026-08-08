<script setup>
import { computed } from 'vue'
import { useTransactionStore } from '@/stores/transactionStore'
import StatCard from '@/components/StatCard.vue'
import ExpenseChart from '@/components/ExpenseChart.vue'
import TransactionTable from '@/components/TransactionTable.vue'

const store = useTransactionStore()

const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0
})

const recentTransactions = computed(() => store.sortedTransactions.slice(0, 5))
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-slate-900">Dashboard</h1>
      <p class="text-sm text-slate-500">Ringkasan keuangan kamu hari ini.</p>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Saldo"
        :value="currencyFormatter.format(store.balance)"
        variant="brand"
        icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V6m0 10v2m0-2c-1.11 0-2.08-.402-2.599-1M12 3a9 9 0 100 18 9 9 0 000-18z"
      />
      <StatCard
        title="Total Pemasukan"
        :value="currencyFormatter.format(store.totalIncome)"
        variant="green"
        icon="M7 11l5-5m0 0l5 5m-5-5v12"
      />
      <StatCard
        title="Total Pengeluaran"
        :value="currencyFormatter.format(store.totalExpense)"
        variant="red"
        icon="M17 13l-5 5m0 0l-5-5m5 5V6"
      />
      <StatCard
        title="Jumlah Transaksi"
        :value="String(store.transactions.length)"
        variant="slate"
        icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
      />
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-5">
      <div class="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
        <h2 class="mb-4 text-base font-semibold text-slate-900">Pengeluaran per Kategori</h2>
        <ExpenseChart :data="store.expenseByCategory" />
      </div>

      <div class="lg:col-span-3">
        <h2 class="mb-4 text-base font-semibold text-slate-900">Transaksi Terbaru</h2>
        <TransactionTable :transactions="recentTransactions" readonly />
      </div>
    </div>
  </div>
</template>
