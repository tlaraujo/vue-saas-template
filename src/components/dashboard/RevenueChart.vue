<template>
  <div
    class="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm"
  >
    <div class="flex items-center justify-between mb-4">
      <div>
        <h3 class="text-base font-semibold text-gray-900 dark:text-gray-100">
          Faturamento
        </h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">Últimos 12 meses</p>
      </div>

      <div
        class="inline-flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1 text-sm"
      >
        <button
          v-for="r in ranges"
          :key="r.value"
          :class="[
            'px-3 py-1 rounded-md transition',
            range === r.value
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          ]"
          @click="range = r.value"
        >
          {{ r.label }}
        </button>
      </div>
    </div>

    <div class="flex items-baseline gap-3 mb-2">
      <span class="text-3xl font-semibold text-gray-900 dark:text-gray-100">
        R$ {{ formatCurrency(total) }}
      </span>
      <span class="text-sm text-emerald-500 font-medium">+18.2%</span>
    </div>

    <apexchart
      type="area"
      height="320"
      :options="chartOptions"
      :series="series"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useChartTheme } from '@/composables/useChartTheme'

const { gridColor, labelColor, tooltipTheme } = useChartTheme()

const ranges = [
  { value: '12m', label: '12m' },
  { value: '6m', label: '6m' },
  { value: '3m', label: '3m' }
]

const range = ref('12m')

const allData = {
  receita: [42, 47, 38, 55, 60, 70, 65, 78, 82, 90, 95, 110],
  despesa: [30, 32, 35, 36, 40, 42, 45, 48, 52, 55, 58, 62]
}

const months = [
  'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out',
  'Nov', 'Dez', 'Jan', 'Fev', 'Mar', 'Abr'
]

const sliceCount = computed(() => {
  if (range.value === '3m') return 3
  if (range.value === '6m') return 6
  return 12
})

const series = computed(() => [
  {
    name: 'Receita',
    data: allData.receita.slice(-sliceCount.value)
  },
  {
    name: 'Despesa',
    data: allData.despesa.slice(-sliceCount.value)
  }
])

const total = computed(() =>
  allData.receita.slice(-sliceCount.value).reduce((a, b) => a + b, 0) * 1000
)

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

const chartOptions = computed(() => ({
  chart: {
    type: 'area',
    toolbar: { show: false },
    zoom: { enabled: false },
    fontFamily: 'inherit',
    background: 'transparent'
  },
  colors: ['#6366f1', '#f43f5e'],
  stroke: { curve: 'smooth', width: 2 },
  fill: {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.35,
      opacityTo: 0.05,
      stops: [0, 100]
    }
  },
  dataLabels: { enabled: false },
  grid: {
    borderColor: gridColor.value,
    strokeDashArray: 4,
    yaxis: { lines: { show: true } },
    xaxis: { lines: { show: false } }
  },
  xaxis: {
    categories: months.slice(-sliceCount.value),
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { colors: labelColor.value } }
  },
  yaxis: {
    labels: {
      style: { colors: labelColor.value },
      formatter: (v) => 'R$ ' + v + 'k'
    }
  },
  legend: {
    position: 'top',
    horizontalAlign: 'right',
    labels: { colors: labelColor.value },
    markers: { width: 8, height: 8 }
  },
  tooltip: {
    theme: tooltipTheme.value,
    y: { formatter: (v) => 'R$ ' + v + '.000' }
  }
}))
</script>
