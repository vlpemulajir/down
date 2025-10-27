<template>
  <div class="downloader-view">
    <div class="container">
      <header class="page-header">
        <h1>Downloader</h1>
        <p>Download content from your favorite platforms</p>
      </header>
      
      <UrlInputPanel />
      
      <div class="downloads-section">
        <div class="section-header">
          <h2>Downloads</h2>
          <div class="section-actions">
            <ElegantButton
              v-if="allDownloads.length > 0"
              variant="secondary"
              size="sm"
              @click="clearCompleted"
            >
              Clear Completed
            </ElegantButton>
          </div>
        </div>
        
        <div v-if="allDownloads.length > 0" class="downloads-list">
          <DownloadCard
            v-for="download in allDownloads"
            :key="download.id"
            :download="download"
            class="stagger-item"
          />
        </div>
        
        <EmptyState
          v-else
          icon="⬇️"
          title="No downloads yet"
          description="Start by entering a URL above to download content"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import UrlInputPanel from '@/components/download/UrlInputPanel.vue'
import DownloadCard from '@/components/download/DownloadCard.vue'
import ElegantButton from '@/components/ui/ElegantButton.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { useDownloadStore } from '@/stores/useDownloadStore'

const downloadStore = useDownloadStore()

const allDownloads = computed(() => downloadStore.allDownloads)

const clearCompleted = () => {
  downloadStore.clearCompleted()
}
</script>

<style scoped>
.downloader-view {
  padding: calc(72px + var(--spacing-8)) var(--spacing-6) var(--spacing-8);
  min-height: 100vh;
}

.page-header {
  text-align: center;
  margin-bottom: var(--spacing-8);
}

.page-header h1 {
  font-size: var(--font-size-4xl);
  margin-bottom: var(--spacing-2);
}

.page-header p {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
}

.downloads-section {
  margin-top: var(--spacing-8);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-6);
}

.section-header h2 {
  font-size: var(--font-size-2xl);
  margin: 0;
}

.section-actions {
  display: flex;
  gap: var(--spacing-3);
}

.downloads-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}
</style>
