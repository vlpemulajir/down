const morgan = require('morgan')
const logger = require('../utils/logger')
const { parseUserAgent } = require('../utils/helpers')

// Custom token for user agent parsing
morgan.token('user-agent-info', req => {
  const ua = parseUserAgent(req.headers['user-agent'] || '')
  return JSON.stringify({
    mobile: ua.isMobile,
    bot: ua.isBot
  })
})

// Custom token for response time in ms
morgan.token('response-time-ms', (req, res) => {
  if (!req._startAt || !res._startAt) {
    return
  }

  const ms =
    (res._startAt[0] - req._startAt[0]) * 1e3 + (res._startAt[1] - req._startAt[1]) * 1e-6

  return ms.toFixed(3)
})

// Development format
const devFormat = ':method :url :status :response-time-ms ms - :res[content-length]'

// Production format
const prodFormat = JSON.stringify({
  method: ':method',
  url: ':url',
  status: ':status',
  responseTime: ':response-time-ms',
  contentLength: ':res[content-length]',
  userAgent: ':user-agent-info',
  ip: ':remote-addr',
  referrer: ':referrer'
})

// Stream to winston
const stream = {
  write: message => {
    logger.info(message.trim())
  }
}

const requestLogger =
  process.env.NODE_ENV === 'production'
    ? morgan(prodFormat, { stream })
    : morgan(devFormat, { stream })

module.exports = requestLogger
