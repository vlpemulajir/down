require('dotenv').config()

module.exports = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 5000,
  apiVersion: process.env.API_VERSION || 'v1',

  // External API
  externalApi: {
    baseUrl: process.env.BOTCAHX_API_URL || 'https://api.botcahx.eu.org',
    apiKey: process.env.BOTCAHX_API_KEY || 'vl2011',
    timeout: parseInt(process.env.REQUEST_TIMEOUT, 10) || 30000
  },

  // Redis
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT, 10) || 6379,
    password: process.env.REDIS_PASSWORD || undefined,
    db: parseInt(process.env.REDIS_DB, 10) || 0
  },

  // Storage (JSON files)
  storage: {
    dataDir: './data',
    autoBackup: true,
    backupInterval: 86400000 // 24 hours
  },

  // Cache
  cache: {
    ttl: parseInt(process.env.CACHE_TTL, 10) || 3600,
    maxSize: parseInt(process.env.CACHE_MAX_SIZE, 10) || 1000
  },

  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 3600000,
    free: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS_FREE, 10) || 100,
    premium: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS_PREMIUM, 10) || 1000
  },

  // Security
  security: {
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000'
  },

  // Queue
  queue: {
    concurrency: parseInt(process.env.QUEUE_CONCURRENCY, 10) || 5,
    maxRetries: parseInt(process.env.QUEUE_MAX_RETRIES, 10) || 3
  },

  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    filePath: process.env.LOG_FILE_PATH || './logs'
  },

  // Performance
  performance: {
    maxBatchSize: parseInt(process.env.MAX_BATCH_SIZE, 10) || 10,
    compressionThreshold: parseInt(process.env.COMPRESSION_THRESHOLD, 10) || 1024
  },

  // Supported Platforms
  platforms: [
    'tiktok',
    'youtube',
    'instagram',
    'twitter',
    'facebook',
    'capcut',
    'snackvideo',
    'likee',
    'pinterest',
    'dailymotion',
    'vimeo',
    'soundcloud'
  ]
}
