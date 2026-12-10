<template>
  <svg
    v-if="shapes.length"
    class="nav-icon"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <component
      :is="shape.tag"
      v-for="shape in shapes"
      :key="shape.id"
      v-bind="shape.attrs"
    />
  </svg>
</template>

<script>
import { computed } from 'vue'

// Shape definitions on a 24x24 grid. `id` is a stable per-icon key for v-for.
const ICONS = {
  dashboard: [
    { id: 'tl', tag: 'rect', attrs: { x: 3, y: 3, width: 7, height: 7, rx: 1 } },
    { id: 'tr', tag: 'rect', attrs: { x: 14, y: 3, width: 7, height: 7, rx: 1 } },
    { id: 'bl', tag: 'rect', attrs: { x: 3, y: 14, width: 7, height: 7, rx: 1 } },
    { id: 'br', tag: 'rect', attrs: { x: 14, y: 14, width: 7, height: 7, rx: 1 } }
  ],
  inventory: [
    { id: 'body', tag: 'path', attrs: { d: 'M21 8l-9-5-9 5v8l9 5 9-5z' } },
    { id: 'top', tag: 'path', attrs: { d: 'M3 8l9 5 9-5' } },
    { id: 'edge', tag: 'path', attrs: { d: 'M12 13v8' } }
  ],
  orders: [
    { id: 'board', tag: 'rect', attrs: { x: 5, y: 4, width: 14, height: 17, rx: 2 } },
    { id: 'clip', tag: 'rect', attrs: { x: 9, y: 2, width: 6, height: 4, rx: 1 } },
    { id: 'lines', tag: 'path', attrs: { d: 'M9 12h6M9 16h6' } }
  ],
  spending: [
    { id: 'ring', tag: 'circle', attrs: { cx: 12, cy: 12, r: 9 } },
    { id: 'bar', tag: 'path', attrs: { d: 'M12 6.5v11' } },
    {
      id: 'mark',
      tag: 'path',
      attrs: { d: 'M14.8 9.4c-.4-.8-1.4-1.3-2.8-1.3-1.5 0-2.6.8-2.6 1.9 0 2.5 5.4 1.3 5.4 3.9 0 1.1-1.2 1.9-2.8 1.9-1.4 0-2.4-.5-2.9-1.4' }
    }
  ],
  demand: [
    { id: 'line', tag: 'polyline', attrs: { points: '3 17 9 11 13 15 21 7' } },
    { id: 'head', tag: 'polyline', attrs: { points: '15 7 21 7 21 13' } }
  ],
  reports: [
    { id: 'page', tag: 'path', attrs: { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' } },
    { id: 'fold', tag: 'path', attrs: { d: 'M14 3v5h5' } },
    { id: 'lines', tag: 'path', attrs: { d: 'M9 13h6M9 17h6' } }
  ],
  chevron: [
    { id: 'arrow', tag: 'polyline', attrs: { points: '15 18 9 12 15 6' } }
  ],
  menu: [
    { id: 'bars', tag: 'path', attrs: { d: 'M4 6h16M4 12h16M4 18h16' } }
  ]
}

export default {
  name: 'NavIcon',
  props: {
    name: {
      type: String,
      required: true
    }
  },
  setup(props) {
    // Unknown names yield an empty list, so nothing is rendered.
    const shapes = computed(() => ICONS[props.name] || [])
    return { shapes }
  }
}
</script>

<style scoped>
.nav-icon {
  flex-shrink: 0;
  display: block;
}
</style>
