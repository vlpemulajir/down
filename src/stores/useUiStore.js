import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const sidebarOpen = ref(true)
  const notifications = ref([])
  const modals = ref({})
  const loading = ref(false)
  const loadingMessage = ref('')

  const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value
  }

  const showNotification = (message, type = 'info', duration = 3000) => {
    const id = Date.now()
    const notification = {
      id,
      message,
      type,
      visible: true
    }

    notifications.value.push(notification)

    if (duration > 0) {
      setTimeout(() => {
        hideNotification(id)
      }, duration)
    }

    return id
  }

  const hideNotification = id => {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index !== -1) {
      notifications.value.splice(index, 1)
    }
  }

  const showModal = (modalId, data = {}) => {
    modals.value[modalId] = { visible: true, data }
  }

  const hideModal = modalId => {
    if (modals.value[modalId]) {
      modals.value[modalId].visible = false
    }
  }

  const setLoading = (isLoading, message = '') => {
    loading.value = isLoading
    loadingMessage.value = message
  }

  const showSuccess = message => {
    showNotification(message, 'success')
  }

  const showError = message => {
    showNotification(message, 'error', 5000)
  }

  const showWarning = message => {
    showNotification(message, 'warning', 4000)
  }

  const showInfo = message => {
    showNotification(message, 'info')
  }

  return {
    sidebarOpen,
    notifications,
    modals,
    loading,
    loadingMessage,
    toggleSidebar,
    showNotification,
    hideNotification,
    showModal,
    hideModal,
    setLoading,
    showSuccess,
    showError,
    showWarning,
    showInfo
  }
})
