<template>
  <div id="app">
    <AppNavigation />
    
    <main class="app-main">
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    
    <AppFooter />
    
    <div class="notifications-container">
      <NotificationToast
        v-for="notification in notifications"
        :key="notification.id"
        :message="notification.message"
        :type="notification.type"
        :visible="notification.visible"
        @close="hideNotification(notification.id)"
      />
    </div>
    
    <LoadingSpinner
      v-if="loading"
      :message="loadingMessage"
      fullscreen
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterView } from 'vue-router'
import AppNavigation from '@/components/layout/AppNavigation.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import NotificationToast from '@/components/ui/NotificationToast.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import { useUiStore } from '@/stores/useUiStore'

const uiStore = useUiStore()

const notifications = computed(() => uiStore.notifications)
const loading = computed(() => uiStore.loading)
const loadingMessage = computed(() => uiStore.loadingMessage)

const hideNotification = id => {
  uiStore.hideNotification(id)
}
</script>

<style>
@import '@/assets/styles/main.css';
@import '@/assets/styles/components.css';
@import '@/assets/styles/animations.css';
@import '@/assets/styles/responsive.css';

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.notifications-container {
  position: fixed;
  top: 80px;
  right: var(--spacing-6);
  z-index: var(--z-tooltip);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  pointer-events: none;
}

.notifications-container > * {
  pointer-events: all;
}

@media (max-width: 768px) {
  .notifications-container {
    left: var(--spacing-4);
    right: var(--spacing-4);
  }
}
</style>
