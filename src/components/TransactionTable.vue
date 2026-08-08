<script setup>
defineProps({
  transactions: { type: Array, required: true },
  readonly: { type: Boolean, default: false }
})

defineEmits(['edit', 'delete'])

const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0
})

const dateFormatter = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })

function formatAmount(amount) {
  return currencyFormatter.format(amount)
}

function formatDate(date) {
  return dateFormatter.format(new Date(date))
}
</script>

<template>
  <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
    <table class="min-w-full divide-y divide-slate-200 text-sm">
      <thead class="bg-slate-50">
        <tr>
          <th class="px-4 py-3 text-left font-semibold text-slate-500">Tanggal</th>
          <th class="px-4 py-3 text-left font-semibold text-slate-500">Deskripsi</th>
          <th class="px-4 py-3 text-left font-semibold text-slate-500">Kategori</th>
          <th class="px-4 py-3 text-right font-semibold text-slate-500">Jumlah</th>
          <th v-if="!readonly" class="px-4 py-3 text-right font-semibold text-slate-500">Aksi</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        <tr v-for="t in transactions" :key="t.id" class="hover:bg-slate-50">
          <td class="whitespace-nowrap px-4 py-3 text-slate-500">{{ formatDate(t.date) }}</td>
          <td class="px-4 py-3 font-medium text-slate-800">{{ t.description }}</td>
          <td class="px-4 py-3">
            <span class="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              {{ t.category }}
            </span>
          </td>
          <td
            class="whitespace-nowrap px-4 py-3 text-right font-semibold"
            :class="t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'"
          >
            {{ t.type === 'income' ? '+' : '-' }}{{ formatAmount(t.amount) }}
          </td>
          <td v-if="!readonly" class="whitespace-nowrap px-4 py-3 text-right">
            <button class="mr-2 text-slate-400 hover:text-brand-600" title="Ubah" @click="$emit('edit', t)">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button class="text-slate-400 hover:text-rose-600" title="Hapus" @click="$emit('delete', t.id)">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </td>
        </tr>
        <tr v-if="!transactions.length">
          <td :colspan="readonly ? 4 : 5" class="px-4 py-10 text-center text-slate-400">
            Tidak ada transaksi ditemukan.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
