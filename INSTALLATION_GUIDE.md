# 📦 Complete Installation Guide

## Prerequisites Installation

### Step 1: Install Node.js

Vultter Downloader requires Node.js to run. Follow these steps:

#### Windows:

1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Download the **LTS (Long Term Support)** version
3. Run the installer
4. Follow the installation wizard (accept defaults)
5. Restart your terminal/command prompt

#### Verify Installation:

Open a new terminal and run:

```bash
node --version
npm --version
```

You should see version numbers (e.g., `v18.17.0` and `9.6.7`)

---

## Project Installation

Once Node.js is installed, follow these steps:

### 1. Navigate to Project Directory

```bash
cd d:/coding/downloader
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- ✅ Vue.js 3.4.21
- ✅ Vue Router 4.3.0
- ✅ Pinia 2.1.7
- ✅ Axios 1.6.7
- ✅ Vite 5.1.6
- ✅ ESLint & Prettier

**Expected time**: 1-3 minutes depending on internet speed

### 3. Start Development Server

```bash
npm run dev
```

**Output should show:**
```
VITE v5.1.6  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### 4. Open in Browser

Navigate to: `http://localhost:3000`

---

## Available Commands

### Development

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

---

## Troubleshooting

### Issue: "npm is not recognized"

**Solution**: Node.js is not installed or not in PATH
1. Install Node.js from [nodejs.org](https://nodejs.org/)
2. Restart your terminal
3. Try again

### Issue: Port 3000 already in use

**Solution**: Vite will automatically use the next available port (3001, 3002, etc.)

### Issue: Module not found errors

**Solution**: Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Build fails

**Solution**: Clear cache and rebuild
```bash
npm run build -- --force
```

---

## Project Structure Overview

```
vultter-downloader/
├── 📁 public/                    # Static files
├── 📁 src/
│   ├── 📁 assets/styles/         # CSS files
│   ├── 📁 components/            # Vue components
│   │   ├── common/               # Shared components
│   │   ├── download/             # Download features
│   │   ├── layout/               # Layout components
│   │   └── ui/                   # UI components
│   ├── 📁 composables/           # Reusable logic
│   ├── 📁 router/                # Routing config
│   ├── 📁 stores/                # State management
│   ├── 📁 utils/                 # Helper functions
│   ├── 📁 views/                 # Page components
│   ├── 📄 App.vue                # Root component
│   └── 📄 main.js                # Entry point
├── 📄 index.html                 # HTML template
├── 📄 package.json               # Dependencies
├── 📄 vite.config.js             # Build config
└── 📄 README.md                  # Documentation
```

---

## Next Steps

After successful installation:

1. ✅ Explore the Dashboard
2. ✅ Try downloading from a supported platform
3. ✅ Check out the Settings page
4. ✅ Review the code structure
5. ✅ Customize the design system

---

## Development Workflow

### Making Changes

1. Edit files in `src/`
2. Changes auto-reload in browser (Hot Module Replacement)
3. Check browser console for errors

### Adding New Features

1. Create components in appropriate folder
2. Add routes in `src/router/index.js`
3. Create stores if needed in `src/stores/`
4. Add utilities in `src/utils/`

### Styling

- Global styles: `src/assets/styles/`
- Component styles: Use `<style scoped>` in `.vue` files
- CSS variables: Defined in `main.css`

---

## Production Deployment

### Build

```bash
npm run build
```

Output: `dist/` folder with optimized files

### Deploy Options

- **Netlify**: Drag & drop `dist` folder
- **Vercel**: Connect GitHub repo
- **GitHub Pages**: Use `gh-pages` branch
- **Custom Server**: Upload `dist` contents

---

## Support & Resources

### Documentation
- 📖 `README.md` - Project overview
- 📖 `SETUP.md` - Detailed setup guide
- 📖 `QUICKSTART.md` - Quick start guide

### Official Docs
- [Vue.js](https://vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Pinia](https://pinia.vuejs.org/)
- [Vue Router](https://router.vuejs.org/)

---

**Developer**: Naufal Dzakwan  
**Version**: 1.0.0  
**License**: Proprietary
