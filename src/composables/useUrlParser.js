import { ref } from 'vue'
import { isValidUrl, detectPlatform, extractVideoId } from '@/utils/validators'

export function useUrlParser() {
  const url = ref('')
  const platform = ref(null)
  const videoId = ref(null)
  const isValid = ref(false)
  const error = ref(null)

  const parseUrl = inputUrl => {
    url.value = inputUrl.trim()
    error.value = null

    if (!url.value) {
      isValid.value = false
      platform.value = null
      videoId.value = null
      return
    }

    if (!isValidUrl(url.value)) {
      isValid.value = false
      error.value = 'Invalid URL format'
      return
    }

    const detectedPlatform = detectPlatform(url.value)

    if (!detectedPlatform) {
      isValid.value = false
      error.value = 'Platform not supported'
      return
    }

    platform.value = detectedPlatform
    videoId.value = extractVideoId(url.value, detectedPlatform)
    isValid.value = true
  }

  const reset = () => {
    url.value = ''
    platform.value = null
    videoId.value = null
    isValid.value = false
    error.value = null
  }

  return {
    url,
    platform,
    videoId,
    isValid,
    error,
    parseUrl,
    reset
  }
}
