const crypto = require('crypto')

const generateSessionId = () => {
  return crypto.randomBytes(16).toString('hex')
}

const formatFileSize = bytes => {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

const generateCacheKey = (platform, url) => {
  const normalized = url.toLowerCase().trim()
  const hash = crypto.createHash('md5').update(normalized).digest('hex')
  return `download:${platform}:${hash}`
}

const sanitizeFilename = filename => {
  return filename
    .replace(/[^a-z0-9._-]/gi, '_')
    .replace(/_{2,}/g, '_')
    .substring(0, 255)
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

const retry = async (fn, maxRetries = 3, delay = 1000) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn()
    } catch (error) {
      if (i === maxRetries - 1) throw error
      await sleep(delay * Math.pow(2, i))
    }
  }
}

const parseUserAgent = userAgent => {
  const isMobile = /mobile|android|iphone|ipad|phone/i.test(userAgent)
  const isBot = /bot|crawler|spider|scraper/i.test(userAgent)

  return {
    isMobile,
    isBot,
    raw: userAgent
  }
}

const extractDomain = url => {
  try {
    const urlObj = new URL(url)
    return urlObj.hostname
  } catch {
    return null
  }
}

const isExpired = (timestamp, ttl) => {
  return Date.now() - timestamp > ttl * 1000
}

const chunkArray = (array, size) => {
  const chunks = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}

module.exports = {
  generateSessionId,
  formatFileSize,
  generateCacheKey,
  sanitizeFilename,
  sleep,
  retry,
  parseUserAgent,
  extractDomain,
  isExpired,
  chunkArray
}
