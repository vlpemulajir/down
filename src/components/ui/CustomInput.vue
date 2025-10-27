<template>
  <div class="input-wrapper">
    <label v-if="label" :for="inputId" class="input-label">
      {{ label }}
      <span v-if="required" class="text-error">*</span>
    </label>
    
    <div class="input-container">
      <span v-if="$slots.prefix" class="input-prefix">
        <slot name="prefix" />
      </span>
      
      <component
        :is="multiline ? 'textarea' : 'input'"
        :id="inputId"
        ref="inputRef"
        :class="inputClasses"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :maxlength="maxlength"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
      />
      
      <span v-if="$slots.suffix" class="input-suffix">
        <slot name="suffix" />
      </span>
    </div>
    
    <div v-if="error || hint" class="input-message">
      <span v-if="error" class="text-error">{{ error }}</span>
      <span v-else-if="hint" class="text-secondary">{{ hint }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  modelValue: [String, Number],
  label: String,
  type: {
    type: String,
    default: 'text'
  },
  placeholder: String,
  error: String,
  hint: String,
  disabled: Boolean,
  readonly: Boolean,
  required: Boolean,
  multiline: Boolean,
  size: {
    type: String,
    default: 'md',
    validator: v => ['sm', 'md', 'lg'].includes(v)
  },
  maxlength: Number
})

const emit = defineEmits(['update:modelValue', 'focus', 'blur'])

const inputRef = ref(null)
const inputId = computed(() => `input-${Math.random().toString(36).substr(2, 9)}`)
const isFocused = ref(false)

const inputClasses = computed(() => [
  'input',
  { 'textarea': props.multiline },
  { [`input-${props.size}`]: props.size !== 'md' },
  { 'input-error': props.error }
])

const handleInput = event => {
  emit('update:modelValue', event.target.value)
}

const handleFocus = event => {
  isFocused.value = true
  emit('focus', event)
}

const handleBlur = event => {
  isFocused.value = false
  emit('blur', event)
}

defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur()
})
</script>

<style scoped>
.input-wrapper {
  width: 100%;
}

.input-label {
  display: block;
  margin-bottom: var(--spacing-2);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
}

.input-container {
  position: relative;
  display: flex;
  align-items: center;
}

.input-prefix,
.input-suffix {
  position: absolute;
  display: flex;
  align-items: center;
  color: var(--color-text-tertiary);
  pointer-events: none;
}

.input-prefix {
  left: var(--spacing-4);
}

.input-suffix {
  right: var(--spacing-4);
}

.input-container:has(.input-prefix) .input {
  padding-left: var(--spacing-10);
}

.input-container:has(.input-suffix) .input {
  padding-right: var(--spacing-10);
}

.input-message {
  margin-top: var(--spacing-2);
  font-size: var(--font-size-sm);
}

.input-error {
  border-color: var(--color-error) !important;
}
</style>
