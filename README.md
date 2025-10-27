# 🎬 Vultter Downloader

**Premium Social Media Content Downloader**

Developed by **Naufal Dzakwan**

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-Proprietary-red)

## 📋 Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Platform yang Didukung](#-platform-yang-didukung)
- [Instalasi](#-instalasi)
- [Cara Menjalankan](#-cara-menjalankan)
- [Struktur Project](#-struktur-project)
- [Teknologi](#-teknologi)
- [API Documentation](#-api-documentation)

## ✨ Fitur Utama

### Frontend
- 🎨 **UI Elegan** - Design modern dengan glass morphism effects
- 🚀 **Multi-Platform** - Support 12+ platform media sosial
- 📦 **Batch Download** - Download multiple files sekaligus
- 🎯 **Quality Selection** - Pilih kualitas video (HD, SD, Audio only)
- 📊 **History & Bookmarks** - Kelola download history dan favorit
- ⚡ **High Performance** - Vue.js 3 dengan Composition API
- 🌙 **Dark Mode** - Interface optimized untuk dark theme
- 📱 **Responsive** - Mobile-first design

### Backend
- 🔥 **Express.js API** - RESTful API yang powerful
- 💾 **JSON Storage** - Penyimpanan lokal tanpa database
- ⚡ **Redis Caching** - Response caching untuk performa optimal
- 🔄 **Queue System** - Background job processing dengan Bull
- 🛡️ **Security** - Helmet, CORS, Rate limiting
- 📈 **Analytics** - Track download statistics
- 🎯 **Smart Detection** - Auto-detect platform dari URL

## 🌐 Platform yang Didukung

| Platform | Video | Audio | Image | Features |
|----------|-------|-------|-------|----------|
| TikTok | ✅ | ✅ | ❌ | HD, Watermark removal |
| YouTube | ✅ | ✅ | ❌ | Multiple quality |
| Instagram | ✅ | ❌ | ✅ | Reels, Posts, Stories |
| Twitter/X | ✅ | ❌ | ✅ | Video, GIF |
| Facebook | ✅ | ❌ | ❌ | HD, SD |
| CapCut | ✅ | ❌ | ❌ | Template download |
| SoundCloud | ❌ | ✅ | ❌ | Audio extraction |
| Snack Video | ✅ | ❌ | ❌ | Video download |
| Likee | ✅ | ❌ | ❌ | Video download |
| Pinterest | ✅ | ❌ | ✅ | Image & Video |
| Dailymotion | ✅ | ❌ | ❌ | Video download |
| Vimeo | ✅ | ❌ | ❌ | Video download |

## 📦 Instalasi

### Prerequisites
- Node.js 18+ 
- npm atau yarn
- Redis (opsional, untuk caching)

### Clone Repository
```bash
git clone <repository-url>
cd downloader
```

### Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
npm install
```

## 🚀 Cara Menjalankan

### Development Mode

**1. Jalankan Backend:**
```bash
cd backend
npm run dev
```
Backend akan berjalan di `http://localhost:5000`

**2. Jalankan Frontend:**
```bash
npm run dev
```
Frontend akan berjalan di `http://localhost:3000`

### Production Mode

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
npm run build
npm run preview
```

### Menggunakan Docker

```bash
cd backend
docker-compose up -d
```

## 📁 Struktur Project

```
vultter-downloader/
├── backend/                 # Express.js API
│   ├── config/             # Konfigurasi
│   ├── controllers/        # Route handlers
│   ├── services/           # Business logic
│   ├── middleware/         # Custom middleware
│   ├── routes/             # API routes
│   ├── utils/              # Helper functions
│   ├── data/               # JSON storage
│   └── server.js           # Entry point
│
├── src/                    # Vue.js Frontend
│   ├── assets/            # Styles & images
│   ├── components/        # Vue components
│   │   ├── ui/           # UI components
│   │   ├── layout/       # Layout components
│   │   ├── download/     # Download components
│   │   └── common/       # Common components
│   ├── composables/       # Composition functions
│   ├── stores/            # Pinia stores
│   ├── utils/             # Utilities
│   ├── views/             # Page views
│   ├── router/            # Vue Router
│   ├── App.vue            # Root component
│   └── main.js            # Entry point
│
└── public/                # Static assets
    └── platform-icons/    # Platform logos (SVG)
```

## 🛠 Teknologi

### Frontend
- **Vue.js 3** - Progressive JavaScript framework
- **Vue Router 4** - Official router
- **Pinia** - State management
- **Vite** - Build tool & dev server
- **Axios** - HTTP client

### Backend
- **Express.js** - Web framework
- **Node.js 18+** - Runtime
- **Redis** - Caching layer
- **Bull** - Queue system
- **Joi** - Validation
- **Helmet** - Security
- **Winston** - Logging

### External API
- **Botcahx API** - Media extraction service

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Endpoints

#### Download
```http
GET /download?url={url}&quality={quality}&format={format}
POST /download
```

#### Platform-Specific
```http
GET /download/tiktok?url={url}
GET /download/youtube?url={url}
GET /download/instagram?url={url}
```

#### Batch Download
```http
POST /download/batch
{
  "urls": ["url1", "url2"],
  "options": { "quality": "hd" }
}
```

#### Platforms
```http
GET /platforms              # List all platforms
GET /platforms/detect?url=  # Detect platform
GET /platforms/validate?url= # Validate URL
```

#### Analytics
```http
GET /analytics/stats?timeRange=24h
GET /analytics/popular
```

#### Health
```http
GET /health                 # Basic health check
GET /health/detailed        # Detailed info
GET /health/cache           # Cache stats
```

### Response Format

**Success:**
```json
{
  "status": true,
  "code": 200,
  "message": "Success",
  "data": { ... },
  "metadata": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "cache": "HIT",
    "processingTime": "150ms"
  }
}
```

**Error:**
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

## ⚙️ Konfigurasi

### Environment Variables

Copy `.env.example` ke `.env` di folder backend:

```env
# Server
PORT=5000
NODE_ENV=development

# External API
BOTCAHX_API_URL=https://api.botcahx.eu.org
BOTCAHX_API_KEY=vl2011

# Redis (opsional)
REDIS_HOST=localhost
REDIS_PORT=6379

# CORS
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_MAX_REQUESTS_FREE=100
```

## 🔒 Security Features

- ✅ Helmet.js security headers
- ✅ CORS protection
- ✅ Rate limiting (100 req/hour free tier)
- ✅ Input validation & sanitization
- ✅ Request logging
- ✅ Error handling

## 📊 Performance

- ⚡ Response caching (1 hour TTL)
- ⚡ Gzip compression
- ⚡ Parallel batch processing
- ⚡ Connection pooling
- ⚡ Lazy loading components

## 🌍 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 License

Proprietary - All Rights Reserved

## 👨‍💻 Developer

**Naufal Dzakwan**

---

Made with ❤️ using Vue.js & Express.js
