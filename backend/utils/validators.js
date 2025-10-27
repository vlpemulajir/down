const Joi = require('joi')
const platforms = require('../config/platforms')

const isValidUrl = url => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

const detectPlatform = url => {
  if (!isValidUrl(url)) return null

  for (const [platformId, platform] of Object.entries(platforms)) {
    for (const pattern of platform.urlPatterns) {
      if (pattern.test(url)) {
        return platformId
      }
    }
  }

  return null
}

const normalizeUrl = url => {
  try {
    const urlObj = new URL(url)
    // Remove tracking parameters
    const cleanParams = new URLSearchParams()
    for (const [key, value] of urlObj.searchParams) {
      if (!key.startsWith('utm_') && !key.startsWith('fb_')) {
        cleanParams.append(key, value)
      }
    }
    urlObj.search = cleanParams.toString()
    return urlObj.toString()
  } catch {
    return url
  }
}

const downloadSchema = Joi.object({
  url: Joi.string().uri().required().messages({
    'string.uri': 'Invalid URL format',
    'any.required': 'URL is required'
  }),
  quality: Joi.string().valid('hd', 'sd', 'best', 'highest', 'medium', 'low').optional(),
  format: Joi.string()
    .valid('mp4', 'mp3', 'webm', 'jpg', 'png', 'gif')
    .optional()
    .messages({
      'any.only': 'Invalid format. Supported: mp4, mp3, webm, jpg, png, gif'
    })
})

const batchDownloadSchema = Joi.object({
  urls: Joi.array()
    .items(Joi.string().uri())
    .min(1)
    .max(10)
    .required()
    .messages({
      'array.min': 'At least one URL is required',
      'array.max': 'Maximum 10 URLs allowed per batch'
    }),
  options: Joi.object({
    quality: Joi.string().valid('hd', 'sd', 'best').optional(),
    parallel: Joi.boolean().optional(),
    notify: Joi.boolean().optional()
  }).optional()
})

const validateDownloadRequest = data => {
  return downloadSchema.validate(data, { abortEarly: false })
}

const validateBatchRequest = data => {
  return batchDownloadSchema.validate(data, { abortEarly: false })
}

module.exports = {
  isValidUrl,
  detectPlatform,
  normalizeUrl,
  validateDownloadRequest,
  validateBatchRequest
}
