<template>
  <div
    class="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm overflow-hidden"
  >
    <div class="p-5 flex items-center justify-between">
      <div>
        <h3 class="text-base font-semibold text-gray-900 dark:text-gray-100">
          Pedidos recentes
        </h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          Últimos 5 pedidos registrados
        </p>
      </div>
      <button
        class="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
      >
        Ver todos
      </button>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr
            class="text-left text-gray-500 dark:text-gray-400 border-y border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50"
          >
            <th class="font-medium px-5 py-2.5">Pedido</th>
            <th class="font-medium px-5 py-2.5">Cliente</th>
            <th class="font-medium px-5 py-2.5">Valor</th>
            <th class="font-medium px-5 py-2.5">Status</th>
            <th class="font-medium px-5 py-2.5">Data</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(order, i) in orders"
            :key="order.id"
            :class="[
              'border-b last:border-b-0 border-gray-100 dark:border-gray-800/60 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition',
              i % 2 === 1 ? 'bg-gray-50/50 dark:bg-gray-900/30' : ''
            ]"
          >
            <td class="px-5 py-3 font-medium text-gray-900 dark:text-gray-100">
              #{{ order.id }}
            </td>
            <td class="px-5 py-3">
              <div class="flex items-center gap-2">
                <div
                  class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium text-white"
                  :style="{ backgroundColor: avatarColor(order.customer) }"
                >
                  {{ initials(order.customer) }}
                </div>
                <span class="text-gray-700 dark:text-gray-300">
                  {{ order.customer }}
                </span>
              </div>
            </td>
            <td class="px-5 py-3 text-gray-700 dark:text-gray-300">
              R$ {{ formatBRL(order.value) }}
            </td>
            <td class="px-5 py-3">
              <span
                :class="[
                  'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium',
                  statusStyle(order.status)
                ]"
              >
                <span
                  class="w-1.5 h-1.5 rounded-full"
                  :class="statusDot(order.status)"
                />
                {{ statusLabel(order.status) }}
              </span>
            </td>
            <td class="px-5 py-3 text-gray-500 dark:text-gray-400">
              {{ order.date }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
const orders = [
  { id: '4521', customer: 'Ana Souza', value: 1290.5, status: 'paid', date: '28/04' },
  { id: '4520', customer: 'Bruno Lima', value: 458.0, status: 'pending', date: '28/04' },
  { id: '4519', customer: 'Carla Mendes', value: 2870.9, status: 'paid', date: '27/04' },
  { id: '4518', customer: 'Diego Rocha', value: 199.9, status: 'cancelled', date: '27/04' },
  { id: '4517', customer: 'Eduarda Pires', value: 745.0, status: 'shipping', date: '26/04' }
]

function formatBRL(v) {
  return v.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

function initials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

function avatarColor(name) {
  const palette = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e', '#0ea5e9', '#8b5cf6']
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return palette[Math.abs(hash) % palette.length]
}

function statusLabel(s) {
  return {
    paid: 'Pago',
    pending: 'Pendente',
    cancelled: 'Cancelado',
    shipping: 'Enviado'
  }[s]
}

function statusStyle(s) {
  return {
    paid: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    pending: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    cancelled: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    shipping: 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
  }[s]
}

function statusDot(s) {
  return {
    paid: 'bg-emerald-500',
    pending: 'bg-amber-500',
    cancelled: 'bg-rose-500',
    shipping: 'bg-sky-500'
  }[s]
}
</script>
