import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { generateId } from '@/utils/helpers'

export const useBookmarkStore = defineStore('bookmark', () => {
  const bookmarks = ref([])
  const folders = ref([
    { id: 'default', name: 'All Bookmarks', icon: '📚' },
    { id: 'favorites', name: 'Favorites', icon: '⭐' }
  ])

  const allBookmarks = computed(() => bookmarks.value)
  const favoriteBookmarks = computed(() => bookmarks.value.filter(b => b.isFavorite))
  const bookmarksByFolder = computed(() => {
    const grouped = {}
    folders.value.forEach(folder => {
      grouped[folder.id] = bookmarks.value.filter(b => b.folderId === folder.id)
    })
    return grouped
  })

  const addBookmark = (item, folderId = 'default') => {
    const bookmark = {
      id: generateId(),
      ...item,
      folderId,
      isFavorite: false,
      createdAt: Date.now()
    }

    // Check for duplicates
    const exists = bookmarks.value.some(b => b.url === item.url)
    if (!exists) {
      bookmarks.value.unshift(bookmark)
      saveToLocalStorage()
      return bookmark
    }

    return null
  }

  const removeBookmark = bookmarkId => {
    bookmarks.value = bookmarks.value.filter(b => b.id !== bookmarkId)
    saveToLocalStorage()
  }

  const toggleFavorite = bookmarkId => {
    const bookmark = bookmarks.value.find(b => b.id === bookmarkId)
    if (bookmark) {
      bookmark.isFavorite = !bookmark.isFavorite
      saveToLocalStorage()
    }
  }

  const moveToFolder = (bookmarkId, folderId) => {
    const bookmark = bookmarks.value.find(b => b.id === bookmarkId)
    if (bookmark) {
      bookmark.folderId = folderId
      saveToLocalStorage()
    }
  }

  const addFolder = (name, icon = '📁') => {
    const folder = {
      id: generateId(),
      name,
      icon,
      createdAt: Date.now()
    }
    folders.value.push(folder)
    saveToLocalStorage()
    return folder
  }

  const removeFolder = folderId => {
    // Move bookmarks to default folder
    bookmarks.value.forEach(bookmark => {
      if (bookmark.folderId === folderId) {
        bookmark.folderId = 'default'
      }
    })

    folders.value = folders.value.filter(f => f.id !== folderId)
    saveToLocalStorage()
  }

  const isBookmarked = url => {
    return bookmarks.value.some(b => b.url === url)
  }

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem('vultter_bookmarks', JSON.stringify(bookmarks.value))
      localStorage.setItem('vultter_folders', JSON.stringify(folders.value))
    } catch (error) {
      console.error('Failed to save bookmarks:', error)
    }
  }

  const loadFromLocalStorage = () => {
    try {
      const savedBookmarks = localStorage.getItem('vultter_bookmarks')
      const savedFolders = localStorage.getItem('vultter_folders')

      if (savedBookmarks) {
        bookmarks.value = JSON.parse(savedBookmarks)
      }

      if (savedFolders) {
        folders.value = JSON.parse(savedFolders)
      }
    } catch (error) {
      console.error('Failed to load bookmarks:', error)
    }
  }

  // Load bookmarks on initialization
  loadFromLocalStorage()

  return {
    bookmarks,
    folders,
    allBookmarks,
    favoriteBookmarks,
    bookmarksByFolder,
    addBookmark,
    removeBookmark,
    toggleFavorite,
    moveToFolder,
    addFolder,
    removeFolder,
    isBookmarked
  }
})
