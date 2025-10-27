const { validateDownloadRequest, validateBatchRequest } = require('../utils/validators')
const ApiResponse = require('../utils/response')

const validateDownload = (req, res, next) => {
  const data = {
    url: req.query.url || req.body.url,
    quality: req.query.quality || req.body.quality,
    format: req.query.format || req.body.format
  }

  const { error, value } = validateDownloadRequest(data)

  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }))

    return res.status(422).json(ApiResponse.validationError(errors))
  }

  req.validatedData = value
  next()
}

const validateBatch = (req, res, next) => {
  const { error, value } = validateBatchRequest(req.body)

  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }))

    return res.status(422).json(ApiResponse.validationError(errors))
  }

  req.validatedData = value
  next()
}

const validatePlatform = (req, res, next) => {
  const platform = req.params.platform

  const supportedPlatforms = require('../config').platforms

  if (!supportedPlatforms.includes(platform)) {
    return res.status(400).json(
      ApiResponse.error(`Platform '${platform}' is not supported`, 400, 'INVALID_PLATFORM')
    )
  }

  req.platform = platform
  next()
}

module.exports = {
  validateDownload,
  validateBatch,
  validatePlatform
}
