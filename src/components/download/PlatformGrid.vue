<template>
  <div class="platform-grid">
    <h3 class="grid-title">Supported Platforms</h3>
    <div class="platforms">
      <div
        v-for="platform in platforms"
        :key="platform.id"
        class="platform-card card hover-lift"
        @click="selectPlatform(platform)"
      >
        <PlatformIcon :platform="platform" />
        <div class="platform-info">
          <h4 class="platform-name">{{ platform.name }}</h4>
          <p class="platform-formats">{{ formatsList(platform.formats) }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import PlatformIcon from '@/components/common/PlatformIcon.vue'
import { usePlatformDetector } from '@/composables/usePlatformDetector'

const { platforms, selectPlatform } = usePlatformDetector()

const formatsList = formats => {
  return formats.join(', ').toUpperCase()
}
</script>

<style scoped>
.platform-grid {
  padding: var(--spacing-6) 0;
}

.grid-title {
  margin-bottom: var(--spacing-6);
  text-align: center;
  font-size: var(--font-size-xl);
}

.platforms {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--spacing-4);
}

.platform-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
  cursor: pointer;
  transition: all var(--transition-normal);
}

.platform-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}

.platform-info {
  flex: 1;
}

.platform-name {
  margin: 0 0 var(--spacing-1) 0;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.platform-formats {
  margin: 0;
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}

@media (max-width: 768px) {
  .platforms {
    grid-template-columns: 1fr;
  }
}
</style>
