<template>
  <div
    class="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm"
  >
    <div class="flex items-center justify-between mb-4">
      <div>
        <h3 class="text-base font-semibold text-gray-900 dark:text-gray-100">
          Produtos mais vendidos
        </h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">Top 5 do mês</p>
      </div>
      <Trophy class="w-5 h-5 text-amber-500" />
    </div>

    <div class="space-y-4">
      <div v-for="(p, i) in products" :key="p.name" class="flex items-center gap-3">
        <div
          class="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-semibold shrink-0"
          :class="rankBadge(i)"
        >
          {{ i + 1 }}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-baseline justify-between gap-3">
            <span class="font-medium text-gray-900 dark:text-gray-100 truncate">
              {{ p.name }}
            </span>
            <span class="text-sm text-gray-500 dark:text-gray-400 shrink-0">
              {{ p.sales }} vendas
            </span>
          </div>
          <div class="mt-2 h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-500"
              :style="{
                width: percent(p.sales) + '%',
                backgroundColor: barColor(i)
              }"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Trophy } from 'lucide-vue-next'

const products = [
  { name: 'Notebook Pro 14"', sales: 248 },
  { name: 'Mouse Wireless Slim', sales: 196 },
  { name: 'Teclado Mecânico RGB', sales: 152 },
  { name: 'Monitor 27" 4K', sales: 110 },
  { name: 'Headset Bluetooth', sales: 87 }
]

const max = Math.max(...products.map((p) => p.sales))

function percent(v) {
  return Math.round((v / max) * 100)
}

function rankBadge(i) {
  return [
    'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    'bg-gray-400/10 text-gray-600 dark:text-gray-300',
    'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
    'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
  ][i]
}

function barColor(i) {
  return ['#f59e0b', '#9ca3af', '#fb923c', '#6366f1', '#6366f1'][i]
}
</script>
