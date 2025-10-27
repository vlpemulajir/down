<template>
  <div class="download-card card">
    <div class="card-thumbnail">
      <img v-if="download.thumbnail" :src="download.thumbnail" :alt="download.title" />
      <div v-else class="thumbnail-placeholder">
        <span>{{ download.platform.name.charAt(0) }}</span>
      </div>
      <div class="thumbnail-overlay">
        <span class="badge badge-primary">{{ download.format.toUpperCase() }}</span>
      </div>
    </div>
    
    <div class="card-content">
      <div class="card-header-info">
        <PlatformIcon :platform="download.platform" />
        <div class="title-section">
          <h4 class="download-title">{{ download.title || 'Untitled' }}</h4>
          <p class="download-meta">{{ formatFileSize(download.fileSize) }}</p>
        </div>
      </div>
      
      <ProgressIndicator
        v-if="isDownloading"
        :progress="download.progress"
        :status="download.status"
      />
      
      <div class="card-actions">
        <ElegantButton
          v-if="download.status === 'completed'"
          variant="success"
          size="sm"
          @click="handleDownload"
        >
          💾 Save
        </ElegantButton>
        
        <ElegantButton
          v-else-if="download.status === 'downloading'"
          variant="secondary"
          size="sm"
          @click="handleCancel"
        >
          ⏸ Cancel
        </ElegantButton>
        
        <ElegantButton
          v-else-if="download.status === 'error'"
          variant="primary"
          size="sm"
          @click="handleRetry"
        >
          🔄 Retry
        </ElegantButton>
        
        <ElegantButton
          variant="ghost"
          size="sm"
          icon
          @click="handleRemove"
        >
          🗑️
        </ElegantButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import PlatformIcon from '@/components/common/PlatformIcon.vue'
import ElegantButton from '@/components/ui/ElegantButton.vue'
import ProgressIndicator from './ProgressIndicator.vue'
import { formatFileSize } from '@/utils/formatters'
import { useDownloadManager } from '@/composables/useDownloadManager'

const props = defineProps({
  download: {
    type: Object,
    required: true
  }
})

const { cancelDownload, retryDownload, removeDownload } = useDownloadManager()

const isDownloading = computed(() => 
  props.download.status === 'downloading' || props.download.status === 'analyzing'
)

const handleDownload = () => {
  // Trigger file download
  console.log('Download file:', props.download)
}

const handleCancel = () => {
  cancelDownload(props.download.id)
}

const handleRetry = () => {
  retryDownload(props.download.id)
}

const handleRemove = () => {
  removeDownload(props.download.id)
}
</script>

<style scoped>
.download-card {
  display: flex;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
}

.card-thumbnail {
  position: relative;
  width: 160px;
  height: 90px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  flex-shrink: 0;
  background-color: var(--color-surface-elevated);
}

.card-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnail-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-tertiary);
}

.thumbnail-overlay {
  position: absolute;
  top: var(--spacing-2);
  right: var(--spacing-2);
}

.card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.card-header-info {
  display: flex;
  gap: var(--spacing-3);
  align-items: flex-start;
}

.title-section {
  flex: 1;
}

.download-title {
  margin: 0 0 var(--spacing-1) 0;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.download-meta {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
}

.card-actions {
  display: flex;
  gap: var(--spacing-2);
  margin-top: auto;
}

@media (max-width: 768px) {
  .download-card {
    flex-direction: column;
  }
  
  .card-thumbnail {
    width: 100%;
    height: 180px;
  }
}
</style>
