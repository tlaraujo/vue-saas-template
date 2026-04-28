import { computed } from 'vue'
import { useTheme } from './useTheme'

export function useChartTheme() {
  const { isDark } = useTheme()

  const chartTheme = computed(() => ({
    mode: isDark.value ? 'dark' : 'light'
  }))

  const gridColor = computed(() => (isDark.value ? '#1f2937' : '#e5e7eb'))
  const labelColor = computed(() => (isDark.value ? '#9ca3af' : '#6b7280'))
  const tooltipTheme = computed(() => (isDark.value ? 'dark' : 'light'))

  return { chartTheme, gridColor, labelColor, tooltipTheme, isDark }
}
