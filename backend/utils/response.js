class ApiResponse {
  static success(data, message = 'Success', metadata = {}) {
    return {
      status: true,
      code: 200,
      message,
      data,
      metadata: {
        timestamp: new Date().toISOString(),
        ...metadata
      }
    }
  }

  static error(message, code = 400, type = 'ERROR', details = {}) {
    return {
      status: false,
      code,
      error: {
        type,
        message,
        details
      }
    }
  }

  static validationError(errors) {
    return {
      status: false,
      code: 422,
      error: {
        type: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: errors
      }
    }
  }

  static notFound(resource = 'Resource') {
    return {
      status: false,
      code: 404,
      error: {
        type: 'NOT_FOUND',
        message: `${resource} not found`,
        details: {}
      }
    }
  }

  static unauthorized(message = 'Unauthorized access') {
    return {
      status: false,
      code: 401,
      error: {
        type: 'UNAUTHORIZED',
        message,
        details: {}
      }
    }
  }

  static forbidden(message = 'Access forbidden') {
    return {
      status: false,
      code: 403,
      error: {
        type: 'FORBIDDEN',
        message,
        details: {}
      }
    }
  }

  static rateLimitExceeded(retryAfter = null) {
    return {
      status: false,
      code: 429,
      error: {
        type: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests. Please try again later.',
        details: {
          retryAfter
        }
      }
    }
  }

  static serverError(message = 'Internal server error') {
    return {
      status: false,
      code: 500,
      error: {
        type: 'SERVER_ERROR',
        message,
        details: {}
      }
    }
  }

  static serviceUnavailable(message = 'Service temporarily unavailable') {
    return {
      status: false,
      code: 503,
      error: {
        type: 'SERVICE_UNAVAILABLE',
        message,
        details: {}
      }
    }
  }
}

module.exports = ApiResponse
