// Single source of truth for sidebar navigation.
// Labels are i18n keys so the sidebar follows the active locale.
// `icon` must match a key in NavIcon.vue.
export const navItems = [
  { to: '/', labelKey: 'nav.overview', icon: 'dashboard' },
  { to: '/inventory', labelKey: 'nav.inventory', icon: 'inventory' },
  { to: '/orders', labelKey: 'nav.orders', icon: 'orders' },
  { to: '/spending', labelKey: 'nav.finance', icon: 'spending' },
  { to: '/demand', labelKey: 'nav.demandForecast', icon: 'demand' },
  { to: '/reports', labelKey: 'nav.reports', icon: 'reports' }
]
