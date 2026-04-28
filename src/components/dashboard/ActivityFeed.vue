<template>
  <div
    class="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm"
  >
    <div class="flex items-center justify-between mb-4">
      <div>
        <h3 class="text-base font-semibold text-gray-900 dark:text-gray-100">
          Atividade recente
        </h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">Últimas movimentações</p>
      </div>
      <button
        class="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
      >
        Ver tudo
      </button>
    </div>

    <ol class="relative space-y-5 pl-6">
      <span
        class="absolute left-3 top-1 bottom-1 w-px bg-gray-200 dark:bg-gray-800"
        aria-hidden="true"
      />
      <li
        v-for="(a, i) in activities"
        :key="i"
        class="relative"
      >
        <span
          class="absolute -left-6 top-0.5 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-white dark:ring-gray-900"
          :class="a.bg"
        >
          <component :is="a.icon" class="w-3.5 h-3.5" :class="a.color" />
        </span>

        <div class="flex flex-col">
          <p class="text-sm text-gray-700 dark:text-gray-300">
            <span class="font-medium text-gray-900 dark:text-gray-100">
              {{ a.who }}
            </span>
            {{ a.text }}
          </p>
          <span class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {{ a.time }}
          </span>
        </div>
      </li>
    </ol>
  </div>
</template>

<script setup>
import {
  ShoppingCart,
  UserPlus,
  CreditCard,
  PackageCheck,
  AlertCircle
} from 'lucide-vue-next'

const activities = [
  {
    who: 'Ana Souza',
    text: 'finalizou o pedido #4521 no valor de R$ 1.290,50',
    time: 'há 5 minutos',
    icon: ShoppingCart,
    bg: 'bg-indigo-500/10',
    color: 'text-indigo-500'
  },
  {
    who: 'Bruno Lima',
    text: 'cadastrou-se como novo cliente',
    time: 'há 22 minutos',
    icon: UserPlus,
    bg: 'bg-emerald-500/10',
    color: 'text-emerald-500'
  },
  {
    who: 'Carla Mendes',
    text: 'pagou o pedido #4519',
    time: 'há 1 hora',
    icon: CreditCard,
    bg: 'bg-sky-500/10',
    color: 'text-sky-500'
  },
  {
    who: 'Estoque',
    text: 'recebeu 32 unidades do "Notebook Pro 14"',
    time: 'há 3 horas',
    icon: PackageCheck,
    bg: 'bg-amber-500/10',
    color: 'text-amber-500'
  },
  {
    who: 'Sistema',
    text: 'alertou estoque baixo de "Headset Bluetooth"',
    time: 'há 5 horas',
    icon: AlertCircle,
    bg: 'bg-rose-500/10',
    color: 'text-rose-500'
  }
]
</script>
