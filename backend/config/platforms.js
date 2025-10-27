module.exports = {
  tiktok: {
    name: 'TikTok',
    endpoint: '/download/tiktok',
    urlPatterns: [/tiktok\.com/i, /vm\.tiktok\.com/i],
    formats: ['mp4', 'mp3'],
    features: ['hd', 'watermark', 'audio']
  },
  youtube: {
    name: 'YouTube',
    endpoint: '/download/youtube',
    urlPatterns: [/youtube\.com/i, /youtu\.be/i],
    formats: ['mp4', 'mp3', 'webm'],
    features: ['video', 'audio', 'playlist']
  },
  instagram: {
    name: 'Instagram',
    endpoint: '/download/instagram',
    urlPatterns: [/instagram\.com/i],
    formats: ['mp4', 'jpg'],
    features: ['reels', 'posts', 'stories']
  },
  twitter: {
    name: 'Twitter',
    endpoint: '/download/twitter',
    urlPatterns: [/twitter\.com/i, /x\.com/i],
    formats: ['mp4', 'gif'],
    features: ['video', 'gif']
  },
  facebook: {
    name: 'Facebook',
    endpoint: '/download/facebook',
    urlPatterns: [/facebook\.com/i, /fb\.watch/i],
    formats: ['mp4'],
    features: ['video', 'hd', 'sd']
  },
  capcut: {
    name: 'CapCut',
    endpoint: '/download/capcut',
    urlPatterns: [/capcut\.com/i],
    formats: ['mp4'],
    features: ['template', 'video']
  },
  soundcloud: {
    name: 'SoundCloud',
    endpoint: '/download/soundcloud',
    urlPatterns: [/soundcloud\.com/i],
    formats: ['mp3'],
    features: ['audio', 'track']
  },
  snackvideo: {
    name: 'Snack Video',
    endpoint: '/download/snackvideo',
    urlPatterns: [/snackvideo\.com/i],
    formats: ['mp4'],
    features: ['video']
  },
  likee: {
    name: 'Likee',
    endpoint: '/download/likee',
    urlPatterns: [/likee\.video/i],
    formats: ['mp4'],
    features: ['video']
  },
  pinterest: {
    name: 'Pinterest',
    endpoint: '/download/pinterest',
    urlPatterns: [/pinterest\.com/i],
    formats: ['jpg', 'png', 'mp4'],
    features: ['image', 'video']
  },
  dailymotion: {
    name: 'Dailymotion',
    endpoint: '/download/dailymotion',
    urlPatterns: [/dailymotion\.com/i],
    formats: ['mp4'],
    features: ['video']
  },
  vimeo: {
    name: 'Vimeo',
    endpoint: '/download/vimeo',
    urlPatterns: [/vimeo\.com/i],
    formats: ['mp4'],
    features: ['video']
  }
}
