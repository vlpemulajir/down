const NodeCache = require('node-cache')
const config = require('../config')
const logger = require('../utils/logger')
const { generateCacheKey } = require('../utils/helpers')

class CacheService {
  constructor() {
    this.cache = new NodeCache({
      stdTTL: config.cache.ttl,
      checkperiod: 600,
      maxKeys: config.cache.maxSize,
      useClones: false
    })

    this.stats = {
      hits: 0,
      misses: 0,
      sets: 0,
      deletes: 0
    }

    logger.info('Cache service initialized')
  }

  get(platform, url) {
    const key = generateCacheKey(platform, url)
    const value = this.cache.get(key)

    if (value) {
      this.stats.hits++
      logger.debug(`Cache HIT: ${key}`)
      return value
    }

    this.stats.misses++
    logger.debug(`Cache MISS: ${key}`)
    return null
  }

  set(platform, url, data, ttl = null) {
    const key = generateCacheKey(platform, url)
    const success = this.cache.set(key, data, ttl || config.cache.ttl)

    if (success) {
      this.stats.sets++
      logger.debug(`Cache SET: ${key}`)
    }

    return success
  }

  delete(platform, url) {
    const key = generateCacheKey(platform, url)
    const deleted = this.cache.del(key)

    if (deleted) {
      this.stats.deletes++
      logger.debug(`Cache DELETE: ${key}`)
    }

    return deleted > 0
  }

  clear() {
    this.cache.flushAll()
    logger.info('Cache cleared')
  }

  getStats() {
    const cacheStats = this.cache.getStats()
    return {
      ...this.stats,
      keys: cacheStats.keys,
      ksize: cacheStats.ksize,
      vsize: cacheStats.vsize,
      hitRate: this.stats.hits / (this.stats.hits + this.stats.misses) || 0
    }
  }

  has(platform, url) {
    const key = generateCacheKey(platform, url)
    return this.cache.has(key)
  }

  getTTL(platform, url) {
    const key = generateCacheKey(platform, url)
    return this.cache.getTtl(key)
  }

  keys() {
    return this.cache.keys()
  }
}

module.exports = new CacheService()
