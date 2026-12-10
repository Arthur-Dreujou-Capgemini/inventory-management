# Navigation Icons Reference

Inline SVG icons with no dependencies. Each icon is 24x24, uses `stroke="currentColor"` so it inherits the link color, and uses a 1.75 stroke. Icons are decorative, so they are hidden from assistive technology. Emojis are not used in UI (see project CLAUDE.md).

## NavIcon component

```vue
<!-- src/components/NavIcon.vue -->
<template>
  <svg
    class="nav-icon"
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <component :is="icons[name]" v-if="icons[name]" />
  </svg>
</template>

<script setup>
import { h } from 'vue'

defineProps({
  name: { type: String, required: true },
})

// Each entry is a render-only component returning SVG child elements. This keeps
// the icons in one file without a runtime icon library.
const icons = {
  dashboard: {
    render: () => [
      h('rect', { x: 3, y: 3, width: 7, height: 9, rx: 1 }),
      h('rect', { x: 14, y: 3, width: 7, height: 5, rx: 1 }),
      h('rect', { x: 14, y: 12, width: 7, height: 9, rx: 1 }),
      h('rect', { x: 3, y: 16, width: 7, height: 5, rx: 1 }),
    ],
  },
  inventory: {
    render: () => [
      h('path', { d: 'M21 8 12 3 3 8v8l9 5 9-5V8z' }),
      h('path', { d: 'M3 8l9 5 9-5M12 13v8' }),
    ],
  },
  orders: {
    render: () => [
      h('rect', { x: 5, y: 4, width: 14, height: 17, rx: 2 }),
      h('path', { d: 'M9 4V3h6v1M9 12h6M9 16h6' }),
    ],
  },
  spending: {
    render: () => [
      h('circle', { cx: 12, cy: 12, r: 9 }),
      h('path', { d: 'M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1.1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1.2 0-2.2-.6-2.7-1.5M12 6v2m0 8v2' }),
    ],
  },
  demand: {
    render: () => [
      h('polyline', { points: '3 17 9 11 13 15 21 7' }),
      h('polyline', { points: '15 7 21 7 21 13' }),
    ],
  },
  reports: {
    render: () => [
      h('path', { d: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z' }),
      h('path', { d: 'M14 3v6h6M8 13h8M8 17h5' }),
    ],
  },
  chevron: {
    render: () => [h('polyline', { points: '15 18 9 12 15 6' })],
  },
  menu: {
    render: () => [h('path', { d: 'M4 6h16M4 12h16M4 18h16' })],
  },
}
</script>
```

## Usage in navItems

`icon` values in `src/config/navItems.js` must match the keys above: `dashboard`, `inventory`, `orders`, `spending`, `demand`, `reports`. The `chevron` and `menu` icons are for the collapse toggle and the mobile hamburger.

## Adding an icon
- Draw on a 24x24 grid with 2px padding inside.
- Use only `rect`, `circle`, `polyline`, `path` and `line` elements.
- Do not set `fill` on the element; the root `svg` sets `fill="none"`.
- Keep the stroke width at the root level so all icons match.
