<template>
  <div class="dashboard-view">
    <div class="container">
      <header class="dashboard-header">
        <h1 class="gradient-text">Welcome to Vultter</h1>
        <p>Your premium social media content downloader</p>
      </header>
      
      <div class="stats-grid">
        <StatsCard
          label="Total Downloads"
          :value="totalDownloaded"
          icon="⬇️"
          icon-background="var(--gradient-primary)"
        />
        <StatsCard
          label="Active Downloads"
          :value="downloadingCount"
          icon="⏳"
          icon-background="var(--gradient-accent)"
        />
        <StatsCard
          label="Bookmarks"
          :value="bookmarksCount"
          icon="⭐"
          icon-background="var(--gradient-success)"
        />
        <StatsCard
          label="History Items"
          :value="historyCount"
          icon="📜"
          icon-background="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
        />
      </div>
      
      <div class="dashboard-content">
        <div class="main-section">
          <UrlInputPanel />
          
          <div v-if="activeDownloads.length > 0" class="active-downloads">
            <h3>Active Downloads</h3>
            <div class="downloads-list">
              <DownloadCard
                v-for="download in activeDownloads"
                :key="download.id"
                :download="download"
              />
            </div>
          </div>
        </div>
        
        <div class="sidebar-section">
          <PlatformGrid />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import StatsCard from '@/components/ui/StatsCard.vue'
import UrlInputPanel from '@/components/download/UrlInputPanel.vue'
import DownloadCard from '@/components/download/DownloadCard.vue'
import PlatformGrid from '@/components/download/PlatformGrid.vue'
import { useDownloadStore } from '@/stores/useDownloadStore'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useBookmarkStore } from '@/stores/useBookmarkStore'

const downloadStore = useDownloadStore()
const historyStore = useHistoryStore()
const bookmarkStore = useBookmarkStore()

const totalDownloaded = computed(() => downloadStore.totalDownloaded)
const downloadingCount = computed(() => downloadStore.downloadingCount)
const activeDownloads = computed(() => downloadStore.activeDownloads)
const bookmarksCount = computed(() => bookmarkStore.bookmarks.length)
const historyCount = computed(() => historyStore.history.length)
</script>

<style scoped>
.dashboard-view {
  padding: calc(72px + var(--spacing-8)) var(--spacing-6) var(--spacing-8);
  min-height: 100vh;
}

.dashboard-header {
  text-align: center;
  margin-bottom: var(--spacing-12);
}

.dashboard-header h1 {
  font-size: var(--font-size-4xl);
  margin-bottom: var(--spacing-2);
}

.dashboard-header p {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-8);
}

.dashboard-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--spacing-6);
}

.main-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.active-downloads h3 {
  margin-bottom: var(--spacing-4);
}

.downloads-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

@media (max-width: 1024px) {
  .dashboard-content {
    grid-template-columns: 1fr;
  }
}
</style>
