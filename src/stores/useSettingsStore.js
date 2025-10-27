import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
  const settings = ref({
    theme: 'dark',
    defaultQuality: 'highest',
    defaultFormat: 'mp4',
    autoDownload: false,
    showNotifications: true,
    saveHistory: true,
    maxConcurrentDownloads: 3,
    downloadPath: '',
    language: 'en',
    animations: true,
    soundEffects: false
  })

  const updateSetting = (key, value) => {
    if (key in settings.value) {
      settings.value[key] = value
      saveToLocalStorage()
    }
  }

  const updateSettings = newSettings => {
    settings.value = { ...settings.value, ...newSettings }
    saveToLocalStorage()
  }

  const resetSettings = () => {
    settings.value = {
      theme: 'dark',
      defaultQuality: 'highest',
      defaultFormat: 'mp4',
      autoDownload: false,
      showNotifications: true,
      saveHistory: true,
      maxConcurrentDownloads: 3,
      downloadPath: '',
      language: 'en',
      animations: true,
      soundEffects: false
    }
    saveToLocalStorage()
  }

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem('vultter_settings', JSON.stringify(settings.value))
    } catch (error) {
      console.error('Failed to save settings:', error)
    }
  }

  const loadFromLocalStorage = () => {
    try {
      const saved = localStorage.getItem('vultter_settings')
      if (saved) {
        settings.value = { ...settings.value, ...JSON.parse(saved) }
      }
    } catch (error) {
      console.error('Failed to load settings:', error)
    }
  }

  // Load settings on initialization
  loadFromLocalStorage()

  // Watch for theme changes
  watch(
    () => settings.value.theme,
    theme => {
      document.documentElement.setAttribute('data-theme', theme)
    },
    { immediate: true }
  )

  return {
    settings,
    updateSetting,
    updateSettings,
    resetSettings
  }
})
