const express = require('express')
const router = express.Router()
const platformController = require('../controllers/platformController')

// Get all supported platforms
router.get('/', platformController.getPlatforms)

// Get platform statistics
router.get('/stats', platformController.getPlatformStats)

// Detect platform from URL
router.get('/detect', platformController.detectPlatform)

// Validate URL
router.get('/validate', platformController.validateUrl)

// Get specific platform details
router.get('/:platformId', platformController.getPlatformById)

module.exports = router
