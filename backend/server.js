const express = require('express')
const helmet = require('helmet')
const cors = require('cors')
const compression = require('compression')
const config = require('./config')
const logger = require('./utils/logger')
const requestLogger = require('./middleware/requestLogger')
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler')
const routes = require('./routes')

// Create Express app
const app = express()

// Trust proxy
app.set('trust proxy', 1)

// Security middleware
app.use(helmet())

// CORS configuration
app.use(
  cors({
    origin: config.security.corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
)

// Body parsing middleware
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Compression middleware
app.use(
  compression({
    threshold: config.performance.compressionThreshold,
    level: 6
  })
)

// Request logging
app.use(requestLogger)

// API routes
app.use(`/api/${config.apiVersion}`, routes)

// Health check (outside API versioning)
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  })
})

// 404 handler
app.use(notFoundHandler)

// Error handler
app.use(errorHandler)

// Start server
const PORT = config.port

const server = app.listen(PORT, () => {
  logger.info(`🚀 Vultter Downloader API started`)
  logger.info(`📡 Server running on port ${PORT}`)
  logger.info(`🌍 Environment: ${config.env}`)
  logger.info(`📝 API Version: ${config.apiVersion}`)
  logger.info(`🔗 API URL: http://localhost:${PORT}/api/${config.apiVersion}`)
})

// Graceful shutdown
const gracefulShutdown = signal => {
  logger.info(`${signal} received. Starting graceful shutdown...`)

  server.close(() => {
    logger.info('HTTP server closed')

    // Close other connections (database, redis, etc.)
    process.exit(0)
  })

  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.error('Forced shutdown after timeout')
    process.exit(1)
  }, 10000)
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))
process.on('SIGINT', () => gracefulShutdown('SIGINT'))

// Unhandled rejection handler
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason)
})

// Uncaught exception handler
process.on('uncaughtException', error => {
  logger.error('Uncaught Exception:', error)
  process.exit(1)
})

module.exports = app
