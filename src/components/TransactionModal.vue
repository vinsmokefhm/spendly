<script setup>
import { computed, reactive, watch } from 'vue'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/stores/transactionStore'

const props = defineProps({
  transaction: { type: Object, default: null }
})

const open = defineModel({ default: false })

const emit = defineEmits(['save'])

const today = () => new Date().toISOString().slice(0, 10)

const form = reactive({
  date: today(),
  description: '',
  category: EXPENSE_CATEGORIES[0],
  type: 'expense',
  amount: null
})

const categories = computed(() => (form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES))

watch(
  () => [props.transaction, open.value],
  () => {
    if (!open.value) return
    if (props.transaction) {
      Object.assign(form, props.transaction)
    } else {
      Object.assign(form, {
        date: today(),
        description: '',
        category: EXPENSE_CATEGORIES[0],
        type: 'expense',
        amount: null
      })
    }
  },
  { immediate: true }
)

watch(
  () => form.type,
  () => {
    if (!categories.value.includes(form.category)) {
      form.category = categories.value[0]
    }
  }
)

function close() {
  open.value = false
}

function submit() {
  if (!form.description.trim() || !form.amount || form.amount <= 0) return
  emit('save', { ...form, amount: Number(form.amount) })
  close()
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" @click.self="close">
      <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div class="mb-4 flex items-center justify-between">
          <h2 class="text-lg font-bold text-slate-900">
            {{ transaction ? 'Ubah Transaksi' : 'Tambah Transaksi' }}
          </h2>
          <button class="text-slate-400 hover:text-slate-600" @click="close">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form class="space-y-4" @submit.prevent="submit">
          <div class="grid grid-cols-2 gap-2">
            <button
              type="button"
              class="rounded-lg border py-2 text-sm font-medium transition"
              :class="form.type === 'expense' ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-slate-200 text-slate-500'"
              @click="form.type = 'expense'"
            >
              Pengeluaran
            </button>
            <button
              type="button"
              class="rounded-lg border py-2 text-sm font-medium transition"
              :class="form.type === 'income' ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-slate-200 text-slate-500'"
              @click="form.type = 'income'"
            >
              Pemasukan
            </button>
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-slate-600">Deskripsi</label>
            <input
              v-model="form.description"
              type="text"
              required
              placeholder="Contoh: Makan siang"
              class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="mb-1 block text-sm font-medium text-slate-600">Jumlah (Rp)</label>
              <input
                v-model.number="form.amount"
                type="number"
                min="1"
                required
                placeholder="0"
                class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
            <div>
              <label class="mb-1 block text-sm font-medium text-slate-600">Tanggal</label>
              <input
                v-model="form.date"
                type="date"
                required
                class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-slate-600">Kategori</label>
            <select
              v-model="form.category"
              class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
            </select>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button
              type="button"
              class="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              @click="close"
            >
              Batal
            </button>
            <button
              type="submit"
              class="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
