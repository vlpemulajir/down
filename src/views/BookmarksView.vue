<template>
  <div class="bookmarks-view">
    <div class="container">
      <header class="page-header">
        <h1>Bookmarks</h1>
        <p>Your saved content for later</p>
      </header>
      
      <div v-if="allBookmarks.length > 0" class="bookmarks-list">
        <div
          v-for="bookmark in allBookmarks"
          :key="bookmark.id"
          class="bookmark-item card hover-lift"
        >
          <PlatformIcon :platform="bookmark.platform" />
          <div class="bookmark-info">
            <h4>{{ bookmark.title || 'Untitled' }}</h4>
            <p class="bookmark-url">{{ bookmark.url }}</p>
          </div>
          <div class="bookmark-actions">
            <ElegantButton
              variant="ghost"
              size="sm"
              icon
              @click="toggleFavorite(bookmark.id)"
            >
              {{ bookmark.isFavorite ? '⭐' : '☆' }}
            </ElegantButton>
            <ElegantButton
              variant="primary"
              size="sm"
              @click="downloadBookmark(bookmark)"
            >
              ⬇️ Download
            </ElegantButton>
            <ElegantButton
              variant="ghost"
              size="sm"
              icon
              @click="removeBookmark(bookmark.id)"
            >
              🗑️
            </ElegantButton>
          </div>
        </div>
      </div>
      
      <EmptyState
        v-else
        icon="⭐"
        title="No bookmarks yet"
        description="Bookmark your favorite content for easy access later"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ElegantButton from '@/components/ui/ElegantButton.vue'
import PlatformIcon from '@/components/common/PlatformIcon.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { useBookmarkStore } from '@/stores/useBookmarkStore'
import { useDownloadManager } from '@/composables/useDownloadManager'

const bookmarkStore = useBookmarkStore()
const { initiateDownload } = useDownloadManager()

const allBookmarks = computed(() => bookmarkStore.allBookmarks)

const toggleFavorite = id => {
  bookmarkStore.toggleFavorite(id)
}

const downloadBookmark = bookmark => {
  initiateDownload(bookmark.url, bookmark.platform)
}

const removeBookmark = id => {
  bookmarkStore.removeBookmark(id)
}
</script>

<style scoped>
.bookmarks-view {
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

.bookmarks-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.bookmark-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
}

.bookmark-info {
  flex: 1;
}

.bookmark-info h4 {
  margin: 0 0 var(--spacing-1) 0;
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
}

.bookmark-url {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bookmark-actions {
  display: flex;
  gap: var(--spacing-2);
}

@media (max-width: 768px) {
  .bookmark-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .bookmark-actions {
    width: 100%;
  }
}
</style>
