# 🍵 Royal Chai - Coming Soon Landing Page

A premium "Coming Soon" landing page for Royal Chai - a luxury instant chai tea premix brand inspired by royal Indian households.

![Royal Chai](https://img.shields.io/badge/Status-Coming%20Soon-gold?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Mobile-Responsive-blue?style=for-the-badge)

## 🎨 Design Choices

**Elegant Royal Aesthetic:** The design employs a sophisticated color palette of deep browns (#3E2723), royal gold (#D4AF37), and cream tones to evoke the richness and heritage of royal Indian traditions. The Playfair Display serif font for headings adds timeless elegance, while Poppins ensures modern readability.

**Interactive Engagement:** A live countdown timer creates urgency, floating golden particles add subtle luxury, and smooth hover animations on all interactive elements enhance user experience. The email signup form features real-time validation and celebratory feedback to encourage conversions.

**Mobile-First Responsiveness:** The layout gracefully adapts across all devices with flexible typography (clamp() functions), stacked form elements on mobile, and optimized spacing that maintains visual hierarchy and brand sophistication on any screen size.

## ✨ Features

- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ⏰ **Live Countdown Timer** - Dynamic countdown to launch date
- 📧 **Email Signup Form** - With validation and success/error messages
- 🎭 **Smooth Animations** - Fade-in effects and hover interactions
- ✨ **Particle Effects** - Floating golden particles for premium feel
- 🎨 **Royal Design** - Gold, brown, and cream color palette
- 🔗 **Social Media Links** - Facebook, Instagram, Twitter, LinkedIn, YouTube
- ♿ **Accessible** - Semantic HTML and ARIA labels
- 🎯 **SEO Optimized** - Meta tags and proper structure

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, animations, gradients, backdrop filters
- **Vanilla JavaScript** - No frameworks, pure JS for optimal performance
- **Font Awesome** - Social media icons
- **Google Fonts** - Playfair Display & Poppins

## 📁 Project Structure

```
intern-project/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # JavaScript functionality
├── logo.png            # Brand logo (to be added)
├── README.md           # Project documentation
├── DEPLOYMENT.md       # Deployment instructions
└── .gitignore          # Git ignore file
```

## 🚀 Local Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd intern-project
   ```

2. **Add your logo**
   - Place your `logo.png` file in the root directory
   - Or update the logo path in `index.html` (line 24)

3. **Open in browser**
   ```bash
   # Simple way - just open the file
   open index.html
   
   # Or use a local server (recommended)
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

## 📝 Customization

### Update Launch Date
Edit `script.js` line 36:
```javascript
launchDate.setDate(launchDate.getDate() + 30); // Change 30 to your desired days
```

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --royal-gold: #D4AF37;
    --deep-brown: #3E2723;
    --cream: #FFF8DC;
    /* Add your custom colors */
}
```

### Update Social Media Links
Edit `index.html` social section (lines 115-137):
```html
<a href="https://facebook.com/yourpage" class="social-link">
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)
See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

Quick deploy:
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
1. Push code to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repo
5. Deploy!

### Deploy to GitHub Pages
1. Go to repository Settings → Pages
2. Select branch `main` and folder `/root`
3. Save and wait for deployment
4. Access at `https://yourusername.github.io/repo-name`

## 📊 Performance

- ⚡ Fast load times (< 1s)
- 🎯 Optimized animations
- 📦 No heavy dependencies
- 🖼️ Lazy loading ready

## 🔧 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📄 License

This project is created for the Royal Chai internship assignment.

## 👨‍💻 Author

Created with ❤️ for Royal Chai

---

**Note:** Replace `logo.png` with your actual logo file. The page includes a fallback placeholder if the logo is not found.

## 🎁 Easter Eggs

Try the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A 😉
