<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
      <div>
        <h1 class="text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Olá, Thiago 👋
        </h1>
        <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Aqui está um resumo do desempenho do seu negócio hoje.
        </p>
      </div>

      <div class="flex items-center gap-2">
        <button
          class="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
        >
          <Calendar class="w-4 h-4" />
          Abril 2026
        </button>
        <button
          class="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition"
        >
          <Plus class="w-4 h-4" />
          Novo pedido
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <StatCard
        v-for="stat in stats"
        :key="stat.label"
        v-bind="stat"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2">
        <RevenueChart />
      </div>
      <div>
        <CategoryChart />
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2">
        <RecentOrders />
      </div>
      <div>
        <TopProducts />
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <ActivityFeed />
      <div
        class="bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl p-6 text-white shadow-sm flex flex-col justify-between"
      >
        <div>
          <span
            class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/15 text-xs font-medium"
          >
            <Sparkles class="w-3.5 h-3.5" />
            Insight
          </span>
          <h3 class="text-xl font-semibold mt-3">
            Você está 18% acima da meta deste mês.
          </h3>
          <p class="text-sm text-white/80 mt-2 max-w-md">
            Mantendo o ritmo atual, você bate o recorde anual em 14 dias.
            Que tal lançar uma campanha para acelerar ainda mais?
          </p>
        </div>
        <div class="flex items-center gap-3 mt-6">
          <button
            class="px-3 py-2 text-sm rounded-lg bg-white text-indigo-600 font-medium hover:bg-white/90 transition"
          >
            Criar campanha
          </button>
          <button
            class="px-3 py-2 text-sm rounded-lg border border-white/30 hover:bg-white/10 transition"
          >
            Ver relatório
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { DollarSign, ShoppingBag, Users, TrendingUp, Calendar, Plus, Sparkles } from 'lucide-vue-next'
import StatCard from '@/components/dashboard/StatCard.vue'
import RevenueChart from '@/components/dashboard/RevenueChart.vue'
import CategoryChart from '@/components/dashboard/CategoryChart.vue'
import RecentOrders from '@/components/dashboard/RecentOrders.vue'
import TopProducts from '@/components/dashboard/TopProducts.vue'
import ActivityFeed from '@/components/dashboard/ActivityFeed.vue'

const stats = [
  {
    label: 'Receita',
    value: 'R$ 84.320',
    change: 18.2,
    icon: DollarSign,
    iconBg: 'bg-indigo-500/10',
    iconColor: 'text-indigo-500',
    color: '#6366f1',
    data: [20, 28, 22, 35, 30, 42, 38, 50, 48, 56, 60, 72]
  },
  {
    label: 'Pedidos',
    value: '1.284',
    change: 7.4,
    icon: ShoppingBag,
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-500',
    color: '#10b981',
    data: [10, 12, 14, 11, 16, 18, 20, 22, 19, 24, 27, 30]
  },
  {
    label: 'Novos clientes',
    value: '342',
    change: 12.6,
    icon: Users,
    iconBg: 'bg-sky-500/10',
    iconColor: 'text-sky-500',
    color: '#0ea5e9',
    data: [4, 6, 5, 8, 9, 11, 10, 12, 14, 13, 16, 18]
  },
  {
    label: 'Conversão',
    value: '4,8%',
    change: -2.1,
    icon: TrendingUp,
    iconBg: 'bg-rose-500/10',
    iconColor: 'text-rose-500',
    color: '#f43f5e',
    data: [5, 5.2, 4.8, 5.1, 5.0, 4.9, 5.0, 4.7, 4.8, 4.6, 4.7, 4.8]
  }
]
</script>
