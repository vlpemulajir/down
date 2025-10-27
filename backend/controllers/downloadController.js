const downloadService = require('../services/downloadService')
const platformService = require('../services/platformService')
const queueService = require('../services/queueService')
const analyticsService = require('../services/analyticsService')
const ApiResponse = require('../utils/response')
const logger = require('../utils/logger')

class DownloadController {
  async download(req, res, next) {
    try {
      const { url, quality, format } = req.validatedData
      const startTime = Date.now()

      // Detect platform
      const platformInfo = platformService.detectPlatformFromUrl(url)

      logger.info(`Download request for ${platformInfo.id}: ${url}`)

      // Download content
      const result = await downloadService.download(url, platformInfo.id, {
        quality,
        format
      })

      const processingTime = Date.now() - startTime

      // Track analytics
      await analyticsService.trackDownload(platformInfo.id, url, true, {
        processingTime,
        quality,
        format
      })

      res.json(
        ApiResponse.success(result, 'Download successful', {
          processingTime: `${processingTime}ms`,
          platform: platformInfo.name
        })
      )
    } catch (error) {
      next(error)
    }
  }

  async downloadByPlatform(req, res, next) {
    try {
      const { platform } = req
      const { url, quality, format } = req.validatedData
      const startTime = Date.now()

      logger.info(`Platform-specific download for ${platform}: ${url}`)

      // Validate URL matches platform
      const validation = platformService.validateUrl(url, platform)

      if (!validation.valid) {
        return res.status(400).json(ApiResponse.error(validation.error, 400, 'VALIDATION_ERROR'))
      }

      // Download content
      const result = await downloadService.download(validation.normalizedUrl, platform, {
        quality,
        format
      })

      const processingTime = Date.now() - startTime

      res.json(
        ApiResponse.success(result, 'Download successful', {
          processingTime: `${processingTime}ms`,
          platform
        })
      )
    } catch (error) {
      next(error)
    }
  }

  async batchDownload(req, res, next) {
    try {
      const { urls, options } = req.validatedData

      logger.info(`Batch download request with ${urls.length} URLs`)

      // Add batch job to queue
      const job = await queueService.addBatchJob(urls, options || {})

      res.json(
        ApiResponse.success(
          {
            jobId: job.id,
            total: urls.length,
            status: 'processing'
          },
          'Batch download started',
          {
            estimatedTime: `${urls.length * 5}s`
          }
        )
      )
    } catch (error) {
      next(error)
    }
  }

  async getMediaInfo(req, res, next) {
    try {
      const { url } = req.validatedData
      const startTime = Date.now()

      // Detect platform
      const platformInfo = platformService.detectPlatformFromUrl(url)

      logger.info(`Media info request for ${platformInfo.id}: ${url}`)

      // Get media info
      const result = await downloadService.getMediaInfo(url, platformInfo.id)

      const processingTime = Date.now() - startTime

      res.json(
        ApiResponse.success(result, 'Media info retrieved', {
          processingTime: `${processingTime}ms`,
          platform: platformInfo.name
        })
      )
    } catch (error) {
      next(error)
    }
  }

  async getJobStatus(req, res, next) {
    try {
      const { jobId } = req.params
      const { type } = req.query

      const status = await queueService.getJobStatus(jobId, type || 'download')

      if (!status) {
        return res.status(404).json(ApiResponse.notFound('Job'))
      }

      res.json(ApiResponse.success(status, 'Job status retrieved'))
    } catch (error) {
      next(error)
    }
  }
}

module.exports = new DownloadController()
