const express = require('express')
const router = express.Router()

const downloadRoutes = require('./download')
const platformRoutes = require('./platform')
const healthRoutes = require('./health')
const analyticsRoutes = require('./analytics')

// Mount routes
router.use('/download', downloadRoutes)
router.use('/platforms', platformRoutes)
router.use('/health', healthRoutes)
router.use('/analytics', analyticsRoutes)

// API root
router.get('/', (req, res) => {
  res.json({
    name: 'Vultter Downloader API',
    version: '1.0.0',
    description: 'Premium Social Media Content Downloader API',
    developer: 'Naufal Dzakwan',
    endpoints: {
      download: '/api/v1/download',
      platforms: '/api/v1/platforms',
      health: '/api/v1/health'
    },
    documentation: '/api/v1/docs'
  })
})

module.exports = router
