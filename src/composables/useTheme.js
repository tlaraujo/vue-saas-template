import { ref, watch } from 'vue'

const STORAGE_KEY = 'theme'
const VALID = ['light', 'dark', 'system']

function systemPrefersDark() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )
}

function readStored() {
  if (typeof localStorage === 'undefined') return 'system'
  const stored = localStorage.getItem(STORAGE_KEY)
  return VALID.includes(stored) ? stored : 'system'
}

function resolveDark(value) {
  return value === 'dark' || (value === 'system' && systemPrefersDark())
}

function applyDark(isDark) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('dark', isDark)
}

const theme = ref(readStored())
const isDark = ref(resolveDark(theme.value))
const isReady = ref(false)

function setTheme(value) {
  if (!VALID.includes(value)) return
  theme.value = value
}

function toggleTheme() {
  setTheme(isDark.value ? 'light' : 'dark')
}

function initTheme() {
  if (isReady.value) return
  applyDark(isDark.value)

  watch(theme, (val) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, val)
    }
    isDark.value = resolveDark(val)
    applyDark(isDark.value)
  })

  if (typeof window !== 'undefined' && window.matchMedia) {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (theme.value === 'system') {
        isDark.value = resolveDark('system')
        applyDark(isDark.value)
      }
    }
    if (media.addEventListener) media.addEventListener('change', onChange)
    else if (media.addListener) media.addListener(onChange)
  }

  isReady.value = true
}

export function useTheme() {
  return { theme, isDark, setTheme, toggleTheme, initTheme }
}
