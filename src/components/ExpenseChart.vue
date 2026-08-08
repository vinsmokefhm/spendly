<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: {
    type: Array,
    required: true
  }
})

const series = computed(() => props.data.map((d) => d.amount))
const labels = computed(() => props.data.map((d) => d.category))

const chartOptions = computed(() => ({
  chart: { type: 'donut', fontFamily: 'Inter, sans-serif' },
  labels: labels.value,
  colors: ['#1fb56c', '#43d187', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899', '#64748b'],
  legend: { position: 'bottom' },
  dataLabels: { enabled: false },
  stroke: { width: 0 },
  tooltip: {
    y: {
      formatter: (val) =>
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val)
    }
  },
  plotOptions: {
    pie: {
      donut: {
        labels: {
          show: true,
          total: {
            show: true,
            label: 'Total Pengeluaran',
            formatter: (w) =>
              new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(
                w.globals.seriesTotals.reduce((a, b) => a + b, 0)
              )
          }
        }
      }
    }
  }
}))
</script>

<template>
  <div v-if="data.length" class="flex justify-center">
    <apexchart type="donut" width="100%" :options="chartOptions" :series="series" />
  </div>
  <p v-else class="py-10 text-center text-sm text-slate-400">Belum ada data pengeluaran.</p>
</template>
