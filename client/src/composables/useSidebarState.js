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

// Module-level state is shared on purpose: there is exactly one sidebar.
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
