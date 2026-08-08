import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const EXPENSE_CATEGORIES = [
  'Makanan & Minuman',
  'Transportasi',
  'Belanja',
  'Hiburan',
  'Tagihan',
  'Kesehatan',
  'Pendidikan',
  'Lainnya'
]

export const INCOME_CATEGORIES = ['Gaji', 'Bonus', 'Investasi', 'Lainnya']

let nextId = 1
const withId = (t) => ({ id: nextId++, ...t })

const initialTransactions = [
  { date: '2026-08-01', description: 'Gaji bulan Agustus', category: 'Gaji', type: 'income', amount: 8500000 },
  { date: '2026-08-02', description: 'Belanja bulanan di supermarket', category: 'Belanja', type: 'expense', amount: 650000 },
  { date: '2026-08-02', description: 'Makan siang tim kantor', category: 'Makanan & Minuman', type: 'expense', amount: 120000 },
  { date: '2026-08-03', description: 'Bensin motor', category: 'Transportasi', type: 'expense', amount: 100000 },
  { date: '2026-08-04', description: 'Langganan streaming film', category: 'Hiburan', type: 'expense', amount: 54000 },
  { date: '2026-08-04', description: 'Tagihan listrik', category: 'Tagihan', type: 'expense', amount: 320000 },
  { date: '2026-08-05', description: 'Dividen saham', category: 'Investasi', type: 'income', amount: 450000 },
  { date: '2026-08-05', description: 'Kopi bareng teman', category: 'Makanan & Minuman', type: 'expense', amount: 45000 },
  { date: '2026-08-06', description: 'Beli buku', category: 'Pendidikan', type: 'expense', amount: 175000 },
  { date: '2026-08-06', description: 'Ojek online ke kantor', category: 'Transportasi', type: 'expense', amount: 32000 },
  { date: '2026-08-07', description: 'Vitamin & obat', category: 'Kesehatan', type: 'expense', amount: 98000 },
  { date: '2026-08-07', description: 'Bonus proyek freelance', category: 'Bonus', type: 'income', amount: 1200000 }
].map(withId)

export const useTransactionStore = defineStore('transaction', () => {
  const transactions = ref(initialTransactions)

  const sortedTransactions = computed(() =>
    [...transactions.value].sort((a, b) => new Date(b.date) - new Date(a.date) || b.id - a.id)
  )

  const totalIncome = computed(() =>
    transactions.value.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
  )

  const totalExpense = computed(() =>
    transactions.value.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
  )

  const balance = computed(() => totalIncome.value - totalExpense.value)

  const expenseByCategory = computed(() => {
    const totals = {}
    for (const t of transactions.value) {
      if (t.type !== 'expense') continue
      totals[t.category] = (totals[t.category] || 0) + t.amount
    }
    return Object.entries(totals)
      .sort((a, b) => b[1] - a[1])
      .map(([category, amount]) => ({ category, amount }))
  })

  function addTransaction(transaction) {
    transactions.value.push(withId(transaction))
  }

  function updateTransaction(id, changes) {
    const index = transactions.value.findIndex((t) => t.id === id)
    if (index !== -1) {
      transactions.value[index] = { ...transactions.value[index], ...changes }
    }
  }

  function deleteTransaction(id) {
    transactions.value = transactions.value.filter((t) => t.id !== id)
  }

  return {
    transactions,
    sortedTransactions,
    totalIncome,
    totalExpense,
    balance,
    expenseByCategory,
    addTransaction,
    updateTransaction,
    deleteTransaction
  }
})
