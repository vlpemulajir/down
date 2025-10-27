<template>
  <div class="progress-indicator">
    <div class="progress-info">
      <span class="progress-label">{{ statusLabel }}</span>
      <span class="progress-value">{{ progress }}%</span>
    </div>
    <div class="progress">
      <div class="progress-bar" :style="{ width: `${progress}%` }"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  progress: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    default: 'idle'
  }
})

const statusLabel = computed(() => {
  const labels = {
    idle: 'Ready',
    analyzing: 'Analyzing...',
    downloading: 'Downloading...',
    completed: 'Completed',
    error: 'Error',
    cancelled: 'Cancelled'
  }
  return labels[props.status] || props.status
})
</script>

<style scoped>
.progress-indicator {
  width: 100%;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-2);
}

.progress-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  font-weight: var(--font-weight-medium);
}

.progress-value {
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}
</style>
