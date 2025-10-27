const rateLimit = require('express-rate-limit')
const config = require('../config')
const ApiResponse = require('../utils/response')

const createRateLimiter = (maxRequests = config.rateLimit.free) => {
  return rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: maxRequests,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      const retryAfter = Math.ceil(config.rateLimit.windowMs / 1000)
      res.status(429).json(ApiResponse.rateLimitExceeded(retryAfter))
    },
    skip: req => {
      // Skip rate limiting for health checks
      return req.path === '/health' || req.path === '/api/health'
    }
  })
}

const downloadLimiter = createRateLimiter(config.rateLimit.free)

const batchLimiter = createRateLimiter(Math.floor(config.rateLimit.free / 5))

const infoLimiter = createRateLimiter(config.rateLimit.free * 2)

module.exports = {
  downloadLimiter,
  batchLimiter,
  infoLimiter,
  createRateLimiter
}
