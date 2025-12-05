# 🚀 Deployment Guide for Food Cart Project

Your project is now ready to deploy! Follow these simple steps:

## ✅ Pre-Deployment Checklist

- [x] Build tested successfully (`npm run build` works)
- [x] Vercel configuration created (`vercel.json`)
- [x] Netlify configuration created (`netlify.toml`)
- [x] README updated with deployment info

## 📤 Step 1: Commit and Push to Git

Your project already has git initialized. To prepare for deployment:

```bash
# Add all files
git add .

# Commit changes
git commit -m "Add deployment configurations and update project files"

# Push to remote repository
git push origin main
```

## 🌐 Step 2: Choose Your Deployment Platform

### Option A: Deploy to Vercel (Easiest & Recommended) ⭐

**Method 1: Using Vercel Dashboard (No CLI needed)**

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with your GitHub account
3. Click **"Add New Project"**
4. Import your repository (connect GitHub if needed)
5. Vercel will automatically detect:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click **"Deploy"**
7. Wait 1-2 minutes for deployment
8. Your site will be live at `your-project-name.vercel.app`

**Method 2: Using Vercel CLI**

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (follow the prompts)
vercel

# Deploy to production
vercel --prod
```

---

### Option B: Deploy to Netlify

**Method 1: Using Netlify Dashboard**

1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login with your GitHub account
3. Click **"Add new site"** → **"Import an existing project"**
4. Connect your repository
5. Build settings (auto-detected from `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click **"Deploy site"**
7. Your site will be live at `random-name.netlify.app`

**Method 2: Using Netlify CLI**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy to production
netlify deploy --prod
```

---

### Option C: Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json` scripts section:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

3. Update `vite.config.js` - add `base` property:
```javascript
export default defineConfig({
  base: '/Food_cart/', // Change to your repository name
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages in your repo settings:
   - Go to repository Settings → Pages
   - Source: Deploy from a branch → `gh-pages` branch
   - Your site will be at: `https://yourusername.github.io/Food_cart/`

---

## 🎯 Quick Start (Recommended: Vercel)

1. **Push your code:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy:**
   - Visit [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your repository
   - Click "Deploy"
   - Done! 🎉

## 🔄 Continuous Deployment

Once connected:
- Every push to `main` branch = automatic deployment
- Preview deployments for pull requests
- Instant rollback if something goes wrong

## 🐛 Troubleshooting

**Build fails?**
- Check that `npm run build` works locally
- Verify all dependencies are in `package.json`
- Check the build logs in your deployment platform

**Assets not loading?**
- Ensure all assets are in the `public` or `src/assets` folder
- Check that paths are relative, not absolute

**Dark mode not working?**
- Already configured in `src/index.css` with `@custom-variant`
- Should work automatically on deployment

## 📝 Notes

- Your project uses **Tailwind CSS v4** with Vite plugin
- Build output goes to `dist/` folder
- All configurations are already set up in `vercel.json` and `netlify.toml`

## ✨ Need Help?

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- GitHub Pages Docs: https://pages.github.com

Good luck with your deployment! 🚀

