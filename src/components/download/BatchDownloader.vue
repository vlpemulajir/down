<template>
  <ModalDialog v-model="isOpen" title="Batch Download" @close="handleClose">
    <div class="batch-downloader">
      <p class="batch-description">
        Enter multiple URLs (one per line) to download them all at once
      </p>
      
      <CustomInput
        v-model="urls"
        multiline
        placeholder="https://example.com/video1&#10;https://example.com/video2&#10;https://example.com/video3"
        :error="error"
      />
      
      <div class="batch-info">
        <span>{{ validUrlCount }} valid URLs detected</span>
      </div>
    </div>
    
    <template #footer>
      <ElegantButton variant="secondary" @click="handleClose">
        Cancel
      </ElegantButton>
      <ElegantButton
        variant="primary"
        :disabled="validUrlCount === 0"
        :loading="processing"
        @click="handleBatchDownload"
      >
        Download All
      </ElegantButton>
    </template>
  </ModalDialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import ModalDialog from '@/components/ui/ModalDialog.vue'
import CustomInput from '@/components/ui/CustomInput.vue'
import ElegantButton from '@/components/ui/ElegantButton.vue'
import { isValidUrl } from '@/utils/validators'
import { useDownloadManager } from '@/composables/useDownloadManager'
import { useUiStore } from '@/stores/useUiStore'

const isOpen = ref(false)
const urls = ref('')
const error = ref(null)
const processing = ref(false)

const uiStore = useUiStore()
const { batchDownload } = useDownloadManager()

const validUrlCount = computed(() => {
  const urlList = urls.value.split('\n').filter(u => u.trim())
  return urlList.filter(isValidUrl).length
})

const handleBatchDownload = async () => {
  const urlList = urls.value
    .split('\n')
    .map(u => u.trim())
    .filter(u => u && isValidUrl(u))

  if (urlList.length === 0) {
    error.value = 'No valid URLs found'
    return
  }

  processing.value = true

  try {
    await batchDownload(urlList)
    uiStore.showSuccess(`Started ${urlList.length} downloads`)
    handleClose()
  } catch (err) {
    uiStore.showError('Failed to start batch download')
  } finally {
    processing.value = false
  }
}

const handleClose = () => {
  isOpen.value = false
  urls.value = ''
  error.value = null
}

defineExpose({
  open: () => (isOpen.value = true)
})
</script>

<style scoped>
.batch-downloader {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.batch-description {
  margin: 0;
  color: var(--color-text-secondary);
}

.batch-info {
  padding: var(--spacing-3) var(--spacing-4);
  background-color: var(--color-surface-elevated);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}
</style>
