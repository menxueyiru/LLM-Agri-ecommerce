import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAppStore } from '@/stores/app'

export function usePage() {
  const loading = ref(false)

  function setLoading(val) {
    loading.value = val
  }

  return { loading, setLoading }
}

export function useResponsive() {
  const appStore = useAppStore()

  function checkWidth() {
    const width = window.innerWidth
    appStore.setDevice(width < 768 ? 'mobile' : 'desktop')
  }

  onMounted(function() {
    checkWidth()
    window.addEventListener('resize', checkWidth)
  })

  onUnmounted(function() {
    window.removeEventListener('resize', checkWidth)
  })

  return {
    isMobile: computed(function() { return appStore.device === 'mobile' })
  }
}