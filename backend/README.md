# Vultter Downloader Backend API

**Premium Social Media Content Downloader API**

Developed by Naufal Dzakwan

## Features

- 🚀 High-performance Express.js API
- 🔄 Redis caching for optimal performance
- 📦 Bull queue for background job processing
- 🛡️ Comprehensive security with Helmet & CORS
- ⚡ Rate limiting protection
- 📊 Real-time analytics and monitoring
- 🎯 Support for 12+ social media platforms
- 🔍 Smart URL detection and validation

## Supported Platforms

- TikTok
- YouTube
- Instagram
- Twitter/X
- Facebook
- CapCut
- SoundCloud
- Snack Video
- Likee
- Pinterest
- Dailymotion
- Vimeo

## Installation

```bash
npm install
```

## Configuration

1. Copy `.env.example` to `.env`
2. Configure your environment variables
3. Set up Redis (optional but recommended)
4. Set up MongoDB (optional for user data)

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

## API Endpoints

### Download Endpoints

#### Universal Download
```
GET/POST /api/v1/download?url={url}&quality={quality}&format={format}
```

#### Platform-Specific Download
```
GET /api/v1/download/tiktok?url={url}
GET /api/v1/download/youtube?url={url}
GET /api/v1/download/instagram?url={url}
```

#### Batch Download
```
POST /api/v1/download/batch
{
  "urls": ["url1", "url2", "url3"],
  "options": {
    "quality": "hd",
    "parallel": true
  }
}
```

#### Media Info
```
GET /api/v1/download/info?url={url}
```

#### Job Status
```
GET /api/v1/download/job/{jobId}
```

### Platform Endpoints

#### Get All Platforms
```
GET /api/v1/platforms
```

#### Detect Platform
```
GET /api/v1/platforms/detect?url={url}
```

#### Validate URL
```
GET /api/v1/platforms/validate?url={url}&platform={platform}
```

### Health Endpoints

#### Basic Health Check
```
GET /api/v1/health
```

#### Detailed Health
```
GET /api/v1/health/detailed
```

#### Cache Statistics
```
GET /api/v1/health/cache
```

## Response Format

### Success Response
```json
{
  "status": true,
  "code": 200,
  "message": "Success message",
  "data": {
    "url": "original_url",
    "title": "video_title",
    "thumbnail": "thumbnail_url",
    "medias": [
      {
        "url": "download_url",
        "quality": "hd",
        "extension": "mp4",
        "size": 4044145,
        "formattedSize": "3.86 MB"
      }
    ]
  },
  "metadata": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "cache": "HIT",
    "processingTime": "150ms"
  }
}
```

### Error Response
```json
{
  "status": false,
  "code": 400,
  "error": {
    "type": "VALIDATION_ERROR",
    "message": "Error description",
    "details": {}
  }
}
```

## Rate Limiting

- **Free Tier**: 100 requests/hour
- **Premium Tier**: 1000 requests/hour

## Caching

- Default TTL: 1 hour
- Automatic cache invalidation on errors
- Redis-based caching for scalability

## Security

- Helmet.js security headers
- CORS protection
- Rate limiting
- Input validation & sanitization
- Request logging

## Performance

- Response compression
- Connection pooling
- Parallel processing for batch jobs
- Efficient caching strategy

## Monitoring

- Winston logging
- Request/response logging
- Error tracking
- Performance metrics
- Cache hit/miss ratios

## Technology Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.x
- **Cache**: Redis / Node-Cache
- **Queue**: Bull
- **Database**: MongoDB (optional)
- **Validation**: Joi
- **Security**: Helmet, CORS
- **Logging**: Winston, Morgan

## License

Proprietary - All Rights Reserved

## Developer

Naufal Dzakwan

## External API

This service integrates with the Botcahx Downloader API for media extraction.
