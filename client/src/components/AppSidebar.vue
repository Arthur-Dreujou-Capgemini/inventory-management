<template>
  <aside
    id="app-sidebar"
    class="sidebar"
    :class="{ 'is-collapsed': collapsed, 'is-open': drawerOpen }"
    :aria-label="t('nav.mainNavigation')"
    @keydown.esc="$emit('close-drawer')"
  >
    <div class="brand">
      <span class="brand-mark" aria-hidden="true">C</span>
      <div v-if="!collapsed" class="brand-text">
        <span class="brand-name">{{ t('nav.companyName') }}</span>
        <span class="brand-subtitle">{{ t('nav.subtitle') }}</span>
      </div>
    </div>

    <nav class="sidebar-nav">
      <ul class="nav-list">
        <li v-for="item in navItems" :key="item.to">
          <!-- router-link sets aria-current="page" on the exact-active link by default -->
          <router-link
            :to="item.to"
            class="nav-link"
            :aria-label="collapsed ? t(item.labelKey) : undefined"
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
        type="button"
        class="collapse-toggle"
        :aria-label="collapsed ? t('nav.expandSidebar') : t('nav.collapseSidebar')"
        :title="collapsed ? t('nav.expandSidebar') : t('nav.collapseSidebar')"
        :aria-expanded="!collapsed"
        @click="$emit('toggle-collapse')"
      >
        <NavIcon name="chevron" class="collapse-icon" :class="{ 'is-flipped': collapsed }" />
      </button>
    </div>
  </aside>

  <!-- Backdrop for drawer mode; hidden on desktop by the media query -->
  <div v-if="drawerOpen" class="sidebar-overlay" @click="$emit('close-drawer')"></div>
</template>

<script>
import { navItems } from '../config/navItems'
import { useI18n } from '../composables/useI18n'
import NavIcon from './NavIcon.vue'

export default {
  name: 'AppSidebar',
  components: { NavIcon },
  props: {
    collapsed: {
      type: Boolean,
      default: false
    },
    drawerOpen: {
      type: Boolean,
      default: false
    }
  },
  emits: ['toggle-collapse', 'close-drawer'],
  setup() {
    const { t } = useI18n()
    return { t, navItems }
  }
}
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  width: var(--sidebar-width);
  background: var(--sidebar-bg);
  border-right: 1px solid var(--sidebar-border);
  z-index: var(--z-sidebar);
  overflow-x: hidden;
  transition: width var(--transition-base), transform var(--transition-base);
}

.sidebar.is-collapsed {
  width: var(--sidebar-width-collapsed);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: var(--topbar-height);
  padding: 0 var(--space-4);
  border-bottom: 1px solid var(--sidebar-border);
  flex-shrink: 0;
}

.brand-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: var(--color-primary-text);
  font-weight: 700;
  font-size: var(--font-size-md);
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-name {
  font-size: var(--font-size-md);
  font-weight: 700;
  color: var(--sidebar-text-strong);
  line-height: var(--line-height-tight);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.brand-subtitle {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-3);
}

.nav-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.nav-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  color: var(--sidebar-text);
  text-decoration: none;
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-medium);
  transition: background-color var(--transition-base), color var(--transition-base);
}

.is-collapsed .nav-link {
  justify-content: center;
}

.nav-label {
  /* Long (e.g. Japanese) labels truncate rather than wrap the row */
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nav-link:hover {
  background: var(--sidebar-hover-bg);
  color: var(--sidebar-text-strong);
}

.nav-link.router-link-active,
.nav-link[aria-current='page'] {
  background: var(--sidebar-active-bg);
  color: var(--sidebar-active-text);
}

/* 3px accent bar on the active item, flush with the item's left edge */
.nav-link.router-link-active::before,
.nav-link[aria-current='page']::before {
  content: '';
  position: absolute;
  left: 0;
  top: var(--space-2);
  bottom: var(--space-2);
  width: 3px;
  border-radius: var(--radius-pill);
  background: var(--color-primary);
}

.nav-link:focus-visible,
.collapse-toggle:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.sidebar-footer {
  flex-shrink: 0;
  display: flex;
  justify-content: flex-end;
  padding: var(--space-3);
  border-top: 1px solid var(--sidebar-border);
}

.is-collapsed .sidebar-footer {
  justify-content: center;
}

.collapse-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--sidebar-text);
  cursor: pointer;
  transition: background-color var(--transition-base), color var(--transition-base);
}

.collapse-toggle:hover {
  background: var(--sidebar-hover-bg);
  color: var(--sidebar-text-strong);
}

.collapse-icon {
  transition: transform var(--transition-base);
}

.collapse-icon.is-flipped {
  transform: rotate(180deg);
}

.sidebar-overlay {
  display: none;
}

@media (max-width: 767px) {
  .sidebar,
  .sidebar.is-collapsed {
    /* Drawer mode always uses the full-width sidebar; collapse state is ignored */
    width: var(--sidebar-width);
    transform: translateX(-100%);
  }

  .sidebar.is-open {
    transform: translateX(0);
  }

  .collapse-toggle {
    display: none;
  }

  .sidebar-overlay {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.5);
    z-index: var(--z-overlay);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sidebar,
  .nav-link,
  .collapse-toggle,
  .collapse-icon {
    transition: none;
  }
}
</style>
