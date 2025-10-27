import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useHistoryStore = defineStore('history', () => {
  const history = ref([])
  const maxHistoryItems = 100

  const allHistory = computed(() => history.value)
  const recentHistory = computed(() => history.value.slice(0, 10))
  const historyByPlatform = computed(() => {
    const grouped = {}
    history.value.forEach(item => {
      const platformId = item.platform.id
      if (!grouped[platformId]) {
        grouped[platformId] = []
      }
      grouped[platformId].push(item)
    })
    return grouped
  })

  const addToHistory = item => {
    const historyItem = {
      ...item,
      addedAt: Date.now()
    }

    // Remove duplicates
    history.value = history.value.filter(h => h.url !== item.url)

    // Add to beginning
    history.value.unshift(historyItem)

    // Limit history size
    if (history.value.length > maxHistoryItems) {
      history.value = history.value.slice(0, maxHistoryItems)
    }

    saveToLocalStorage()
  }

  const removeFromHistory = itemId => {
    history.value = history.value.filter(h => h.id !== itemId)
    saveToLocalStorage()
  }

  const clearHistory = () => {
    history.value = []
    saveToLocalStorage()
  }

  const searchHistory = query => {
    const lowerQuery = query.toLowerCase()
    return history.value.filter(
      item =>
        item.title?.toLowerCase().includes(lowerQuery) ||
        item.url.toLowerCase().includes(lowerQuery) ||
        item.platform.name.toLowerCase().includes(lowerQuery)
    )
  }

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem('vultter_history', JSON.stringify(history.value))
    } catch (error) {
      console.error('Failed to save history:', error)
    }
  }

  const loadFromLocalStorage = () => {
    try {
      const saved = localStorage.getItem('vultter_history')
      if (saved) {
        history.value = JSON.parse(saved)
      }
    } catch (error) {
      console.error('Failed to load history:', error)
    }
  }

  // Load history on initialization
  loadFromLocalStorage()

  return {
    history,
    allHistory,
    recentHistory,
    historyByPlatform,
    addToHistory,
    removeFromHistory,
    clearHistory,
    searchHistory
  }
})
