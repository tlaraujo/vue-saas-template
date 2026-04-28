<template>
  <div class="theme-transition flex h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
    <Sidebar
      :menu="menu"
      :collapsed="collapsed"
      :mobile-open="mobileOpen"
      @toggle-collapsed="toggleCollapsed"
      @close-mobile="mobileOpen = false"
    />

    <div
      v-if="mobileOpen"
      class="fixed inset-0 bg-black/50 z-10 md:hidden"
      @click="mobileOpen = false"
    />

    <div class="flex-1 flex flex-col w-full min-w-0">
      <header
        class="h-16 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex justify-between items-center px-4 shrink-0"
      >
        <div class="flex gap-3">
          <button
            class="md:hidden text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            @click="mobileOpen = true"
          >
            ☰
          </button>
          <button
            class="hidden md:block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            @click="toggleCollapsed"
          >
            ☰
          </button>
        </div>

        <div class="flex items-center gap-3">
          <input
            placeholder="Buscar..."
            class="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 rounded-lg px-3 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-500 border border-gray-200 dark:border-gray-700"
          />

          <ThemeToggle />

          <div
            class="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center"
          >
            👤
          </div>
        </div>
      </header>

      <main class="flex-1 p-4 md:p-6 overflow-auto">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import Sidebar from '@/components/Sidebar.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'

const STORAGE_KEY = 'sidebar:collapsed'

const collapsed = ref(
  typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY) === '1'
)
const mobileOpen = ref(false)

watch(collapsed, (val) => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, val ? '1' : '0')
  }
})

function toggleCollapsed() {
  collapsed.value = !collapsed.value
}

const menu = [
  { name: 'Dashboard', icon: '📊', path: '/' },
  {
    name: 'Cadastros',
    icon: '📋',
    children: [
      { name: 'Clientes', icon: '•', path: '/clientes' },
      { name: 'Fornecedores', icon: '•', path: '/fornecedores' },
      { name: 'Produtos', icon: '•', path: '/produtos' }
    ]
  },
  {
    name: 'Vendas',
    icon: '💰',
    children: [
      { name: 'Pedidos', icon: '•', path: '/pedidos' },
      { name: 'Orçamentos', icon: '•', path: '/orcamentos' },
      {
        name: 'Notas Fiscais',
        icon: '•',
        children: [
          { name: 'Emitidas', icon: '·', path: '/nfe/emitidas' },
          { name: 'Recebidas', icon: '·', path: '/nfe/recebidas' }
        ]
      }
    ]
  },
  { name: 'Relatórios', icon: '📈', path: '/relatorios' },
  { name: 'Configurações', icon: '⚙️', path: '/config' }
]
</script>
