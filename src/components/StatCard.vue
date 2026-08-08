<script setup>
defineProps({
  title: { type: String, required: true },
  value: { type: String, required: true },
  icon: { type: String, required: true },
  variant: {
    type: String,
    default: 'brand',
    validator: (v) => ['brand', 'green', 'red', 'slate'].includes(v)
  }
})

const variantClasses = {
  brand: 'bg-brand-50 text-brand-600',
  green: 'bg-emerald-50 text-emerald-600',
  red: 'bg-rose-50 text-rose-600',
  slate: 'bg-slate-100 text-slate-600'
}
</script>

<template>
  <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div class="flex items-center gap-4">
      <div class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl" :class="variantClasses[variant]">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" :d="icon" />
        </svg>
      </div>
      <div class="min-w-0">
        <p class="truncate text-sm text-slate-500">{{ title }}</p>
        <p class="truncate text-xl font-bold text-slate-900">{{ value }}</p>
      </div>
    </div>
  </div>
</template>
