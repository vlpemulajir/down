import { PLATFORMS } from './constants'

export const isValidUrl = url => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export const detectPlatform = url => {
  if (!isValidUrl(url)) return null

  for (const platform of PLATFORMS) {
    for (const pattern of platform.urlPatterns) {
      if (pattern.test(url)) {
        return platform
      }
    }
  }

  return null
}

export const validateUrlForPlatform = (url, platformId) => {
  const platform = PLATFORMS.find(p => p.id === platformId)
  if (!platform) return false

  return platform.urlPatterns.some(pattern => pattern.test(url))
}

export const extractVideoId = (url, platform) => {
  if (!platform) return null

  try {
    const urlObj = new URL(url)

    switch (platform.id) {
      case 'youtube':
        return urlObj.searchParams.get('v') || urlObj.pathname.split('/').pop()
      case 'tiktok':
        return urlObj.pathname.split('/').filter(Boolean).pop()
      case 'twitter':
        return urlObj.pathname.split('/status/')[1]?.split('/')[0]
      case 'instagram':
        return urlObj.pathname.split('/p/')[1]?.split('/')[0]
      default:
        return urlObj.pathname.split('/').filter(Boolean).pop()
    }
  } catch {
    return null
  }
}

export const isValidFileSize = (size, maxSize = 500 * 1024 * 1024) => {
  return size > 0 && size <= maxSize
}

export const sanitizeFilename = filename => {
  return filename
    .replace(/[^a-z0-9._-]/gi, '_')
    .replace(/_{2,}/g, '_')
    .substring(0, 255)
}
