import { sanitizeFilename } from './validators'
import { generateId } from './helpers'

export const createDownloadTask = (url, platform, options = {}) => {
  return {
    id: generateId(),
    url,
    platform,
    quality: options.quality || 'highest',
    format: options.format || 'mp4',
    status: 'idle',
    progress: 0,
    speed: 0,
    timeRemaining: 0,
    fileSize: 0,
    downloadedSize: 0,
    filename: '',
    thumbnail: '',
    title: '',
    duration: 0,
    createdAt: Date.now(),
    startedAt: null,
    completedAt: null,
    error: null
  }
}

export const calculateProgress = (downloaded, total) => {
  if (!total || total === 0) return 0
  return Math.min(Math.round((downloaded / total) * 100), 100)
}

export const calculateSpeed = (downloaded, startTime) => {
  const elapsed = (Date.now() - startTime) / 1000
  if (elapsed === 0) return 0
  return downloaded / elapsed
}

export const calculateTimeRemaining = (downloaded, total, speed) => {
  if (!speed || speed === 0) return 0
  const remaining = total - downloaded
  return remaining / speed
}

export const generateFilename = (title, platform, format) => {
  const timestamp = Date.now()
  const cleanTitle = sanitizeFilename(title || 'download')
  return `${cleanTitle}_${platform}_${timestamp}.${format}`
}

export const getFileExtension = filename => {
  return filename.split('.').pop().toLowerCase()
}

export const isVideoFormat = format => {
  return ['mp4', 'webm', 'avi', 'mov', 'mkv', 'flv'].includes(format.toLowerCase())
}

export const isAudioFormat = format => {
  return ['mp3', 'wav', 'aac', 'ogg', 'flac', 'm4a'].includes(format.toLowerCase())
}

export const isImageFormat = format => {
  return ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp'].includes(format.toLowerCase())
}

export const mockDownloadProgress = (task, onProgress, onComplete) => {
  let progress = 0
  const interval = setInterval(() => {
    progress += Math.random() * 10
    if (progress >= 100) {
      progress = 100
      clearInterval(interval)
      onComplete(task)
    } else {
      onProgress({ ...task, progress: Math.round(progress) })
    }
  }, 500)

  return () => clearInterval(interval)
}
