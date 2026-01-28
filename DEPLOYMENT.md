# 🚀 Complete Deployment Guide

This guide will walk you through deploying your Royal Chai landing page to GitHub and Vercel step-by-step.

## 📋 Prerequisites

Before starting, ensure you have:
- ✅ Git installed on your computer
- ✅ A GitHub account ([Sign up here](https://github.com/join))
- ✅ Your logo file named `logo.png` in the project folder

---

## Part 1: Deploy to GitHub

### Step 1: Initialize Git Repository

Open terminal in your project folder and run:

```bash
# Navigate to your project folder
cd "/home/admin-022/intern project"

# Initialize git repository
git init

# Check current status
git status
```

### Step 2: Create .gitignore File

```bash
# Create .gitignore file
cat > .gitignore << EOL
# OS Files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Logs
*.log

# Temporary files
*.tmp
*.temp

# Node modules (if you add npm later)
node_modules/
EOL
```

### Step 3: Add and Commit Files

```bash
# Add all files to staging
git add .

# Commit with a message
git commit -m "Initial commit: Royal Chai Coming Soon page"

# Check commit was successful
git log --oneline
```

### Step 4: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon in top-right → **"New repository"**
3. Fill in details:
   - **Repository name:** `royal-chai-landing`
   - **Description:** "Premium Coming Soon landing page for Royal Chai"
   - **Visibility:** Public
   - ⚠️ **Do NOT** check "Initialize with README" (we already have one)
4. Click **"Create repository"**

### Step 5: Connect and Push to GitHub

GitHub will show you commands. Use these:

```bash
# Add remote repository
git remote add origin https://github.com/YOUR-USERNAME/royal-chai-landing.git

# Verify remote was added
git remote -v

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** Replace `YOUR-USERNAME` with your actual GitHub username.

If prompted for credentials:
- Username: Your GitHub username
- Password: Use a [Personal Access Token](https://github.com/settings/tokens) (not your regular password)

### ✅ Step 6: Verify on GitHub

Visit `https://github.com/YOUR-USERNAME/royal-chai-landing` to see your code!

---

## Part 2: Deploy to Vercel

### Method A: Deploy via Vercel Website (Easiest)

#### Step 1: Go to Vercel

1. Visit [https://vercel.com](https://vercel.com)
2. Click **"Sign Up"** or **"Log In"**
3. Choose **"Continue with GitHub"** for easy integration

#### Step 2: Import Your Project

1. Click **"Add New..."** → **"Project"**
2. Click **"Import Git Repository"**
3. Find and select `royal-chai-landing`
4. Click **"Import"**

#### Step 3: Configure Project

1. **Project Name:** `royal-chai-landing` (or customize)
2. **Framework Preset:** Leave as "Other"
3. **Root Directory:** `./` (leave as default)
4. **Build Settings:** Leave empty (static site)
5. Click **"Deploy"**

#### Step 4: Wait for Deployment

- Vercel will build and deploy your site (takes ~30 seconds)
- You'll see a success screen with your live URL

#### Step 5: Access Your Live Site

Your site will be live at:
```
https://royal-chai-landing.vercel.app
```

Or a custom URL like:
```
https://royal-chai-landing-yourusername.vercel.app
```

---

### Method B: Deploy via Vercel CLI (Advanced)

#### Step 1: Install Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Or if you don't have npm, install Node.js first:
# Visit: https://nodejs.org/
```

#### Step 2: Login to Vercel

```bash
# Login (will open browser)
vercel login
```

#### Step 3: Deploy

```bash
# Navigate to project folder
cd "/home/admin-022/intern project"

# Deploy to Vercel
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (Choose your account)
# - Link to existing project? No
# - Project name? royal-chai-landing
# - Which directory? ./ (just press Enter)
# - Override settings? No
```

#### Step 4: Production Deployment

```bash
# Deploy to production
vercel --prod
```

Your site is now live! 🎉

---

## Part 3: Deploy to Netlify (Alternative)

### Via Netlify Website

1. Go to [https://app.netlify.com](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **"Deploy with GitHub"**
4. Authorize Netlify to access GitHub
5. Select your `royal-chai-landing` repository
6. Configure:
   - **Branch:** `main`
   - **Build command:** (leave empty)
   - **Publish directory:** (leave empty or use `./`)
7. Click **"Deploy site"**

Your site will be live at:
```
https://random-name-12345.netlify.app
```

### Customize Your Netlify URL

1. Go to **Site settings** → **Domain management**
2. Click **"Options"** → **"Edit site name"**
3. Change to: `royal-chai-landing`
4. Your new URL: `https://royal-chai-landing.netlify.app`

---

## Part 4: Deploy to GitHub Pages (Alternative)

### Step 1: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Scroll to **"Pages"** in left sidebar
4. Under **"Source"**:
   - Branch: `main`
   - Folder: `/root`
5. Click **"Save"**

### Step 2: Wait for Deployment

GitHub will deploy your site (takes 1-2 minutes)

### Step 3: Access Your Site

Your site will be live at:
```
https://YOUR-USERNAME.github.io/royal-chai-landing/
```

---

## 🔄 Updating Your Deployed Site

### After Making Changes

```bash
# Make your changes to files
# Then commit and push:

git add .
git commit -m "Update: describe your changes"
git push origin main
```

**Vercel/Netlify:** Auto-deploys when you push to GitHub
**GitHub Pages:** May take 1-2 minutes to update

---

## 🎨 Custom Domain (Optional)

### For Vercel:

1. Go to your project dashboard
2. Click **"Settings"** → **"Domains"**
3. Add your custom domain
4. Update DNS records as instructed

### For Netlify:

1. Go to **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Follow DNS configuration steps

---

## 📱 Sharing Your Project

After deployment, you'll have:

1. **GitHub Repository:**
   ```
   https://github.com/YOUR-USERNAME/royal-chai-landing
   ```

2. **Live Site (Vercel):**
   ```
   https://royal-chai-landing.vercel.app
   ```

3. **Live Site (Netlify - if used):**
   ```
   https://royal-chai-landing.netlify.app
   ```

4. **Live Site (GitHub Pages - if used):**
   ```
   https://YOUR-USERNAME.github.io/royal-chai-landing/
   ```

---

## ❗ Troubleshooting

### Issue: Git not recognized
**Solution:** Install Git from [git-scm.com](https://git-scm.com)

### Issue: Permission denied (GitHub)
**Solution:** Use Personal Access Token instead of password
- Generate at: https://github.com/settings/tokens
- Select "repo" scope
- Use token as password

### Issue: Vercel CLI not found
**Solution:** Install Node.js first, then Vercel CLI
```bash
# Check Node.js installation
node --version
npm --version

# Install Vercel
npm install -g vercel
```

### Issue: Logo not showing
**Solution:** 
1. Ensure `logo.png` is in root directory
2. Check filename is exact: `logo.png` (case-sensitive)
3. Clear cache and refresh browser

### Issue: Site not updating after push
**Solution:**
- Wait 1-2 minutes
- Check Vercel/Netlify dashboard for build logs
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)

---

## 📞 Need Help?

- **Git Documentation:** [git-scm.com/doc](https://git-scm.com/doc)
- **GitHub Help:** [docs.github.com](https://docs.github.com)
- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Netlify Docs:** [docs.netlify.com](https://docs.netlify.com)

---

## ✅ Deployment Checklist

- [ ] Git repository initialized
- [ ] Code committed to Git
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Vercel/Netlify account created
- [ ] Project deployed
- [ ] Live URL working
- [ ] Logo displays correctly
- [ ] Email signup works
- [ ] Countdown timer running
- [ ] Mobile responsive
- [ ] Social links updated

---

**Congratulations! Your Royal Chai landing page is now live! 🎉**

Share your links:
- 📦 GitHub: `https://github.com/YOUR-USERNAME/royal-chai-landing`
- 🌐 Live Site: `https://royal-chai-landing.vercel.app`
