# 🐱 Peking Kitty - Restaurant Website

Elegant Chinese restaurant website with multilingual support (zh/en/es), built with React + TypeScript + Tailwind CSS.

## ✨ Features

- 🌐 **Multilingual**: Chinese, English, Spanish
- 🍜 **Menu Catalog**: Dim sum, Peking duck, Sichuan, noodles, desserts, drinks
- 📅 **Reservations**: Table booking system
- 🛒 **Online Orders**: Cart & checkout flow
- 👨‍🍳 **Admin Panel**: Menu, reservations, orders, staff & analytics management
- 🎨 **Dark/Elite Theme**: Cat-inspired branding

## 🛠️ Tech Stack

- React 18 + TypeScript
- Tailwind CSS
- React Router DOM
- Zustand (state management)
- Vite

## 🚀 Deploy to GitHub Pages

### Option 1: Automated (GitHub Actions)

1. Go to **Settings → Pages** in your GitHub repo
2. Under "Build and deployment", select **Source: Deploy from a branch**
3. Create a `gh-pages` branch:
   ```bash
   git checkout -b gh-pages
   git push origin gh-pages
   ```
4. In Settings → Pages, select branch: `gh-pages` and folder: `/(root)`
5. Your site will be live at `https://username.github.io/peking-kitty/`

### Option 2: Manual Build

```bash
# Install dependencies
npm install

# Build for production
npm run build

# The output will be in the /dist folder
# Upload the contents of /dist to your GitHub Pages branch
```

### Option 3: Vercel (Recommended)

1. Push this repo to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import the repository
4. Vercel auto-detects Vite and deploys automatically
5. Custom domain ready!

## 📦 Development

```bash
# Install
npm install

# Dev server
npm run dev

# Build
npm run build

# Preview build
npm run preview
```

## 🎨 Customization

- **Colors**: Edit `tailwind.config.js` - main color is `#1a1a2e` (dark elite)
- **Branding**: Replace logo in `/public`
- **Menu**: Edit `src/data/dishes.ts`
- **Language**: Edit `src/i18n/index.ts`

## 📝 License

MIT
