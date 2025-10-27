import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'
import DownloaderView from '@/views/DownloaderView.vue'
import HistoryView from '@/views/HistoryView.vue'
import BookmarksView from '@/views/BookmarksView.vue'
import SettingsView from '@/views/SettingsView.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView,
    meta: {
      title: 'Dashboard - Vultter Downloader'
    }
  },
  {
    path: '/downloader',
    name: 'downloader',
    component: DownloaderView,
    meta: {
      title: 'Downloader - Vultter Downloader'
    }
  },
  {
    path: '/history',
    name: 'history',
    component: HistoryView,
    meta: {
      title: 'History - Vultter Downloader'
    }
  },
  {
    path: '/bookmarks',
    name: 'bookmarks',
    component: BookmarksView,
    meta: {
      title: 'Bookmarks - Vultter Downloader'
    }
  },
  {
    path: '/settings',
    name: 'settings',
    component: SettingsView,
    meta: {
      title: 'Settings - Vultter Downloader'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Vultter Downloader'
  next()
})

export default router
