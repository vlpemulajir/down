const express = require('express')
const router = express.Router()
const healthController = require('../controllers/healthController')

// Basic health check
router.get('/', healthController.getHealth)

// Detailed health information
router.get('/detailed', healthController.getDetailedHealth)

// Cache statistics
router.get('/cache', healthController.getCacheStats)

// Clear cache (admin only in production)
router.post('/cache/clear', healthController.clearCache)

module.exports = router
