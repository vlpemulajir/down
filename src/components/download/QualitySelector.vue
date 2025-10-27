<template>
  <div class="quality-selector">
    <label class="selector-label">Quality</label>
    <div class="quality-options">
      <button
        v-for="option in qualityOptions"
        :key="option.value"
        :class="['quality-option', { active: modelValue === option.value }]"
        @click="selectQuality(option.value)"
      >
        <span class="option-label">{{ option.label }}</span>
        <span class="option-description">{{ option.description }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { QUALITY_OPTIONS } from '@/utils/constants'

defineProps({
  modelValue: {
    type: String,
    default: 'highest'
  }
})

const emit = defineEmits(['update:modelValue'])

const qualityOptions = QUALITY_OPTIONS

const selectQuality = value => {
  emit('update:modelValue', value)
}
</script>

<style scoped>
.quality-selector {
  width: 100%;
}

.selector-label {
  display: block;
  margin-bottom: var(--spacing-3);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
}

.quality-options {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.quality-option {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: var(--spacing-3) var(--spacing-4);
  background-color: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-align: left;
}

.quality-option:hover {
  background-color: var(--color-surface-elevated);
  border-color: var(--color-primary);
}

.quality-option.active {
  background: var(--gradient-primary);
  border-color: var(--color-primary);
}

.quality-option.active .option-label,
.quality-option.active .option-description {
  color: white;
}

.option-label {
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-1);
}

.option-description {
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
}
</style>
