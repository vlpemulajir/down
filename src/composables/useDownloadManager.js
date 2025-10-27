import { ref, computed } from 'vue'
import { useDownloadStore } from '@/stores/useDownloadStore'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useUiStore } from '@/stores/useUiStore'

export function useDownloadManager() {
  const downloadStore = useDownloadStore()
  const historyStore = useHistoryStore()
  const uiStore = useUiStore()

  const isDownloading = ref(false)

  const activeDownloadsCount = computed(() => downloadStore.downloadingCount)
  const canDownload = computed(() => activeDownloadsCount.value < 5)

  const initiateDownload = async (url, platform, options = {}) => {
    if (!canDownload.value) {
      uiStore.showWarning('Maximum concurrent downloads reached')
      return null
    }

    try {
      isDownloading.value = true

      // Create download task
      const task = downloadStore.addDownload(url, platform, options)

      // Add to history
      historyStore.addToHistory({
        id: task.id,
        url,
        platform,
        title: task.title || 'Untitled',
        thumbnail: task.thumbnail
      })

      // Start download
      downloadStore.startDownload(task)

      uiStore.showSuccess('Download started')

      return task
    } catch (error) {
      uiStore.showError('Failed to start download')
      console.error('Download error:', error)
      return null
    } finally {
      isDownloading.value = false
    }
  }

  const batchDownload = async (urls, platform, options = {}) => {
    const tasks = []

    for (const url of urls) {
      if (canDownload.value) {
        const task = await initiateDownload(url, platform, options)
        if (task) {
          tasks.push(task)
        }
      } else {
        uiStore.showWarning('Batch download limit reached')
        break
      }
    }

    return tasks
  }

  const cancelDownload = taskId => {
    downloadStore.cancelDownload(taskId)
    uiStore.showInfo('Download cancelled')
  }

  const retryDownload = taskId => {
    downloadStore.retryDownload(taskId)
    uiStore.showInfo('Retrying download')
  }

  const removeDownload = taskId => {
    downloadStore.removeDownload(taskId)
  }

  return {
    isDownloading,
    activeDownloadsCount,
    canDownload,
    initiateDownload,
    batchDownload,
    cancelDownload,
    retryDownload,
    removeDownload
  }
}
