const fs = require('fs').promises
const path = require('path')
const logger = require('../utils/logger')

class StorageService {
  constructor() {
    this.dataDir = path.join(__dirname, '../data')
    this.files = {
      analytics: path.join(this.dataDir, 'analytics.json'),
      downloads: path.join(this.dataDir, 'downloads.json'),
      users: path.join(this.dataDir, 'users.json')
    }
    this.init()
  }

  async init() {
    try {
      // Create data directory if it doesn't exist
      await fs.mkdir(this.dataDir, { recursive: true })

      // Initialize JSON files if they don't exist
      for (const [key, filePath] of Object.entries(this.files)) {
        try {
          await fs.access(filePath)
        } catch {
          await fs.writeFile(filePath, JSON.stringify([]), 'utf8')
          logger.info(`Created ${key}.json`)
        }
      }

      logger.info('Storage service initialized')
    } catch (error) {
      logger.error('Failed to initialize storage:', error)
    }
  }

  async read(type) {
    try {
      const filePath = this.files[type]
      if (!filePath) {
        throw new Error(`Unknown storage type: ${type}`)
      }

      const data = await fs.readFile(filePath, 'utf8')
      return JSON.parse(data)
    } catch (error) {
      logger.error(`Failed to read ${type}:`, error)
      return []
    }
  }

  async write(type, data) {
    try {
      const filePath = this.files[type]
      if (!filePath) {
        throw new Error(`Unknown storage type: ${type}`)
      }

      await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8')
      return true
    } catch (error) {
      logger.error(`Failed to write ${type}:`, error)
      return false
    }
  }

  async append(type, item) {
    try {
      const data = await this.read(type)
      data.push({
        ...item,
        id: this.generateId(),
        createdAt: new Date().toISOString()
      })
      await this.write(type, data)
      return data[data.length - 1]
    } catch (error) {
      logger.error(`Failed to append to ${type}:`, error)
      return null
    }
  }

  async update(type, id, updates) {
    try {
      const data = await this.read(type)
      const index = data.findIndex(item => item.id === id)

      if (index === -1) {
        return null
      }

      data[index] = {
        ...data[index],
        ...updates,
        updatedAt: new Date().toISOString()
      }

      await this.write(type, data)
      return data[index]
    } catch (error) {
      logger.error(`Failed to update ${type}:`, error)
      return null
    }
  }

  async delete(type, id) {
    try {
      const data = await this.read(type)
      const filtered = data.filter(item => item.id !== id)

      if (filtered.length === data.length) {
        return false
      }

      await this.write(type, filtered)
      return true
    } catch (error) {
      logger.error(`Failed to delete from ${type}:`, error)
      return false
    }
  }

  async find(type, query) {
    try {
      const data = await this.read(type)
      return data.filter(item => {
        return Object.entries(query).every(([key, value]) => item[key] === value)
      })
    } catch (error) {
      logger.error(`Failed to find in ${type}:`, error)
      return []
    }
  }

  async findOne(type, query) {
    const results = await this.find(type, query)
    return results[0] || null
  }

  async clear(type) {
    try {
      await this.write(type, [])
      return true
    } catch (error) {
      logger.error(`Failed to clear ${type}:`, error)
      return false
    }
  }

  generateId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  async getStats(type) {
    try {
      const data = await this.read(type)
      return {
        total: data.length,
        lastUpdated: data.length > 0 ? data[data.length - 1].createdAt : null
      }
    } catch (error) {
      logger.error(`Failed to get stats for ${type}:`, error)
      return { total: 0, lastUpdated: null }
    }
  }
}

module.exports = new StorageService()
