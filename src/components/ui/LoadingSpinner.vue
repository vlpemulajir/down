<template>
  <div :class="spinnerClasses">
    <div class="spinner-circle"></div>
    <p v-if="message" class="spinner-message">{{ message }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: {
    type: String,
    default: 'md',
    validator: v => ['sm', 'md', 'lg'].includes(v)
  },
  message: String,
  fullscreen: Boolean
})

const spinnerClasses = computed(() => [
  'spinner',
  `spinner-${props.size}`,
  { 'spinner-fullscreen': props.fullscreen }
])
</script>

<style scoped>
.spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-4);
}

.spinner-fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--color-overlay);
  z-index: var(--z-modal);
  backdrop-filter: blur(4px);
}

.spinner-circle {
  border: 3px solid var(--color-surface-elevated);
  border-top-color: var(--color-primary);
  border-radius: var(--radius-full);
  animation: spin 1s linear infinite;
}

.spinner-sm .spinner-circle {
  width: 24px;
  height: 24px;
  border-width: 2px;
}

.spinner-md .spinner-circle {
  width: 40px;
  height: 40px;
}

.spinner-lg .spinner-circle {
  width: 60px;
  height: 60px;
  border-width: 4px;
}

.spinner-message {
  color: var(--color-text-primary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
}
</style>
