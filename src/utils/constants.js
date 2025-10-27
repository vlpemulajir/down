// Design System Constants
export const COLORS = {
  primary: '#667eea',
  secondary: '#764ba2',
  accent: '#f093fb',
  success: '#4fd1c7',
  warning: '#fed7d7',
  background: '#0f1419',
  surface: '#1a202c',
  textPrimary: '#e2e8f0',
  textSecondary: '#a0aec0'
}

export const PLATFORMS = [
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: 'tiktok.svg',
    color: '#000000',
    accentColor: '#fe2c55',
    urlPatterns: [/tiktok\.com/i],
    formats: ['mp4', 'mp3']
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: 'youtube.svg',
    color: '#ff0000',
    accentColor: '#ff0000',
    urlPatterns: [/youtube\.com/i, /youtu\.be/i],
    formats: ['mp4', 'mp3', 'webm']
  },
  {
    id: 'twitter',
    name: 'Twitter',
    icon: 'twitter.svg',
    color: '#1da1f2',
    accentColor: '#1da1f2',
    urlPatterns: [/twitter\.com/i, /x\.com/i],
    formats: ['mp4', 'gif']
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: 'facebook.svg',
    color: '#1877f2',
    accentColor: '#1877f2',
    urlPatterns: [/facebook\.com/i, /fb\.watch/i],
    formats: ['mp4']
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: 'instagram.svg',
    color: '#e4405f',
    accentColor: '#e4405f',
    urlPatterns: [/instagram\.com/i],
    formats: ['mp4', 'jpg']
  },
  {
    id: 'capcut',
    name: 'CapCut',
    icon: 'capcut.svg',
    color: '#000000',
    accentColor: '#ffffff',
    urlPatterns: [/capcut\.com/i],
    formats: ['mp4']
  },
  {
    id: 'snackvideo',
    name: 'Snack Video',
    icon: 'snack-video.svg',
    color: '#ff6b00',
    accentColor: '#ff6b00',
    urlPatterns: [/snackvideo\.com/i],
    formats: ['mp4']
  },
  {
    id: 'likee',
    name: 'Likee',
    icon: 'likee.svg',
    color: '#ff0050',
    accentColor: '#ff0050',
    urlPatterns: [/likee\.video/i],
    formats: ['mp4']
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    icon: 'pinterest.svg',
    color: '#e60023',
    accentColor: '#e60023',
    urlPatterns: [/pinterest\.com/i],
    formats: ['jpg', 'png', 'mp4']
  },
  {
    id: 'dailymotion',
    name: 'Dailymotion',
    icon: 'dailymotion.svg',
    color: '#0066dc',
    accentColor: '#0066dc',
    urlPatterns: [/dailymotion\.com/i],
    formats: ['mp4']
  },
  {
    id: 'vimeo',
    name: 'Vimeo',
    icon: 'vimeo.svg',
    color: '#1ab7ea',
    accentColor: '#1ab7ea',
    urlPatterns: [/vimeo\.com/i],
    formats: ['mp4']
  },
  {
    id: 'soundcloud',
    name: 'SoundCloud',
    icon: 'soundcloud.svg',
    color: '#ff5500',
    accentColor: '#ff5500',
    urlPatterns: [/soundcloud\.com/i],
    formats: ['mp3']
  }
]

export const QUALITY_OPTIONS = [
  { value: 'highest', label: 'Highest Quality', description: 'Best available quality' },
  { value: 'high', label: 'High (1080p)', description: 'Full HD quality' },
  { value: 'medium', label: 'Medium (720p)', description: 'HD quality' },
  { value: 'low', label: 'Low (480p)', description: 'Standard quality' },
  { value: 'audio', label: 'Audio Only', description: 'Extract audio only' }
]

export const DOWNLOAD_STATUS = {
  IDLE: 'idle',
  ANALYZING: 'analyzing',
  READY: 'ready',
  DOWNLOADING: 'downloading',
  COMPLETED: 'completed',
  ERROR: 'error',
  CANCELLED: 'cancelled'
}

export const BREAKPOINTS = {
  xs: 320,
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
}

export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 500
}
