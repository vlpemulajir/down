const Bull = require('bull')
const config = require('../config')
const logger = require('../utils/logger')
const downloadService = require('./downloadService')

class QueueService {
  constructor() {
    this.downloadQueue = new Bull('download-queue', {
      redis: config.redis
    })

    this.batchQueue = new Bull('batch-queue', {
      redis: config.redis
    })

    this.setupProcessors()
    this.setupEventHandlers()

    logger.info('Queue service initialized')
  }

  setupProcessors() {
    // Download queue processor
    this.downloadQueue.process(config.queue.concurrency, async job => {
      const { url, platform, options } = job.data

      logger.info(`Processing download job ${job.id} for ${platform}`)

      try {
        const result = await downloadService.download(url, platform, options)

        job.progress(100)

        return result
      } catch (error) {
        logger.error(`Download job ${job.id} failed:`, error.message)
        throw error
      }
    })

    // Batch queue processor
    this.batchQueue.process(async job => {
      const { urls, options } = job.data
      const results = []
      const total = urls.length

      logger.info(`Processing batch job ${job.id} with ${total} URLs`)

      for (let i = 0; i < urls.length; i++) {
        const url = urls[i]

        try {
          const platform = require('../utils/validators').detectPlatform(url)

          if (!platform) {
            results.push({
              url,
              success: false,
              error: 'Platform not supported'
            })
            continue
          }

          const result = await downloadService.download(url, platform, options)

          results.push({
            url,
            success: true,
            data: result
          })
        } catch (error) {
          results.push({
            url,
            success: false,
            error: error.message
          })
        }

        job.progress(((i + 1) / total) * 100)
      }

      return {
        total,
        successful: results.filter(r => r.success).length,
        failed: results.filter(r => !r.success).length,
        results
      }
    })
  }

  setupEventHandlers() {
    this.downloadQueue.on('completed', (job, result) => {
      logger.info(`Download job ${job.id} completed`)
    })

    this.downloadQueue.on('failed', (job, error) => {
      logger.error(`Download job ${job.id} failed:`, error.message)
    })

    this.batchQueue.on('completed', (job, result) => {
      logger.info(`Batch job ${job.id} completed: ${result.successful}/${result.total} successful`)
    })

    this.batchQueue.on('failed', (job, error) => {
      logger.error(`Batch job ${job.id} failed:`, error.message)
    })
  }

  async addDownloadJob(url, platform, options = {}) {
    const job = await this.downloadQueue.add(
      {
        url,
        platform,
        options
      },
      {
        attempts: config.queue.maxRetries,
        backoff: {
          type: 'exponential',
          delay: 2000
        },
        removeOnComplete: true,
        removeOnFail: false
      }
    )

    logger.info(`Added download job ${job.id} for ${platform}`)

    return job
  }

  async addBatchJob(urls, options = {}) {
    const job = await this.batchQueue.add(
      {
        urls,
        options
      },
      {
        attempts: 1,
        removeOnComplete: true,
        removeOnFail: false
      }
    )

    logger.info(`Added batch job ${job.id} with ${urls.length} URLs`)

    return job
  }

  async getJobStatus(jobId, queueType = 'download') {
    const queue = queueType === 'batch' ? this.batchQueue : this.downloadQueue
    const job = await queue.getJob(jobId)

    if (!job) {
      return null
    }

    const state = await job.getState()
    const progress = job.progress()

    return {
      id: job.id,
      state,
      progress,
      data: job.data,
      result: job.returnvalue,
      failedReason: job.failedReason,
      attemptsMade: job.attemptsMade,
      processedOn: job.processedOn,
      finishedOn: job.finishedOn
    }
  }

  async getQueueStats() {
    const [downloadCounts, batchCounts] = await Promise.all([
      this.downloadQueue.getJobCounts(),
      this.batchQueue.getJobCounts()
    ])

    return {
      download: downloadCounts,
      batch: batchCounts
    }
  }

  async cleanQueues() {
    await Promise.all([
      this.downloadQueue.clean(24 * 3600 * 1000, 'completed'),
      this.downloadQueue.clean(7 * 24 * 3600 * 1000, 'failed'),
      this.batchQueue.clean(24 * 3600 * 1000, 'completed'),
      this.batchQueue.clean(7 * 24 * 3600 * 1000, 'failed')
    ])

    logger.info('Queues cleaned')
  }
}

module.exports = new QueueService()
