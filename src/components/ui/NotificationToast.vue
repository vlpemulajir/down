<template>
  <Transition name="slide">
    <div v-if="visible" :class="toastClasses" @click="close">
      <div class="toast-icon">{{ icon }}</div>
      <div class="toast-content">
        <p class="toast-message">{{ message }}</p>
      </div>
      <button class="toast-close" @click.stop="close">✕</button>
    </div>
  </Transition>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'info',
    validator: v => ['success', 'error', 'warning', 'info'].includes(v)
  },
  visible: Boolean
})

const emit = defineEmits(['close'])

const toastClasses = computed(() => [
  'toast',
  `toast-${props.type}`
])

const icon = computed(() => {
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  }
  return icons[props.type]
})

const close = () => {
  emit('close')
}
</script>

<style scoped>
.toast {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-4);
  background-color: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  min-width: 300px;
  max-width: 500px;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.toast:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-2xl);
}

.toast-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
}

.toast-success .toast-icon {
  background-color: rgba(79, 209, 199, 0.2);
  color: var(--color-success);
}

.toast-error .toast-icon {
  background-color: rgba(252, 129, 129, 0.2);
  color: var(--color-error);
}

.toast-warning .toast-icon {
  background-color: rgba(254, 215, 215, 0.2);
  color: var(--color-warning);
}

.toast-info .toast-icon {
  background-color: rgba(102, 126, 234, 0.2);
  color: var(--color-primary);
}

.toast-content {
  flex: 1;
}

.toast-message {
  margin: 0;
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  line-height: 1.4;
}

.toast-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: transparent;
  border: none;
  color: var(--color-text-tertiary);
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.toast-close:hover {
  background-color: var(--color-surface-elevated);
  color: var(--color-text-primary);
}
</style>
