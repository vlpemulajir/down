import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { createDownloadTask, mockDownloadProgress } from '@/utils/downloadUtils'
import { DOWNLOAD_STATUS } from '@/utils/constants'

export const useDownloadStore = defineStore('download', () => {
  const downloads = ref([])
  const activeDownloads = ref([])
  const currentDownload = ref(null)

  const allDownloads = computed(() => downloads.value)
  const completedDownloads = computed(() =>
    downloads.value.filter(d => d.status === DOWNLOAD_STATUS.COMPLETED)
  )
  const failedDownloads = computed(() =>
    downloads.value.filter(d => d.status === DOWNLOAD_STATUS.ERROR)
  )
  const downloadingCount = computed(() => activeDownloads.value.length)
  const totalDownloaded = computed(() => completedDownloads.value.length)

  const addDownload = (url, platform, options) => {
    const task = createDownloadTask(url, platform, options)
    downloads.value.unshift(task)
    return task
  }

  const startDownload = task => {
    task.status = DOWNLOAD_STATUS.ANALYZING
    task.startedAt = Date.now()

    // Simulate analysis
    setTimeout(() => {
      task.status = DOWNLOAD_STATUS.DOWNLOADING
      task.fileSize = Math.floor(Math.random() * 50000000) + 5000000
      task.title = `${task.platform.name} Video ${Date.now()}`
      task.thumbnail = `https://via.placeholder.com/640x360/667eea/ffffff?text=${task.platform.name}`

      activeDownloads.value.push(task)

      // Mock download progress
      const cancel = mockDownloadProgress(
        task,
        updatedTask => {
          const index = downloads.value.findIndex(d => d.id === task.id)
          if (index !== -1) {
            downloads.value[index] = { ...downloads.value[index], ...updatedTask }
          }
        },
        completedTask => {
          completeDownload(completedTask.id)
        }
      )

      task.cancelFn = cancel
    }, 1500)
  }

  const completeDownload = taskId => {
    const task = downloads.value.find(d => d.id === taskId)
    if (task) {
      task.status = DOWNLOAD_STATUS.COMPLETED
      task.completedAt = Date.now()
      task.progress = 100
      activeDownloads.value = activeDownloads.value.filter(d => d.id !== taskId)
    }
  }

  const cancelDownload = taskId => {
    const task = downloads.value.find(d => d.id === taskId)
    if (task) {
      if (task.cancelFn) {
        task.cancelFn()
      }
      task.status = DOWNLOAD_STATUS.CANCELLED
      activeDownloads.value = activeDownloads.value.filter(d => d.id !== taskId)
    }
  }

  const retryDownload = taskId => {
    const task = downloads.value.find(d => d.id === taskId)
    if (task) {
      task.status = DOWNLOAD_STATUS.IDLE
      task.progress = 0
      task.error = null
      startDownload(task)
    }
  }

  const removeDownload = taskId => {
    downloads.value = downloads.value.filter(d => d.id !== taskId)
    activeDownloads.value = activeDownloads.value.filter(d => d.id !== taskId)
  }

  const clearCompleted = () => {
    downloads.value = downloads.value.filter(d => d.status !== DOWNLOAD_STATUS.COMPLETED)
  }

  const clearAll = () => {
    downloads.value = []
    activeDownloads.value = []
  }

  return {
    downloads,
    activeDownloads,
    currentDownload,
    allDownloads,
    completedDownloads,
    failedDownloads,
    downloadingCount,
    totalDownloaded,
    addDownload,
    startDownload,
    completeDownload,
    cancelDownload,
    retryDownload,
    removeDownload,
    clearCompleted,
    clearAll
  }
})
