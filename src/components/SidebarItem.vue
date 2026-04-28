<template>
  <div class="relative" @mouseenter="onHover(true)" @mouseleave="onHover(false)">
    <router-link
      v-if="!hasChildren"
      :to="item.path"
      :class="[
        'flex items-center gap-3 px-3 py-2 rounded-lg transition group',
        'hover:bg-gray-100 dark:hover:bg-gray-800',
        isActive
          ? 'bg-indigo-600/10 text-indigo-600 dark:bg-indigo-600/20 dark:text-indigo-300'
          : 'text-gray-700 dark:text-gray-300'
      ]"
      :title="collapsed ? item.name : ''"
    >
      <span class="w-5 text-center shrink-0">{{ item.icon }}</span>
      <span v-if="!collapsed" class="truncate">{{ item.name }}</span>
    </router-link>

    <button
      v-else
      type="button"
      :class="[
        'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition group',
        'hover:bg-gray-100 dark:hover:bg-gray-800',
        isParentActive
          ? 'bg-gray-100 dark:bg-gray-800/60 text-gray-900 dark:text-white'
          : 'text-gray-700 dark:text-gray-300'
      ]"
      :title="collapsed ? item.name : ''"
      @click="toggle"
    >
      <span class="w-5 text-center shrink-0">{{ item.icon }}</span>
      <template v-if="!collapsed">
        <span class="truncate flex-1 text-left">{{ item.name }}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 h-4 transition-transform"
          :class="open ? 'rotate-90' : ''"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.168 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z"
            clip-rule="evenodd"
          />
        </svg>
      </template>
    </button>

    <div
      v-if="hasChildren && !collapsed"
      v-show="open"
      class="mt-1 ml-4 pl-3 border-l border-gray-200 dark:border-gray-800 space-y-1"
    >
      <SidebarItem
        v-for="child in item.children"
        :key="child.name"
        :item="child"
        :collapsed="false"
        :depth="depth + 1"
      />
    </div>

    <div
      v-if="hasChildren && collapsed"
      v-show="flyoutOpen"
      class="absolute top-0 left-full ml-2 z-30 min-w-[12rem] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-xl p-2"
    >
      <div class="px-2 py-1 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-500">
        {{ item.name }}
      </div>
      <SidebarItem
        v-for="child in item.children"
        :key="child.name"
        :item="child"
        :collapsed="false"
        :depth="depth + 1"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  item: { type: Object, required: true },
  collapsed: { type: Boolean, default: false },
  depth: { type: Number, default: 0 }
})

const route = useRoute()

const hasChildren = computed(
  () => Array.isArray(props.item.children) && props.item.children.length > 0
)

const isActive = computed(() => {
  if (!props.item.path) return false
  return route.path === props.item.path
})

const isParentActive = computed(() => {
  if (!hasChildren.value) return false
  const checkActive = (items) =>
    items.some((child) => {
      if (child.path && route.path === child.path) return true
      if (child.children) return checkActive(child.children)
      return false
    })
  return checkActive(props.item.children)
})

const open = ref(isParentActive.value)
const flyoutOpen = ref(false)

watch(isParentActive, (val) => {
  if (val) open.value = true
})

watch(
  () => props.collapsed,
  (val) => {
    if (val) flyoutOpen.value = false
  }
)

function toggle() {
  open.value = !open.value
}

function onHover(state) {
  if (props.collapsed && hasChildren.value) {
    flyoutOpen.value = state
  }
}
</script>
