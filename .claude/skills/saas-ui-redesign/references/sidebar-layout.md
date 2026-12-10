# Sidebar Layout Reference

Pattern for converting a top `<header>` nav into a left sidebar shell in a Vue 3 app using `vue-router`. Assumes tokens from `tokens.css` are imported.

## 1. Shell structure (App.vue)

Replace the top header and the `<main>` wrapper with a shell. The sidebar is a sibling of the content column, not a child of it.

```vue
<template>
  <div class="app-shell" :class="{ 'is-collapsed': collapsed, 'is-drawer-open': drawerOpen }">
    <AppSidebar
      :collapsed="collapsed"
      :drawer-open="drawerOpen"
      @toggle-collapse="toggleCollapsed"
      @close-drawer="drawerOpen = false"
    />
    <div class="app-content">
      <header class="content-header">
        <button
          class="drawer-trigger"
          type="button"
          aria-label="Open navigation"
          :aria-expanded="drawerOpen"
          aria-controls="app-sidebar"
          @click="drawerOpen = true"
        >
          <!-- hamburger icon -->
        </button>
        <!-- optional: page title, LanguageSwitcher, ProfileMenu -->
      </header>
      <FilterBar />
      <main class="page">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppSidebar from './components/AppSidebar.vue'
import FilterBar from './components/FilterBar.vue'
import { useSidebarState } from './composables/useSidebarState'

const { collapsed, toggleCollapsed } = useSidebarState()
const drawerOpen = ref(false)
</script>

<style>
/* Global: shell grid. Kept unscoped so it applies to the root layout. */
.app-shell {
  display: flex;
  min-height: 100vh;
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-sans);
}

.app-content {
  flex: 1;
  min-width: 0;                 /* lets wide tables scroll instead of pushing the layout */
  margin-left: var(--sidebar-width);
  transition: margin-left var(--transition-base);
}

.app-shell.is-collapsed .app-content {
  margin-left: var(--sidebar-width-collapsed);
}

/* Below 768px the sidebar is an overlay drawer, so content takes full width */
@media (max-width: 767px) {
  .app-content {
    margin-left: 0;
  }
}

.page {
  max-width: var(--page-max-width);
  margin: 0 auto;
  padding: var(--page-padding-y) var(--page-padding-x);
}
</style>
```

Notes:
- `min-width: 0` on `.app-content` is required, otherwise a wide table inside a flex child pushes the whole page sideways.
- The FilterBar was previously sticky under a 70px top nav. Make its `top` value `0` (or the height of the content header if one exists), and check that it does not overlap the page heading.

## 2. Nav data (single source of truth)

```js
// src/config/navItems.js
// Labels are i18n keys so the sidebar follows the active locale.
export const navItems = [
  { to: '/', labelKey: 'nav.overview', icon: 'dashboard' },
  { to: '/inventory', labelKey: 'nav.inventory', icon: 'inventory' },
  { to: '/orders', labelKey: 'nav.orders', icon: 'orders' },
  { to: '/spending', labelKey: 'nav.finance', icon: 'spending' },
  { to: '/demand', labelKey: 'nav.demandForecast', icon: 'demand' },
  { to: '/reports', labelKey: 'nav.reports', icon: 'reports' },
]
```

Add `nav.reports` to every locale file. The previous top nav hardcoded "Reports", which will not translate.

## 3. Sidebar component

```vue
<!-- src/components/AppSidebar.vue -->
<template>
  <aside
    id="app-sidebar"
    class="sidebar"
    :class="{ 'is-collapsed': collapsed, 'is-open': drawerOpen }"
    aria-label="Main navigation"
    @keydown.esc="$emit('close-drawer')"
  >
    <div class="sidebar-brand">
      <span class="brand-mark" aria-hidden="true">F</span>
      <span v-if="!collapsed" class="brand-name">{{ t('nav.companyName') }}</span>
    </div>

    <nav class="sidebar-nav">
      <ul>
        <li v-for="item in navItems" :key="item.to">
          <router-link
            :to="item.to"
            class="nav-link"
            :title="collapsed ? t(item.labelKey) : undefined"
            @click="$emit('close-drawer')"
          >
            <NavIcon :name="item.icon" />
            <span v-if="!collapsed" class="nav-label">{{ t(item.labelKey) }}</span>
          </router-link>
        </li>
      </ul>
    </nav>

    <div class="sidebar-footer">
      <button
        class="collapse-toggle"
        type="button"
        :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        :aria-expanded="!collapsed"
        @click="$emit('toggle-collapse')"
      >
        <!-- chevron icon, rotated when collapsed -->
      </button>
    </div>
  </aside>

  <!-- Overlay only renders in drawer mode; click closes the drawer -->
  <div
    v-if="drawerOpen"
    class="sidebar-overlay"
    @click="$emit('close-drawer')"
  />
</template>

<script setup>
import { useI18n } from '../composables/useI18n'   // use the project's own i18n composable
import { navItems } from '../config/navItems'
import NavIcon from './NavIcon.vue'

defineProps({
  collapsed: Boolean,
  drawerOpen: Boolean,
})
defineEmits(['toggle-collapse', 'close-drawer'])

const { t } = useI18n()
</script>

<style scoped>
.sidebar {
  position: fixed;
  inset: 0 auto 0 0;            /* top:0 right:auto bottom:0 left:0 */
  width: var(--sidebar-width);
  display: flex;
  flex-direction: column;
  background: var(--sidebar-bg);
  color: var(--sidebar-text);
  border-right: 1px solid var(--sidebar-border);
  z-index: var(--z-sidebar);
  transition: width var(--transition-base), transform var(--transition-base);
}

.sidebar.is-collapsed {
  width: var(--sidebar-width-collapsed);
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: var(--topbar-height);
  padding: 0 var(--space-4);
  color: var(--sidebar-text-strong);
  font-weight: var(--font-weight-semibold);
  overflow: hidden;
}

.sidebar-nav ul {
  list-style: none;
  margin: 0;
  padding: var(--space-2);
}

.nav-link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  color: inherit;
  text-decoration: none;
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-medium);
  white-space: nowrap;
  transition: background var(--transition-fast), color var(--transition-fast);
}

.nav-link:hover {
  background: var(--sidebar-hover-bg);
  color: var(--sidebar-text-strong);
}

.nav-link.router-link-active {
  background: var(--sidebar-active-bg);
  color: var(--sidebar-active-text);
}

.nav-link:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.sidebar-footer {
  margin-top: auto;
  padding: var(--space-2);
  border-top: 1px solid var(--sidebar-border);
}

.sidebar-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  z-index: var(--z-overlay);
}

/* Mobile: off-canvas drawer */
@media (max-width: 767px) {
  .sidebar {
    transform: translateX(-100%);
  }
  .sidebar.is-open {
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sidebar,
  .nav-link {
    transition: none;
  }
}
</style>
```

Notes:
- `router-link-active` is the class Vue Router adds to the matching link. Note that `/` is also active for nested routes only when `exact` is used; this app's routes are flat, so the default is fine.
- Collapsed mode hides labels but keeps `title` on each link, so the icon is still identifiable on hover.
- The overlay is rendered outside `<aside>` so it covers the full viewport.

## 4. Collapse state composable

```js
// src/composables/useSidebarState.js
import { ref, watch } from 'vue'

const STORAGE_KEY = 'sidebar-collapsed'

// Read once at module load. Storage can throw in private mode or with blocked
// site data, so every access is wrapped and falls back to expanded.
function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

const collapsed = ref(readStored())

watch(collapsed, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, value ? '1' : '0')
  } catch {
    // Persistence is a convenience; ignore write failures.
  }
})

export function useSidebarState() {
  const toggleCollapsed = () => {
    collapsed.value = !collapsed.value
  }
  return { collapsed, toggleCollapsed }
}
```

Module-level state is shared across components, which is intended: there is one sidebar.

## 5. Drawer behavior checklist (mobile, below 768px)
- Trigger button has `aria-label`, `aria-expanded` and `aria-controls="app-sidebar"`.
- On open, move focus to the first nav link. On close, return focus to the trigger.
- Esc closes the drawer (handled by `@keydown.esc` on the aside, so focus must be inside it on open).
- Route change closes the drawer (handled by the `@click` on links). Also consider a `watch` on `$route` for programmatic navigation.
- Body scroll is locked while open: add `overflow: hidden` to `document.body` in a watcher and remove it on close.
- Overlay click closes the drawer.

## 6. Accessibility notes
- `<aside>` with `aria-label` is a landmark. Use `<nav>` inside it for the link list (already included).
- Icons are decorative (`aria-hidden="true"`); the link text or `title` supplies the name. Collapsed links need an accessible name, so add `aria-label` to the link when the label span is removed.
- Contrast: check `--sidebar-text` against `--sidebar-bg` (WCAG AA needs 4.5:1 for normal text).
