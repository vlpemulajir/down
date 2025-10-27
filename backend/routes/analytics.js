const express = require('express')
const router = express.Router()
const analyticsController = require('../controllers/analyticsController')

// Get analytics stats
router.get('/stats', analyticsController.getStats)

// Get popular platforms
router.get('/popular', analyticsController.getPopularPlatforms)

// Clear old records
router.delete('/clear', analyticsController.clearOldRecords)

module.exports = router
