const platformService = require('../services/platformService')
const ApiResponse = require('../utils/response')

class PlatformController {
  async getPlatforms(req, res, next) {
    try {
      const platforms = platformService.getSupportedPlatforms()

      res.json(
        ApiResponse.success(
          {
            total: platforms.length,
            platforms
          },
          'Platforms retrieved successfully'
        )
      )
    } catch (error) {
      next(error)
    }
  }

  async getPlatformById(req, res, next) {
    try {
      const { platformId } = req.params

      const platform = platformService.getPlatformById(platformId)

      if (!platform) {
        return res.status(404).json(ApiResponse.notFound('Platform'))
      }

      res.json(
        ApiResponse.success(
          {
            id: platformId,
            ...platform
          },
          'Platform details retrieved'
        )
      )
    } catch (error) {
      next(error)
    }
  }

  async detectPlatform(req, res, next) {
    try {
      const { url } = req.query

      if (!url) {
        return res.status(400).json(ApiResponse.error('URL parameter is required', 400))
      }

      const platform = platformService.detectPlatformFromUrl(url)

      res.json(ApiResponse.success(platform, 'Platform detected'))
    } catch (error) {
      if (error.message.includes('not supported')) {
        return res.status(400).json(ApiResponse.error(error.message, 400, 'PLATFORM_NOT_SUPPORTED'))
      }
      next(error)
    }
  }

  async validateUrl(req, res, next) {
    try {
      const { url, platform } = req.query

      if (!url) {
        return res.status(400).json(ApiResponse.error('URL parameter is required', 400))
      }

      const validation = platformService.validateUrl(url, platform)

      res.json(ApiResponse.success(validation, 'URL validated'))
    } catch (error) {
      next(error)
    }
  }

  async getPlatformStats(req, res, next) {
    try {
      const stats = platformService.getPlatformStats()

      res.json(ApiResponse.success(stats, 'Platform statistics retrieved'))
    } catch (error) {
      next(error)
    }
  }
}

module.exports = new PlatformController()
