import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { applyTheme } from '@/utils/theme'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const theme = ref(localStorage.getItem('theme') || 'light')
  const device = ref('desktop')

  const isDark = computed(function() { return theme.value === 'dark' })
  const sidebarWidth = computed(function() {
    return device.value === 'mobile' ? '100%' : sidebarCollapsed.value ? '64px' : '220px'
  })

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function toggleTheme() {
    const next = theme.value === 'light' ? 'dark' : 'light'
    theme.value = next
    applyTheme(next)
  }

  function setDevice(d) {
    device.value = d
  }

  return { sidebarCollapsed, theme, device, isDark, sidebarWidth, toggleSidebar, toggleTheme, setDevice }
})