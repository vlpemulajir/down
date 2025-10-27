<template>
  <div class="stats-card card hover-lift">
    <div class="stats-icon" :style="{ background: iconBackground }">
      {{ icon }}
    </div>
    <div class="stats-content">
      <p class="stats-label">{{ label }}</p>
      <h3 class="stats-value">{{ value }}</h3>
      <p v-if="change" :class="changeClasses">
        {{ change }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  icon: {
    type: String,
    default: '📊'
  },
  iconBackground: {
    type: String,
    default: 'var(--gradient-primary)'
  },
  change: String,
  changeType: {
    type: String,
    validator: v => ['positive', 'negative', 'neutral'].includes(v)
  }
})

const changeClasses = computed(() => [
  'stats-change',
  {
    'stats-change-positive': props.changeType === 'positive',
    'stats-change-negative': props.changeType === 'negative'
  }
])
</script>

<style scoped>
.stats-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-6);
}

.stats-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  font-size: var(--font-size-2xl);
  flex-shrink: 0;
}

.stats-content {
  flex: 1;
}

.stats-label {
  margin: 0 0 var(--spacing-1) 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stats-value {
  margin: 0 0 var(--spacing-1) 0;
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.stats-change {
  margin: 0;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.stats-change-positive {
  color: var(--color-success);
}

.stats-change-negative {
  color: var(--color-error);
}
</style>
