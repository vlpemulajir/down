const analyticsService = require('../services/analyticsService')
const ApiResponse = require('../utils/response')

class AnalyticsController {
  async getStats(req, res, next) {
    try {
      const { timeRange } = req.query

      const stats = await analyticsService.getStats(timeRange)

      res.json(ApiResponse.success(stats, 'Analytics retrieved'))
    } catch (error) {
      next(error)
    }
  }

  async getPopularPlatforms(req, res, next) {
    try {
      const { limit } = req.query

      const platforms = await analyticsService.getPopularPlatforms(
        limit ? parseInt(limit) : 5
      )

      res.json(ApiResponse.success({ platforms }, 'Popular platforms retrieved'))
    } catch (error) {
      next(error)
    }
  }

  async clearOldRecords(req, res, next) {
    try {
      const { days } = req.query

      const deleted = await analyticsService.clearOldRecords(
        days ? parseInt(days) : 30
      )

      res.json(
        ApiResponse.success(
          { deleted },
          `Cleared ${deleted} old records`
        )
      )
    } catch (error) {
      next(error)
    }
  }
}

module.exports = new AnalyticsController()
