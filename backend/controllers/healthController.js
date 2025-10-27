const cacheService = require('../services/cacheService')
const queueService = require('../services/queueService')
const ApiResponse = require('../utils/response')
const config = require('../config')

class HealthController {
  async getHealth(req, res) {
    const health = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: config.env,
      version: require('../package.json').version
    }

    res.json(ApiResponse.success(health, 'Service is healthy'))
  }

  async getDetailedHealth(req, res, next) {
    try {
      const [cacheStats, queueStats] = await Promise.all([
        cacheService.getStats(),
        queueService.getQueueStats()
      ])

      const health = {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: config.env,
        version: require('../package.json').version,
        memory: {
          used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
          total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
          unit: 'MB'
        },
        cache: {
          hits: cacheStats.hits,
          misses: cacheStats.misses,
          hitRate: (cacheStats.hitRate * 100).toFixed(2) + '%',
          keys: cacheStats.keys
        },
        queues: queueStats
      }

      res.json(ApiResponse.success(health, 'Detailed health information'))
    } catch (error) {
      next(error)
    }
  }

  async getCacheStats(req, res, next) {
    try {
      const stats = cacheService.getStats()

      res.json(ApiResponse.success(stats, 'Cache statistics retrieved'))
    } catch (error) {
      next(error)
    }
  }

  async clearCache(req, res, next) {
    try {
      cacheService.clear()

      res.json(ApiResponse.success({}, 'Cache cleared successfully'))
    } catch (error) {
      next(error)
    }
  }
}

module.exports = new HealthController()
