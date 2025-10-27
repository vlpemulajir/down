<template>
  <div
    class="platform-icon"
    :style="{ background: platform.accentColor }"
    :title="platform.name"
  >
    <span class="platform-icon-text">{{ platform.name.charAt(0) }}</span>
  </div>
</template>

<script setup>
defineProps({
  platform: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.platform-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lg);
  font-weight: var(--font-weight-bold);
  color: white;
  flex-shrink: 0;
}

.platform-icon-text {
  font-size: var(--font-size-lg);
}
</style>
