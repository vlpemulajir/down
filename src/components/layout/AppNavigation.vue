<template>
  <nav class="app-navigation glass-effect">
    <div class="container nav-container">
      <div class="nav-brand">
        <h1 class="nav-logo gradient-text">Vultter</h1>
      </div>
      
      <div class="nav-menu" :class="{ 'nav-menu-open': menuOpen }">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          active-class="nav-link-active"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </router-link>
      </div>
      
      <button class="nav-toggle hide-desktop" @click="toggleMenu">
        <span>{{ menuOpen ? '✕' : '☰' }}</span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)

const navItems = [
  { path: '/', label: 'Dashboard', icon: '🏠' },
  { path: '/downloader', label: 'Downloader', icon: '⬇️' },
  { path: '/history', label: 'History', icon: '📜' },
  { path: '/bookmarks', label: 'Bookmarks', icon: '⭐' },
  { path: '/settings', label: 'Settings', icon: '⚙️' }
]

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
}
</script>

<style scoped>
.app-navigation {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-fixed);
  padding: var(--spacing-4) 0;
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-brand {
  flex-shrink: 0;
}

.nav-logo {
  margin: 0;
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  cursor: pointer;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.nav-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-3) var(--spacing-4);
  color: var(--color-text-secondary);
  font-weight: var(--font-weight-medium);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.nav-link:hover {
  background-color: var(--color-surface-elevated);
  color: var(--color-text-primary);
}

.nav-link-active {
  background: var(--gradient-primary);
  color: white;
}

.nav-icon {
  font-size: var(--font-size-lg);
}

.nav-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: transparent;
  border: none;
  color: var(--color-text-primary);
  font-size: var(--font-size-xl);
  cursor: pointer;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.nav-toggle:hover {
  background-color: var(--color-surface-elevated);
}

@media (max-width: 768px) {
  .nav-menu {
    position: fixed;
    top: 72px;
    left: 0;
    right: 0;
    flex-direction: column;
    background-color: var(--color-surface);
    padding: var(--spacing-4);
    border-radius: 0 0 var(--radius-xl) var(--radius-xl);
    box-shadow: var(--shadow-xl);
    transform: translateY(-100%);
    opacity: 0;
    pointer-events: none;
    transition: all var(--transition-normal);
  }
  
  .nav-menu-open {
    transform: translateY(0);
    opacity: 1;
    pointer-events: all;
  }
  
  .nav-link {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
