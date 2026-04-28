<template>
  <div
    class="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm flex flex-col"
  >
    <div class="mb-2">
      <h3 class="text-base font-semibold text-gray-900 dark:text-gray-100">
        Vendas por categoria
      </h3>
      <p class="text-sm text-gray-500 dark:text-gray-400">Distribuição mensal</p>
    </div>

    <apexchart
      type="donut"
      height="260"
      :options="chartOptions"
      :series="series"
    />

    <div class="mt-4 space-y-2">
      <div
        v-for="(label, i) in labels"
        :key="label"
        class="flex items-center justify-between text-sm"
      >
        <div class="flex items-center gap-2">
          <span
            class="w-2.5 h-2.5 rounded-full"
            :style="{ backgroundColor: colors[i] }"
          />
          <span class="text-gray-700 dark:text-gray-300">{{ label }}</span>
        </div>
        <span class="text-gray-500 dark:text-gray-400">
          {{ percent(series[i]) }}%
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useChartTheme } from '@/composables/useChartTheme'

const { tooltipTheme, isDark } = useChartTheme()

const labels = ['Eletrônicos', 'Roupas', 'Alimentos', 'Outros']
const series = [42, 28, 18, 12]
const colors = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e']

const total = series.reduce((a, b) => a + b, 0)

function percent(v) {
  return ((v / total) * 100).toFixed(1)
}

const chartOptions = computed(() => ({
  chart: {
    type: 'donut',
    fontFamily: 'inherit',
    background: 'transparent'
  },
  labels,
  colors,
  stroke: { width: 0 },
  legend: { show: false },
  dataLabels: { enabled: false },
  plotOptions: {
    pie: {
      donut: {
        size: '72%',
        labels: {
          show: true,
          name: { color: isDark.value ? '#9ca3af' : '#6b7280' },
          value: {
            color: isDark.value ? '#f3f4f6' : '#111827',
            fontSize: '20px',
            fontWeight: 600,
            formatter: (v) => v + '%'
          },
          total: {
            show: true,
            label: 'Total',
            color: isDark.value ? '#9ca3af' : '#6b7280',
            formatter: () => '100%'
          }
        }
      }
    }
  },
  tooltip: {
    theme: tooltipTheme.value,
    y: { formatter: (v) => v + '%' }
  }
}))
</script>
