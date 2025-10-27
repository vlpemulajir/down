import { ref, computed } from 'vue'
import { PLATFORMS } from '@/utils/constants'
import { detectPlatform } from '@/utils/validators'

export function usePlatformDetector() {
  const selectedPlatform = ref(null)
  const detectedPlatform = ref(null)

  const platforms = computed(() => PLATFORMS)

  const activePlatform = computed(() => selectedPlatform.value || detectedPlatform.value)

  const detectFromUrl = url => {
    const platform = detectPlatform(url)
    detectedPlatform.value = platform
    return platform
  }

  const selectPlatform = platformId => {
    const platform = PLATFORMS.find(p => p.id === platformId)
    selectedPlatform.value = platform
  }

  const clearSelection = () => {
    selectedPlatform.value = null
    detectedPlatform.value = null
  }

  const getPlatformById = platformId => {
    return PLATFORMS.find(p => p.id === platformId)
  }

  const getPlatformByName = name => {
    return PLATFORMS.find(p => p.name.toLowerCase() === name.toLowerCase())
  }

  const getSupportedFormats = platformId => {
    const platform = getPlatformById(platformId)
    return platform ? platform.formats : []
  }

  return {
    selectedPlatform,
    detectedPlatform,
    platforms,
    activePlatform,
    detectFromUrl,
    selectPlatform,
    clearSelection,
    getPlatformById,
    getPlatformByName,
    getSupportedFormats
  }
}
