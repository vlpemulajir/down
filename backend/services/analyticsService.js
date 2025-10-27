const storageService = require('./storageService')
const logger = require('../utils/logger')

class AnalyticsService {
  async trackDownload(platform, url, success = true, metadata = {}) {
    try {
      const record = {
        platform,
        url,
        success,
        timestamp: new Date().toISOString(),
        ...metadata
      }

      await storageService.append('analytics', record)
      logger.debug(`Tracked download: ${platform} - ${success ? 'success' : 'failed'}`)
    } catch (error) {
      logger.error('Failed to track download:', error)
    }
  }

  async getStats(timeRange = '24h') {
    try {
      const analytics = await storageService.read('analytics')
      const now = Date.now()
      const ranges = {
        '1h': 3600000,
        '24h': 86400000,
        '7d': 604800000,
        '30d': 2592000000
      }

      const rangeMs = ranges[timeRange] || ranges['24h']
      const filtered = analytics.filter(record => {
        const recordTime = new Date(record.timestamp).getTime()
        return now - recordTime <= rangeMs
      })

      const stats = {
        total: filtered.length,
        successful: filtered.filter(r => r.success).length,
        failed: filtered.filter(r => !r.success).length,
        byPlatform: {},
        timeRange
      }

      // Group by platform
      filtered.forEach(record => {
        if (!stats.byPlatform[record.platform]) {
          stats.byPlatform[record.platform] = {
            total: 0,
            successful: 0,
            failed: 0
          }
        }
        stats.byPlatform[record.platform].total++
        if (record.success) {
          stats.byPlatform[record.platform].successful++
        } else {
          stats.byPlatform[record.platform].failed++
        }
      })

      return stats
    } catch (error) {
      logger.error('Failed to get analytics stats:', error)
      return null
    }
  }

  async getPopularPlatforms(limit = 5) {
    try {
      const analytics = await storageService.read('analytics')
      const platformCounts = {}

      analytics.forEach(record => {
        platformCounts[record.platform] = (platformCounts[record.platform] || 0) + 1
      })

      return Object.entries(platformCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([platform, count]) => ({ platform, count }))
    } catch (error) {
      logger.error('Failed to get popular platforms:', error)
      return []
    }
  }

  async clearOldRecords(daysToKeep = 30) {
    try {
      const analytics = await storageService.read('analytics')
      const cutoffTime = Date.now() - daysToKeep * 24 * 60 * 60 * 1000

      const filtered = analytics.filter(record => {
        const recordTime = new Date(record.timestamp).getTime()
        return recordTime >= cutoffTime
      })

      await storageService.write('analytics', filtered)
      logger.info(`Cleared ${analytics.length - filtered.length} old analytics records`)

      return analytics.length - filtered.length
    } catch (error) {
      logger.error('Failed to clear old records:', error)
      return 0
    }
  }
}

module.exports = new AnalyticsService()
