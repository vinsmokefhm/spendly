<script setup>
import { computed, ref } from 'vue'
import { useTransactionStore } from '@/stores/transactionStore'
import TransactionFilter from '@/components/TransactionFilter.vue'
import TransactionModal from '@/components/TransactionModal.vue'
import TransactionTable from '@/components/TransactionTable.vue'

const store = useTransactionStore()

const search = ref('')
const type = ref('all')
const category = ref('all')

const modalOpen = ref(false)
const editingTransaction = ref(null)

const filteredTransactions = computed(() =>
  store.sortedTransactions.filter((t) => {
    const matchesSearch = t.description.toLowerCase().includes(search.value.toLowerCase())
    const matchesType = type.value === 'all' || t.type === type.value
    const matchesCategory = category.value === 'all' || t.category === category.value
    return matchesSearch && matchesType && matchesCategory
  })
)

function openAddModal() {
  editingTransaction.value = null
  modalOpen.value = true
}

function openEditModal(transaction) {
  editingTransaction.value = transaction
  modalOpen.value = true
}

function handleSave(payload) {
  if (editingTransaction.value) {
    store.updateTransaction(editingTransaction.value.id, payload)
  } else {
    store.addTransaction(payload)
  }
}

function handleDelete(id) {
  if (confirm('Hapus transaksi ini?')) {
    store.deleteTransaction(id)
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-slate-900">Transaksi</h1>
        <p class="text-sm text-slate-500">Kelola semua pemasukan dan pengeluaran kamu.</p>
      </div>
      <button
        class="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        @click="openAddModal"
      >
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Tambah Transaksi
      </button>
    </div>

    <TransactionFilter v-model:search="search" v-model:type="type" v-model:category="category" />

    <TransactionTable :transactions="filteredTransactions" @edit="openEditModal" @delete="handleDelete" />

    <TransactionModal v-model="modalOpen" :transaction="editingTransaction" @save="handleSave" />
  </div>
</template>
