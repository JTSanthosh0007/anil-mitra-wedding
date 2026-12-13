# Deployment Guide

## ✅ GitHub Actions Setup Complete!

Your wedding invitation is now set up for **automatic deployment** to GitHub Pages.

### 🚀 How It Works:

1. **Every time you push to the `main` branch**, GitHub Actions will:
   - Build the React app
   - Deploy to GitHub Pages automatically
   - Your site will be live in 2-3 minutes!

2. **Live Site URL:**
   - https://jtsanthosh0007.github.io/anil-mitra-wedding/

### 📝 Enable GitHub Pages (One-Time Setup):

1. Go to: https://github.com/JTSanthosh0007/anil-mitra-wedding/settings/pages
2. Under "Source", select: **Deploy from a branch**
3. Under "Branch", select: **gh-pages** and **/ (root)**
4. Click **Save**

### 🎯 What's Deployed:

- ✅ 3 languages: English, Kannada (ಕನ್ನಡ), Telugu (తెలుగు)
- ✅ Pre-wedding photo/video gallery
- ✅ 3 events: Haldi (7-10 AM), Reception (7 PM), Muhurtham (9-9:45 AM)
- ✅ Allura elegant script font
- ✅ Background music (Inkem Kaavaale) starting from 4 seconds
- ✅ RSVP via WhatsApp to: 6366456516
- ✅ Responsive design for all devices

### 📱 Check Deployment Status:

Go to: https://github.com/JTSanthosh0007/anil-mitra-wedding/actions

You'll see the build/deploy progress. Green checkmark = deployed successfully!

### 🔄 To Update the Site:

Just push changes to the main branch:
```bash
git add .
git commit -m "Your update message"
git push origin main
```

The site will automatically rebuild and deploy in 2-3 minutes!

### 📂 Project Structure:

- `frontend/` - React wedding invitation app
- `backend/` - FastAPI backend (optional, for database RSVP)
- `.github/workflows/deploy.yml` - Auto-deployment configuration

### 🎉 You're All Set!

Your wedding invitation will be automatically deployed every time you update it!
