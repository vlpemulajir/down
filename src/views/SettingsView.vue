<template>
  <div class="settings-view">
    <div class="container">
      <header class="page-header">
        <h1>Settings</h1>
        <p>Customize your experience</p>
      </header>
      
      <div class="settings-content">
        <div class="settings-section card">
          <h3>Download Settings</h3>
          
          <div class="setting-item">
            <label>Default Quality</label>
            <select v-model="settings.defaultQuality" class="input">
              <option value="highest">Highest Quality</option>
              <option value="high">High (1080p)</option>
              <option value="medium">Medium (720p)</option>
              <option value="low">Low (480p)</option>
            </select>
          </div>
          
          <div class="setting-item">
            <label>Default Format</label>
            <select v-model="settings.defaultFormat" class="input">
              <option value="mp4">MP4</option>
              <option value="mp3">MP3</option>
              <option value="webm">WebM</option>
            </select>
          </div>
          
          <div class="setting-item">
            <label>Max Concurrent Downloads</label>
            <input
              v-model.number="settings.maxConcurrentDownloads"
              type="number"
              min="1"
              max="5"
              class="input"
            />
          </div>
        </div>
        
        <div class="settings-section card">
          <h3>Preferences</h3>
          
          <div class="setting-item">
            <label class="checkbox-label">
              <input v-model="settings.autoDownload" type="checkbox" />
              <span>Auto-download after analysis</span>
            </label>
          </div>
          
          <div class="setting-item">
            <label class="checkbox-label">
              <input v-model="settings.showNotifications" type="checkbox" />
              <span>Show notifications</span>
            </label>
          </div>
          
          <div class="setting-item">
            <label class="checkbox-label">
              <input v-model="settings.saveHistory" type="checkbox" />
              <span>Save download history</span>
            </label>
          </div>
          
          <div class="setting-item">
            <label class="checkbox-label">
              <input v-model="settings.animations" type="checkbox" />
              <span>Enable animations</span>
            </label>
          </div>
        </div>
        
        <div class="settings-actions">
          <ElegantButton variant="primary" @click="saveSettings">
            💾 Save Settings
          </ElegantButton>
          <ElegantButton variant="secondary" @click="resetSettings">
            🔄 Reset to Defaults
          </ElegantButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ElegantButton from '@/components/ui/ElegantButton.vue'
import { useSettingsStore } from '@/stores/useSettingsStore'
import { useUiStore } from '@/stores/useUiStore'

const settingsStore = useSettingsStore()
const uiStore = useUiStore()

const settings = computed(() => settingsStore.settings)

const saveSettings = () => {
  uiStore.showSuccess('Settings saved successfully')
}

const resetSettings = () => {
  if (confirm('Are you sure you want to reset all settings to defaults?')) {
    settingsStore.resetSettings()
    uiStore.showInfo('Settings reset to defaults')
  }
}
</script>

<style scoped>
.settings-view {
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

.settings-content {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.settings-section {
  padding: var(--spacing-6);
}

.settings-section h3 {
  margin-bottom: var(--spacing-6);
  font-size: var(--font-size-xl);
}

.setting-item {
  margin-bottom: var(--spacing-4);
}

.setting-item label {
  display: block;
  margin-bottom: var(--spacing-2);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.settings-actions {
  display: flex;
  gap: var(--spacing-4);
  justify-content: center;
}

@media (max-width: 768px) {
  .settings-actions {
    flex-direction: column;
  }
}
</style>
