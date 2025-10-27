import { ref } from 'vue'
import { downloadFile } from '@/utils/helpers'
import { formatFileSize } from '@/utils/formatters'
import { isVideoFormat, isAudioFormat, isImageFormat } from '@/utils/downloadUtils'

export function useFileHandler() {
  const processing = ref(false)
  const error = ref(null)

  const handleDownload = async (url, filename) => {
    try {
      processing.value = true
      error.value = null

      downloadFile(url, filename)

      return true
    } catch (err) {
      error.value = err.message
      console.error('Download error:', err)
      return false
    } finally {
      processing.value = false
    }
  }

  const getFileType = filename => {
    const extension = filename.split('.').pop().toLowerCase()

    if (isVideoFormat(extension)) return 'video'
    if (isAudioFormat(extension)) return 'audio'
    if (isImageFormat(extension)) return 'image'

    return 'unknown'
  }

  const getFileIcon = filename => {
    const type = getFileType(filename)

    const icons = {
      video: '🎥',
      audio: '🎵',
      image: '🖼️',
      unknown: '📄'
    }

    return icons[type] || icons.unknown
  }

  const validateFile = (file, maxSize = 500 * 1024 * 1024) => {
    if (!file) {
      return { valid: false, error: 'No file provided' }
    }

    if (file.size > maxSize) {
      return {
        valid: false,
        error: `File too large. Maximum size: ${formatFileSize(maxSize)}`
      }
    }

    return { valid: true, error: null }
  }

  const readFileAsDataURL = file => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = e => resolve(e.target.result)
      reader.onerror = reject

      reader.readAsDataURL(file)
    })
  }

  return {
    processing,
    error,
    handleDownload,
    getFileType,
    getFileIcon,
    validateFile,
    readFileAsDataURL
  }
}
