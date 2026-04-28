# Vue SaaS Template

Template de painel administrativo (SaaS dashboard) construído com **Vue 3**, **Vite** e **Tailwind CSS**.

## Stack

- [Vue 3](https://vuejs.org/) + Composition API (`<script setup>`)
- [Vite](https://vitejs.dev/) como bundler
- [Vue Router 4](https://router.vuejs.org/) para roteamento
- [Tailwind CSS](https://tailwindcss.com/) com `darkMode: 'class'`
- [ApexCharts](https://apexcharts.com/) via `vue3-apexcharts` para os gráficos
- [Lucide](https://lucide.dev/) para ícones

## Funcionalidades

- Sidebar colapsável com **menus e submenus aninhados** (com flyout quando colapsado)
- **Dark / Light mode** completo, com persistência em `localStorage` e respeito ao `prefers-color-scheme` do sistema
- Sem flash ao recarregar (FOUC) graças a um script inline no `index.html`
- Dashboard rico com:
  - KPIs com sparklines
  - Gráfico de área (faturamento) com filtro de período
  - Donut chart (vendas por categoria)
  - Tabela de pedidos recentes com badges de status
  - Ranking de produtos mais vendidos
  - Timeline de atividade recente
  - Card de insight com gradient

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
├── components/
│   ├── dashboard/        # Componentes do dashboard (KPIs, charts, tabela...)
│   ├── Sidebar.vue
│   ├── SidebarItem.vue   # Item recursivo (suporta submenus em N níveis)
│   └── ThemeToggle.vue
├── composables/
│   ├── useTheme.js       # Light / Dark / System
│   └── useChartTheme.js  # Sincroniza ApexCharts com o tema
├── layouts/
│   └── MainLayout.vue
├── routes/
│   └── index.js
├── views/
│   └── Dashboard.vue
├── App.vue
├── main.js
└── style.css
```

## Licença

MIT
