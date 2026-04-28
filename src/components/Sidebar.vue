<template>
  <aside
    :class="[
      'fixed md:relative z-20 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-200 flex flex-col',
      collapsed ? 'w-16' : 'w-64',
      mobileOpen ? 'left-0' : '-left-full md:left-0'
    ]"
  >
    <div
      class="h-16 px-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-800 shrink-0"
    >
      <span v-if="!collapsed" class="font-semibold text-lg">⚡ SaaS</span>
      <span v-else class="font-semibold text-lg w-full text-center">⚡</span>
      <button
        class="md:hidden text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
        @click="$emit('close-mobile')"
      >
        ✕
      </button>
    </div>

    <nav class="flex-1 overflow-y-auto overflow-x-hidden mt-2 space-y-1 px-2 pb-4">
      <SidebarItem
        v-for="item in menu"
        :key="item.name"
        :item="item"
        :collapsed="collapsed"
      />
    </nav>

    <button
      class="hidden md:flex items-center justify-center h-10 border-t border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      @click="$emit('toggle-collapsed')"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-4 h-4 transition-transform"
        :class="collapsed ? 'rotate-180' : ''"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M12.79 5.23a.75.75 0 0 1-.02 1.06L8.832 10l3.938 3.71a.75.75 0 1 1-1.04 1.08l-4.5-4.25a.75.75 0 0 1 0-1.08l4.5-4.25a.75.75 0 0 1 1.06.02Z"
          clip-rule="evenodd"
        />
      </svg>
    </button>
  </aside>
</template>

<script setup>
import SidebarItem from './SidebarItem.vue'

defineProps({
  menu: { type: Array, required: true },
  collapsed: { type: Boolean, default: false },
  mobileOpen: { type: Boolean, default: false }
})

defineEmits(['toggle-collapsed', 'close-mobile'])
</script>
