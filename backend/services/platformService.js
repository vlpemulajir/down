const platforms = require('../config/platforms')
const { detectPlatform, isValidUrl, normalizeUrl } = require('../utils/validators')
const logger = require('../utils/logger')

class PlatformService {
  getSupportedPlatforms() {
    return Object.entries(platforms).map(([id, platform]) => ({
      id,
      name: platform.name,
      formats: platform.formats,
      features: platform.features
    }))
  }

  getPlatformById(platformId) {
    return platforms[platformId] || null
  }

  detectPlatformFromUrl(url) {
    if (!isValidUrl(url)) {
      throw new Error('Invalid URL format')
    }

    const platformId = detectPlatform(url)

    if (!platformId) {
      throw new Error('Platform not supported')
    }

    return {
      id: platformId,
      ...platforms[platformId]
    }
  }

  validateUrl(url, platformId = null) {
    if (!isValidUrl(url)) {
      return {
        valid: false,
        error: 'Invalid URL format'
      }
    }

    const detectedPlatformId = detectPlatform(url)

    if (!detectedPlatformId) {
      return {
        valid: false,
        error: 'Platform not supported'
      }
    }

    if (platformId && platformId !== detectedPlatformId) {
      return {
        valid: false,
        error: `URL does not match platform ${platformId}`
      }
    }

    return {
      valid: true,
      platform: detectedPlatformId,
      normalizedUrl: normalizeUrl(url)
    }
  }

  getSupportedFormats(platformId) {
    const platform = platforms[platformId]
    return platform ? platform.formats : []
  }

  isPlatformSupported(platformId) {
    return !!platforms[platformId]
  }

  getFeatures(platformId) {
    const platform = platforms[platformId]
    return platform ? platform.features : []
  }

  validateFormat(platformId, format) {
    const supportedFormats = this.getSupportedFormats(platformId)
    return supportedFormats.includes(format)
  }

  getPlatformStats() {
    return {
      total: Object.keys(platforms).length,
      platforms: this.getSupportedPlatforms()
    }
  }
}

module.exports = new PlatformService()
