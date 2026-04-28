import { createApp } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import './style.css'
import App from './App.vue'
import router from './routes'
import { useTheme } from './composables/useTheme'

useTheme().initTheme()

const app = createApp(App)
app.use(router)
app.use(VueApexCharts)
app.mount('#app')
