# Food Cart - Foodie Zone 🍽️

A modern food ordering application built with React, Vite, and Tailwind CSS. Features include dark mode, responsive design, and a beautiful UI.

## 🚀 Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling
- **React Icons** - Icon library

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

```bash
npm run build
```

## 🚢 Deployment

This project is ready to deploy on multiple platforms. Configuration files are already set up.

### Option 1: Deploy to Vercel (Recommended)

**Via Vercel CLI:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

**Via Vercel Dashboard:**
1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your repository
5. Vercel will auto-detect the settings (already configured in `vercel.json`)
6. Click "Deploy"

### Option 2: Deploy to Netlify

**Via Netlify CLI:**
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

**Via Netlify Dashboard:**
1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your repository
5. Build settings are auto-detected from `netlify.toml`
6. Click "Deploy site"

### Option 3: Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json` scripts:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Update `vite.config.js`:
```js
export default defineConfig({
  base: '/your-repo-name/', // Replace with your repo name
  // ... rest of config
})
```

4. Deploy:
```bash
npm run deploy
```

## 📝 Quick Deploy Steps

1. **Commit your changes:**
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **Choose a platform and follow the instructions above**

Your app will be live in minutes! 🎉

## 🎨 Features

- 🌓 Dark mode toggle
- 📱 Fully responsive design
- ⚡ Fast and optimized
- 🎯 Modern UI/UX

## 📄 License

MIT
