const express = require('express')
const router = express.Router()
const downloadController = require('../controllers/downloadController')
const { validateDownload, validateBatch, validatePlatform } = require('../middleware/validator')
const { downloadLimiter, batchLimiter, infoLimiter } = require('../middleware/rateLimiter')
const cacheMiddleware = require('../middleware/cache')

// Universal download endpoint
router.get('/', downloadLimiter, validateDownload, cacheMiddleware, downloadController.download)
router.post('/', downloadLimiter, validateDownload, downloadController.download)

// Media info endpoint
router.get('/info', infoLimiter, validateDownload, cacheMiddleware, downloadController.getMediaInfo)

// Batch download endpoint
router.post('/batch', batchLimiter, validateBatch, downloadController.batchDownload)

// Job status endpoint
router.get('/job/:jobId', downloadController.getJobStatus)

// Platform-specific endpoints
router.get(
  '/:platform',
  downloadLimiter,
  validatePlatform,
  validateDownload,
  cacheMiddleware,
  downloadController.downloadByPlatform
)

module.exports = router
