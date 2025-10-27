<template>
  <div class="error-display">
    <div class="error-icon">⚠️</div>
    <h3 class="error-title">{{ title }}</h3>
    <p class="error-message">{{ message }}</p>
    <ElegantButton v-if="retry" variant="primary" @click="$emit('retry')">
      Try Again
    </ElegantButton>
  </div>
</template>

<script setup>
import ElegantButton from '@/components/ui/ElegantButton.vue'

defineProps({
  title: {
    type: String,
    default: 'Something went wrong'
  },
  message: {
    type: String,
    default: 'An error occurred. Please try again.'
  },
  retry: Boolean
})

defineEmits(['retry'])
</script>

<style scoped>
.error-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-16) var(--spacing-8);
  text-align: center;
}

.error-icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-4);
}

.error-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-error);
  margin-bottom: var(--spacing-2);
}

.error-message {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-6);
}
</style>
