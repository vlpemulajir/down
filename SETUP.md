# Vultter Downloader - Setup Guide

## Prerequisites

- Node.js 16+ and npm
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Vue.js 3 (Composition API)
- Vue Router 4
- Pinia (State Management)
- Vite (Build Tool)
- Axios (HTTP Client)

### 2. Development Server

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 3. Build for Production

Create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

### 4. Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
vultter-downloader/
├── public/                 # Static assets
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── styles/        # Global CSS files
│   │       ├── main.css
│   │       ├── components.css
│   │       ├── animations.css
│   │       └── responsive.css
│   ├── components/
│   │   ├── common/        # Reusable components
│   │   ├── download/      # Download-specific components
│   │   ├── layout/        # Layout components
│   │   └── ui/            # UI components
│   ├── composables/       # Vue composables
│   ├── router/            # Vue Router configuration
│   ├── stores/            # Pinia stores
│   ├── utils/             # Utility functions
│   ├── views/             # Page components
│   ├── App.vue            # Root component
│   └── main.js            # Application entry point
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
└── README.md              # Project documentation
```

## Features

### ✨ Core Features

- **Multi-Platform Support**: Download from 12+ platforms
  - TikTok, YouTube, Twitter, Facebook, Instagram
  - CapCut, Snack Video, Likee, Pinterest
  - Dailymotion, Vimeo, SoundCloud

- **Quality Selection**: Choose from multiple quality options
  - Highest Quality
  - High (1080p)
  - Medium (720p)
  - Low (480p)
  - Audio Only

- **Batch Downloads**: Download multiple URLs simultaneously

- **Download Management**:
  - Real-time progress tracking
  - Cancel/retry functionality
  - Download history
  - Bookmarks for later

### 🎨 Design Features

- **Glass Morphism Effects**: Modern, elegant UI
- **Smooth Animations**: Micro-interactions throughout
- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Optimized for dark environments
- **Accessibility**: WCAG 2.1 compliant

### ⚡ Performance

- **Code Splitting**: Route-based lazy loading
- **Optimized Assets**: Compressed and minified
- **Fast Loading**: < 3s Time to Interactive
- **Efficient Rendering**: Virtual scrolling for large lists

## Configuration

### Settings

Access settings via the Settings page to configure:

- Default quality and format
- Maximum concurrent downloads
- Auto-download preferences
- Notification settings
- Animation preferences

### Local Storage

The app uses browser localStorage to persist:
- Download history
- Bookmarks
- User settings

## Development

### Code Style

The project uses ESLint and Prettier for code quality:

```bash
npm run lint
```

### File Naming Conventions

- Components: PascalCase (e.g., `ElegantButton.vue`)
- Composables: camelCase with 'use' prefix (e.g., `useDownloadManager.js`)
- Stores: camelCase with 'use' prefix (e.g., `useDownloadStore.js`)
- Utils: camelCase (e.g., `validators.js`)

### Component Structure

Components follow this structure:
1. Template
2. Script setup
3. Scoped styles

### State Management

Uses Pinia stores for:
- Download management (`useDownloadStore`)
- History tracking (`useHistoryStore`)
- Bookmarks (`useBookmarkStore`)
- Settings (`useSettingsStore`)
- UI state (`useUiStore`)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, Vite will automatically try the next available port.

### Build Errors

Clear node_modules and reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Style Issues

Ensure all CSS files are imported in `App.vue`:

```vue
<style>
@import '@/assets/styles/main.css';
@import '@/assets/styles/components.css';
@import '@/assets/styles/animations.css';
@import '@/assets/styles/responsive.css';
</style>
```

## Notes

### Mock Download Functionality

The current implementation uses mock download progress for demonstration purposes. To integrate with actual download APIs:

1. Replace mock functions in `src/utils/downloadUtils.js`
2. Implement API calls in `src/composables/useDownloadManager.js`
3. Add proper error handling and validation

### Platform Icons

Platform icons are currently represented by text initials. To add actual icons:

1. Add SVG files to `public/platform-icons/`
2. Update `PlatformIcon.vue` to load SVG files
3. Update platform configurations in `src/utils/constants.js`

## Support

For issues or questions:
- Check the documentation in README.md
- Review the code comments
- Contact: Naufal Dzakwan

## License

Proprietary - All Rights Reserved

---

**Developed by Naufal Dzakwan**
**Version 1.0.0**
