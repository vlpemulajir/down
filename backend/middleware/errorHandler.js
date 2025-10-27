const logger = require('../utils/logger')
const ApiResponse = require('../utils/response')

const errorHandler = (err, req, res, next) => {
  logger.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip
  })

  // Validation errors
  if (err.name === 'ValidationError') {
    return res.status(422).json(ApiResponse.validationError(err.details))
  }

  // Mongoose errors
  if (err.name === 'MongoError' || err.name === 'MongooseError') {
    return res.status(500).json(ApiResponse.serverError('Database error'))
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json(ApiResponse.unauthorized('Invalid token'))
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json(ApiResponse.unauthorized('Token expired'))
  }

  // Axios errors
  if (err.isAxiosError) {
    const status = err.response?.status || 500
    const message = err.response?.data?.message || 'External API error'

    return res.status(status).json(ApiResponse.error(message, status, 'EXTERNAL_API_ERROR'))
  }

  // Default error
  const statusCode = err.statusCode || 500
  const message = err.message || 'Internal server error'

  res.status(statusCode).json(ApiResponse.error(message, statusCode, 'SERVER_ERROR'))
}

const notFoundHandler = (req, res) => {
  res.status(404).json(ApiResponse.notFound('Endpoint'))
}

module.exports = {
  errorHandler,
  notFoundHandler
}
