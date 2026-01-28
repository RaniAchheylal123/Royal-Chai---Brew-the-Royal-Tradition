# 🚀 Quick Start Guide - Royal Chai Landing Page

## 📋 What You Have

Your "Coming Soon" landing page is ready with:
- ✅ Beautiful royal design (gold, brown, cream colors)
- ✅ Logo placeholder (add your own logo.png)
- ✅ Tagline: "Brew the Royal Tradition"
- ✅ Email signup form with validation
- ✅ Live countdown timer
- ✅ Social media icons
- ✅ Mobile responsive design
- ✅ Smooth animations and effects

## 🎯 Quick Setup (5 Minutes)

### Step 1: Add Your Logo
```bash
# Copy your logo file to the project folder
cp /path/to/your/logo.png "/home/admin-022/intern project/logo.png"

# Or if you don't have a logo yet, the page shows a beautiful placeholder
```

### Step 2: Test Locally
```bash
# Navigate to project folder
cd "/home/admin-022/intern project"

# Open in browser (choose one method)

# Method 1: Direct open
xdg-open index.html

# Method 2: Simple HTTP server (recommended)
python3 -m http.server 8000
# Then visit: http://localhost:8000
```

### Step 3: Deploy to GitHub & Vercel

#### Option A: Automated Script (Easiest)
```bash
# Make script executable
chmod +x deploy.sh

# Run deployment script
./deploy.sh

# Follow the prompts
```

#### Option B: Manual Steps
```bash
# 1. Initialize Git
git init
git add .
git commit -m "Initial commit: Royal Chai Coming Soon page"

# 2. Create GitHub repo at https://github.com/new
# Name it: royal-chai-landing

# 3. Push to GitHub (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/royal-chai-landing.git
git branch -M main
git push -u origin main

# 4. Deploy to Vercel
npm install -g vercel  # If not installed
vercel --prod
```

## 📱 What's Included

### Files Created:
```
intern-project/
├── index.html          ✅ Main page with all sections
├── styles.css          ✅ Beautiful royal styling
├── script.js           ✅ Interactive features
├── logo.png            ⚠️  Add your logo here
├── README.md           ✅ Documentation
├── DEPLOYMENT.md       ✅ Detailed deployment guide
├── QUICK_START.md      ✅ This file
├── .gitignore          ✅ Git configuration
└── deploy.sh           ✅ Automated deployment script
```

### Features Implemented:

1. **Logo Section** ✅
   - Displays your logo (logo.png)
   - Shows elegant placeholder if logo missing
   - Hover animation

2. **Tagline & Description** ✅
   - "Brew the Royal Tradition"
   - Brand story about premium chai
   - Fade-in animations

3. **Launching Soon Badge** ✅
   - Glowing gold badge
   - Eye-catching animation

4. **Countdown Timer** ✅
   - Live countdown (30 days from now)
   - Days, Hours, Minutes, Seconds
   - Smooth number transitions

5. **Email Signup Form** ✅
   - Email validation
   - Success/error messages
   - Stores emails locally
   - Smooth animations

6. **Social Media Icons** ✅
   - Facebook, Instagram, Twitter, LinkedIn, YouTube
   - Hover effects with rotation
   - Update links in index.html

7. **Design Elements** ✅
   - Royal color scheme
   - Floating golden particles
   - Gradient backgrounds
   - Glass morphism effects

## 🎨 Customization

### Change Launch Date
Edit `script.js` line 36:
```javascript
launchDate.setDate(launchDate.getDate() + 30); // Change 30 to your days
```

### Update Social Links
Edit `index.html` lines 115-137:
```html
<a href="https://facebook.com/yourpage" class="social-link">
```

### Modify Colors
Edit `styles.css` lines 15-20:
```css
:root {
    --royal-gold: #D4AF37;
    --deep-brown: #3E2723;
    /* Your custom colors */
}
```

## 🌐 Deployment Options

### 1. Vercel (Recommended - Fastest)
```bash
vercel --prod
```
Result: `https://royal-chai-landing.vercel.app`

### 2. Netlify
- Visit app.netlify.com
- Drag & drop project folder
Result: `https://royal-chai-landing.netlify.app`

### 3. GitHub Pages
- Push to GitHub
- Settings → Pages → Enable
Result: `https://YOUR-USERNAME.github.io/royal-chai-landing/`

## ✅ Pre-Submission Checklist

Before submitting your assignment:

- [ ] Logo added (or placeholder looks good)
- [ ] Tested on mobile device
- [ ] Email signup form works
- [ ] Countdown timer running
- [ ] Social links updated
- [ ] Code pushed to GitHub
- [ ] Site deployed to Vercel/Netlify
- [ ] Live URL accessible
- [ ] GitHub repo is public

## 📤 What to Submit

1. **Live URL:**
   ```
   https://royal-chai-landing.vercel.app
   ```

2. **GitHub Repository:**
   ```
   https://github.com/YOUR-USERNAME/royal-chai-landing
   ```

3. **Design Choices (Sample):**
   ```
   The design employs a sophisticated color palette of deep browns, 
   royal gold, and cream tones to evoke the richness and heritage of 
   royal Indian traditions. Interactive elements like a live countdown 
   timer and floating particles create engagement, while the mobile-first 
   responsive layout ensures a premium experience across all devices.
   ```

## 🐛 Troubleshooting

### Logo Not Showing?
- Ensure file is named exactly: `logo.png`
- Place in root folder: `/home/admin-022/intern project/`
- Clear browser cache (Ctrl+Shift+R)

### Can't Push to GitHub?
- Make sure you created the repo on github.com first
- Use Personal Access Token (not password)
- Generate at: https://github.com/settings/tokens

### Vercel Not Working?
```bash
# Install/Update Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

## 📞 Resources

- **Full Deployment Guide:** See `DEPLOYMENT.md`
- **Main Documentation:** See `README.md`
- **Vercel Docs:** https://vercel.com/docs
- **GitHub Help:** https://docs.github.com

---

## 🎉 You're All Set!

Your premium Royal Chai landing page is ready to impress. Follow the steps above to deploy and submit.

**Good luck with your assignment!** 🍵✨

---

**Tips:**
- Test on multiple devices before submitting
- Make sure all links work
- Check console for errors (F12 → Console)
- Add your personal touch to stand out!
