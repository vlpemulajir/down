const axios = require('axios')
const config = require('../config')
const logger = require('../utils/logger')
const { retry, formatFileSize, generateSessionId } = require('../utils/helpers')

class DownloadService {
  constructor() {
    this.baseUrl = config.externalApi.baseUrl
    this.apiKey = config.externalApi.apiKey
    this.timeout = config.externalApi.timeout
  }

  async download(url, platform, options = {}) {
    try {
      logger.info(`Downloading from ${platform}: ${url}`)

      const endpoint = this.getEndpoint(platform)
      const response = await retry(
        () => this.makeRequest(endpoint, url, options),
        config.queue.maxRetries
      )

      return this.transformResponse(response.data, platform, url)
    } catch (error) {
      logger.error(`Download failed for ${platform}:`, error.message)
      throw this.handleError(error, platform)
    }
  }

  getEndpoint(platform) {
    const endpoints = {
      tiktok: '/download/tiktok',
      youtube: '/download/youtube',
      instagram: '/download/instagram',
      twitter: '/download/twitter',
      facebook: '/download/facebook',
      capcut: '/download/capcut',
      soundcloud: '/download/soundcloud',
      snackvideo: '/download/snackvideo',
      likee: '/download/likee',
      pinterest: '/download/pinterest',
      dailymotion: '/download/dailymotion',
      vimeo: '/download/vimeo'
    }

    return endpoints[platform] || '/download'
  }

  async makeRequest(endpoint, url, options) {
    const params = {
      url: encodeURIComponent(url),
      apikey: this.apiKey
    }

    if (options.quality) {
      params.quality = options.quality
    }

    return await axios.get(`${this.baseUrl}${endpoint}`, {
      params,
      timeout: this.timeout,
      headers: {
        'User-Agent': 'Vultter-Downloader/1.0',
        Accept: 'application/json'
      }
    })
  }

  transformResponse(data, platform, originalUrl) {
    const sid = generateSessionId()

    // Handle different response formats from Botcahx API
    if (!data || !data.result) {
      throw new Error('Invalid response from external API')
    }

    const result = data.result

    // Transform media data
    const medias = this.extractMedias(result, platform)

    return {
      url: originalUrl,
      title: result.title || result.caption || 'Untitled',
      thumbnail: result.thumbnail || result.image || null,
      duration: result.duration || null,
      source: platform,
      medias,
      sid,
      author: result.author || result.username || null,
      description: result.description || null,
      views: result.views || null,
      likes: result.likes || null
    }
  }

  extractMedias(result, platform) {
    const medias = []

    // Handle different media structures
    if (result.video) {
      medias.push(this.createMediaObject(result.video, 'video', 'mp4'))
    }

    if (result.audio) {
      medias.push(this.createMediaObject(result.audio, 'audio', 'mp3'))
    }

    if (result.images && Array.isArray(result.images)) {
      result.images.forEach((img, index) => {
        medias.push(this.createMediaObject(img, 'image', 'jpg', index))
      })
    }

    // Handle quality variants
    if (result.video_hd) {
      medias.push(this.createMediaObject(result.video_hd, 'video', 'mp4', 0, 'hd'))
    }

    if (result.video_sd) {
      medias.push(this.createMediaObject(result.video_sd, 'video', 'mp4', 0, 'sd'))
    }

    // Handle download URLs array
    if (result.download && Array.isArray(result.download)) {
      result.download.forEach((item, index) => {
        if (typeof item === 'string') {
          medias.push(this.createMediaObject(item, 'video', 'mp4', index))
        } else if (item.url) {
          medias.push(this.createMediaObject(item.url, item.type || 'video', item.ext || 'mp4', index, item.quality))
        }
      })
    }

    return medias.length > 0 ? medias : [this.createMediaObject(result.url || result.download_url, 'video', 'mp4')]
  }

  createMediaObject(url, type = 'video', extension = 'mp4', index = 0, quality = 'hd') {
    return {
      url,
      quality,
      extension,
      type,
      size: null,
      formattedSize: 'Unknown',
      videoAvailable: type === 'video',
      audioAvailable: type === 'audio' || type === 'video',
      index
    }
  }

  async getMediaInfo(url, platform) {
    try {
      const data = await this.download(url, platform)
      // Remove download URLs for info-only request
      data.medias = data.medias.map(media => ({
        ...media,
        url: null
      }))
      return data
    } catch (error) {
      throw error
    }
  }

  handleError(error, platform) {
    if (error.response) {
      const status = error.response.status
      const message = error.response.data?.message || error.message

      if (status === 404) {
        return new Error(`Content not found on ${platform}`)
      } else if (status === 403) {
        return new Error(`Access denied for ${platform} content`)
      } else if (status === 429) {
        return new Error('Rate limit exceeded on external API')
      } else {
        return new Error(`Failed to download from ${platform}: ${message}`)
      }
    } else if (error.request) {
      return new Error(`No response from ${platform} service`)
    } else {
      return new Error(error.message)
    }
  }
}

module.exports = new DownloadService()
