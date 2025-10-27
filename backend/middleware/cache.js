const cacheService = require('../services/cacheService')
const logger = require('../utils/logger')

const cacheMiddleware = (req, res, next) => {
  // Skip caching for non-GET requests
  if (req.method !== 'GET') {
    return next()
  }

  const url = req.validatedData?.url || req.query.url
  const platform = req.platform || req.params.platform

  if (!url || !platform) {
    return next()
  }

  try {
    const cachedData = cacheService.get(platform, url)

    if (cachedData) {
      logger.debug(`Cache hit for ${platform}: ${url}`)

      return res.json({
        ...cachedData,
        metadata: {
          ...cachedData.metadata,
          cache: 'HIT'
        }
      })
    }

    // Store original json method
    const originalJson = res.json.bind(res)

    // Override json method to cache response
    res.json = function (data) {
      if (data.status === true && data.data) {
        cacheService.set(platform, url, data)
        logger.debug(`Cached response for ${platform}: ${url}`)
      }

      // Add cache metadata
      if (data.metadata) {
        data.metadata.cache = 'MISS'
      }

      return originalJson(data)
    }

    next()
  } catch (error) {
    logger.error('Cache middleware error:', error)
    next()
  }
}

module.exports = cacheMiddleware
