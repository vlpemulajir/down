<template>
  <div class="history-view">
    <div class="container">
      <header class="page-header">
        <h1>Download History</h1>
        <p>View and manage your download history</p>
      </header>
      
      <div class="history-controls">
        <CustomInput
          v-model="searchQuery"
          placeholder="Search history..."
          size="md"
        >
          <template #prefix>🔍</template>
        </CustomInput>
        
        <ElegantButton
          v-if="history.length > 0"
          variant="secondary"
          @click="handleClearHistory"
        >
          Clear History
        </ElegantButton>
      </div>
      
      <div v-if="filteredHistory.length > 0" class="history-list">
        <div
          v-for="item in filteredHistory"
          :key="item.id"
          class="history-item card hover-lift"
        >
          <PlatformIcon :platform="item.platform" />
          <div class="history-info">
            <h4>{{ item.title || 'Untitled' }}</h4>
            <p class="history-url">{{ truncateUrl(item.url) }}</p>
            <span class="history-date">{{ formatDate(item.addedAt) }}</span>
          </div>
          <div class="history-actions">
            <ElegantButton
              variant="primary"
              size="sm"
              @click="redownload(item)"
            >
              ⬇️ Download Again
            </ElegantButton>
            <ElegantButton
              variant="ghost"
              size="sm"
              icon
              @click="removeItem(item.id)"
            >
              🗑️
            </ElegantButton>
          </div>
        </div>
      </div>
      
      <EmptyState
        v-else
        icon="📜"
        title="No history found"
        description="Your download history will appear here"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CustomInput from '@/components/ui/CustomInput.vue'
import ElegantButton from '@/components/ui/ElegantButton.vue'
import PlatformIcon from '@/components/common/PlatformIcon.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useDownloadManager } from '@/composables/useDownloadManager'
import { formatDate } from '@/utils/formatters'

const historyStore = useHistoryStore()
const { initiateDownload } = useDownloadManager()

const searchQuery = ref('')
const history = computed(() => historyStore.allHistory)

const filteredHistory = computed(() => {
  if (!searchQuery.value) return history.value
  return historyStore.searchHistory(searchQuery.value)
})

const truncateUrl = url => {
  return url.length > 50 ? url.substring(0, 50) + '...' : url
}

const redownload = async item => {
  await initiateDownload(item.url, item.platform)
}

const removeItem = id => {
  historyStore.removeFromHistory(id)
}

const handleClearHistory = () => {
  if (confirm('Are you sure you want to clear all history?')) {
    historyStore.clearHistory()
  }
}
</script>

<style scoped>
.history-view {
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

.history-controls {
  display: flex;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-6);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.history-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
}

.history-info {
  flex: 1;
}

.history-info h4 {
  margin: 0 0 var(--spacing-1) 0;
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
}

.history-url {
  margin: 0 0 var(--spacing-1) 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  font-family: monospace;
}

.history-date {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}

.history-actions {
  display: flex;
  gap: var(--spacing-2);
}

@media (max-width: 768px) {
  .history-controls {
    flex-direction: column;
  }
  
  .history-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .history-actions {
    width: 100%;
  }
}
</style>eredHistory.length > 0" class="history-list">
        <div
          v-for="item in filteredHistory"
          :key="item.id"
          class="history-item card hover-lift"
        >
          <PlatformIcon :platform="item.platform" />
          <div class="history-info">
            <h4>{{ item.title || 'Untitled' }}</h4>
            <p class="history-url">{{ item.url }}</p>
            <p class="history-date">{{ formatDate(item.addedAt) }}</p>
          </div>
          <div class="history-actions">
            <ElegantButton
              variant="primary"
              size="sm"
              @click="downloadAgain(item)"
            >
              ⬇️ Download Again
            </ElegantButton>
            <ElegantButton
              variant="ghost"
              size="sm"
              icon
              @click="removeItem(item.id)"
            >
              🗑️
            </ElegantButton>
          </div>
        </div>
      </div>
      
      <EmptyState
        v-else
        icon="📜"
        title="No history found"
        description="Your download history will appear here"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CustomInput from '@/components/ui/CustomInput.vue'
import ElegantButton from '@/components/ui/ElegantButton.vue'
import PlatformIcon from '@/components/common/PlatformIcon.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useDownloadManager } from '@/composables/useDownloadManager'
import { formatDate } from '@/utils/formatters'

const historyStore = useHistoryStore()
const { initiateDownload } = useDownloadManager()

const searchQuery = ref('')

const history = computed(() => historyStore.allHistory)

const filteredHistory = computed(() => {
  if (!searchQuery.value) return history.value
  return historyStore.searchHistory(searchQuery.value)
})

const handleClearHistory = () => {
  if (confirm('Are you sure you want to clear all history?')) {
    historyStore.clearHistory()
  }
}

const downloadAgain = item => {
  initiateDownload(item.url, item.platform)
}

const removeItem = id => {
  historyStore.removeFromHistory(id)
}
</script>

<style scoped>
.history-view {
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

.history-controls {
  display: flex;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-6);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.history-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
}

.history-info {
  flex: 1;
}

.history-info h4 {
  margin: 0 0 var(--spacing-1) 0;
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
}

.history-url {
  margin: 0 0 var(--spacing-1) 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.history-date {
  margin: 0;
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}

.history-actions {
  display: flex;
  gap: var(--spacing-2);
}

@media (max-width: 768px) {
  .history-controls {
    flex-direction: column;
  }
  
  .history-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .history-actions {
    width: 100%;
  }
}
</style>
