<template>
  <div class="url-input-panel card">
    <h2 class="panel-title">Enter URL to Download</h2>
    <p class="panel-description">Paste a link from any supported platform</p>
    
    <div class="input-group">
      <CustomInput
        v-model="url"
        placeholder="https://..."
        size="lg"
        :error="error"
        @input="handleUrlInput"
        @keyup.enter="handleSubmit"
      >
        <template #prefix>🔗</template>
        <template #suffix>
          <ElegantButton
            v-if="url"
            variant="ghost"
            icon
            size="sm"
            @click="clearUrl"
          >
            ✕
          </ElegantButton>
        </template>
      </CustomInput>
      
      <ElegantButton
        variant="primary"
        size="lg"
        :disabled="!isValid"
        :loading="analyzing"
        @click="handleSubmit"
      >
        {{ analyzing ? 'Analyzing...' : 'Download' }}
      </ElegantButton>
    </div>
    
    <div v-if="detectedPlatform" class="detected-platform">
      <PlatformIcon :platform="detectedPlatform" />
      <span>Detected: {{ detectedPlatform.name }}</span>
    </div>
    
    <div class="quick-actions">
      <button class="quick-action-btn" @click="pasteFromClipboard">
        📋 Paste from Clipboard
      </button>
      <button class="quick-action-btn" @click="showBatchMode">
        📦 Batch Download
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CustomInput from '@/components/ui/CustomInput.vue'
import ElegantButton from '@/components/ui/ElegantButton.vue'
import PlatformIcon from '@/components/common/PlatformIcon.vue'
import { useUrlParser } from '@/composables/useUrlParser'
import { useDownloadManager } from '@/composables/useDownloadManager'
import { useUiStore } from '@/stores/useUiStore'
import { debounce } from '@/utils/helpers'

const uiStore = useUiStore()
const { url, platform: detectedPlatform, isValid, error, parseUrl, reset } = useUrlParser()
const { initiateDownload } = useDownloadManager()

const analyzing = ref(false)

const handleUrlInput = debounce(() => {
  parseUrl(url.value)
}, 300)

const handleSubmit = async () => {
  if (!isValid.value || !detectedPlatform.value) return
  
  analyzing.value = true
  
  try {
    await initiateDownload(url.value, detectedPlatform.value)
    reset()
  } catch (err) {
    uiStore.showError('Failed to start download')
  } finally {
    analyzing.value = false
  }
}

const clearUrl = () => {
  reset()
}

const pasteFromClipboard = async () => {
  try {
    const text = await navigator.clipboard.readText()
    url.value = text
    parseUrl(text)
  } catch (err) {
    uiStore.showError('Failed to read clipboard')
  }
}

const showBatchMode = () => {
  uiStore.showModal('batchDownload')
}
</script>

<style scoped>
.url-input-panel {
  padding: var(--spacing-8);
}

.panel-title {
  margin-bottom: var(--spacing-2);
  font-size: var(--font-size-2xl);
  text-align: center;
}

.panel-description {
  margin-bottom: var(--spacing-6);
  text-align: center;
  color: var(--color-text-tertiary);
}

.input-group {
  display: flex;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-4);
}

.detected-platform {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-3) var(--spacing-4);
  background-color: var(--color-surface-elevated);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-4);
  animation: slideInUp var(--transition-normal);
}

.quick-actions {
  display: flex;
  gap: var(--spacing-3);
  justify-content: center;
}

.quick-action-btn {
  padding: var(--spacing-2) var(--spacing-4);
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: var(--font-size-sm);
}

.quick-action-btn:hover {
  background-color: var(--color-surface-elevated);
  color: var(--color-text-primary);
  border-color: var(--color-primary);
}

@media (max-width: 768px) {
  .input-group {
    flex-direction: column;
  }
  
  .quick-actions {
    flex-direction: column;
  }
  
  .quick-action-btn {
    width: 100%;
  }
}
</style>
