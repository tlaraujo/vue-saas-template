<template>
  <div
    class="relative overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm hover:shadow-md transition"
  >
    <div class="flex items-start justify-between">
      <div>
        <p class="text-sm text-gray-500 dark:text-gray-400">{{ label }}</p>
        <p class="text-2xl font-semibold mt-1 text-gray-900 dark:text-gray-100">
          {{ value }}
        </p>
      </div>
      <div
        :class="[
          'w-10 h-10 rounded-lg flex items-center justify-center shrink-0',
          iconBg
        ]"
      >
        <component :is="icon" class="w-5 h-5" :class="iconColor" />
      </div>
    </div>

    <div class="flex items-end justify-between mt-4">
      <div class="flex items-center gap-1 text-sm">
        <component
          :is="isPositive ? TrendingUp : TrendingDown"
          class="w-4 h-4"
          :class="isPositive ? 'text-emerald-500' : 'text-rose-500'"
        />
        <span :class="isPositive ? 'text-emerald-500' : 'text-rose-500'">
          {{ isPositive ? '+' : '' }}{{ change }}%
        </span>
        <span class="text-gray-500 dark:text-gray-400 ml-1">vs. mês anterior</span>
      </div>
    </div>

    <div class="absolute right-0 bottom-0 left-0 h-14 -mx-1">
      <apexchart
        type="area"
        height="56"
        :options="chartOptions"
        :series="series"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { TrendingUp, TrendingDown } from 'lucide-vue-next'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
  change: { type: Number, required: true },
  icon: { type: [Object, Function], required: true },
  iconBg: { type: String, default: 'bg-indigo-500/10' },
  iconColor: { type: String, default: 'text-indigo-500' },
  color: { type: String, default: '#6366f1' },
  data: { type: Array, required: true }
})

const isPositive = computed(() => props.change >= 0)

const series = computed(() => [{ name: props.label, data: props.data }])

const chartOptions = computed(() => ({
  chart: {
    type: 'area',
    sparkline: { enabled: true },
    animations: { enabled: true, speed: 400 }
  },
  stroke: { curve: 'smooth', width: 2 },
  colors: [props.color],
  fill: {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.4,
      opacityTo: 0,
      stops: [0, 100]
    }
  },
  tooltip: { enabled: false }
}))
</script>
