# Commercial Real Estate Landing Page

A sleek, modern landing page designed for commercial real estate agents. Features a clean, professional design inspired by Mark Manson's website aesthetic, with easy content management and quick deployment.

## Features

- **📝 Easy Content Editing**: All content managed through a single JSON file - no code changes needed
- **🎨 Professional Design**: Clean, minimal aesthetic with soft blue-gray backgrounds and coral accents
- **📱 Fully Responsive**: Looks great on mobile, tablet, and desktop
- **⚡ Lightning Fast**: Optimized for <3 second load times, 90+ Lighthouse score
- **📧 Email Capture**: Built-in newsletter signup form with Netlify Forms integration
- **♿ Accessible**: WCAG AA compliant with keyboard navigation support
- **🚀 Quick Deploy**: Deploy to Netlify in under 15 minutes

## Sections

1. **Hero Section**: Eye-catching headline with call-to-action
2. **About Section**: Professional bio with photo and credentials
3. **Contact Section**: Phone, email, and address with clickable links
4. **Subscribe Section**: Email collection form for newsletter signups
5. **Footer**: Copyright, license information, and privacy policy

## Project Structure

```
landing-page/
├── index.html              # Main landing page
├── css/
│   ├── main.css           # Core styles and layout
│   └── responsive.css     # Mobile/tablet responsive styles
├── js/
│   ├── main.js            # Page initialization and content loading
│   └── form-handler.js    # Email form validation and submission
├── assets/
│   ├── images/            # Agent photo and icons
│   └── content.json       # Editable content configuration
└── tests/
    ├── e2e/               # End-to-end tests (Playwright)
    └── lighthouse/        # Performance testing config
```

## Quick Start

### 1. Edit Your Content

Open `assets/content.json` and update with your information:

```json
{
  "site": {
    "title": "Your Name | Commercial Real Estate",
    "description": "Your professional description",
    "bgColor": "#e8f4f8",
    "accentColor": "#ff6b6b",
    "textColor": "#1a202c"
  },
  "agent": {
    "name": "Your Full Name",
    "title": "Your Professional Title",
    "photo": "/assets/images/agent-photo.jpg",
    "bio": "Your professional bio...",
    "credentials": ["License #1", "Certification #2"],
    "yearsExperience": 15
  },
  "contact": {
    "phone": "(555) 123-4567",
    "email": "your@email.com",
    "officeAddress": "123 Your Street",
    "city": "Your City",
    "state": "CA",
    "zip": "12345"
  }
}
```

### 2. Add Your Photo

- Replace `assets/images/agent-photo.svg` with your professional headshot
- Recommended size: 800x800 pixels minimum (square format)
- Keep file size under 500KB for best performance
- Supported formats: JPEG, PNG, WebP (WebP preferred for best performance)
- Use [Squoosh.app](https://squoosh.app) to optimize and convert to WebP
- Update the `photo` path in `content.json` to match your filename
- See `assets/images/README.md` for detailed photo preparation guidelines
- **Note:** If no photo is provided, the SVG placeholder displays automatically

### 3. Deploy to Netlify

#### Option A: Drag & Drop (Easiest)

1. Go to [app.netlify.com](https://app.netlify.com)
2. Sign up or log in
3. Drag the `landing-page` folder onto the upload area
4. Wait 30-60 seconds for deployment
5. Your site is live! 🎉

#### Option B: Git-Based Deployment

1. Create a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. Connect to Netlify:
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Build settings: Leave empty (static site, no build needed)
   - Click "Deploy site"

3. Your site deploys automatically on every push!

### 4. Configure Custom Domain (Optional)

1. In Netlify dashboard: Domain settings → Add custom domain
2. Follow DNS instructions to point your domain to Netlify
3. HTTPS is automatically enabled

### 5. Enable Form Notifications

1. In Netlify dashboard: Forms → Settings
2. Enable "Form notifications"
3. Add your email to receive notifications when someone subscribes

## Deployment Checklist

Before going live:

- [ ] Updated `content.json` with your real information
- [ ] Added your professional photo (optimized, under 500KB)
- [ ] Tested on mobile and desktop
- [ ] All contact links work (phone, email)
- [ ] Email form submits successfully
- [ ] Lighthouse score is 90+ (run in Chrome DevTools)
- [ ] Ran accessibility audit (axe DevTools browser extension)
- [ ] Proofread all text for typos
- [ ] Privacy policy linked (if required in your jurisdiction)

## Customization Guide

### Change Colors

Edit `assets/content.json`:

```json
"site": {
  "bgColor": "#e8f4f8",      // Page background
  "accentColor": "#ff6b6b",  // Buttons and highlights
  "textColor": "#1a202c"     // Main text
}
```

Use [Coolors.co](https://coolors.co) to find color palettes.

### Customize About Section

The About section displays your professional profile with:

**Photo Display:**
- Mobile: 200px circular photo
- Tablet: 250px with enhanced hover effects
- Desktop: 300px with scale animation

**Bio Layout:**
- Centered text with generous line spacing
- Max width: 700px (tablet), 800px (desktop)
- Larger font size on desktop for readability

**Credentials:**
- Mobile: Vertical list with checkmarks
- Tablet: 2-column grid layout
- Desktop: 3-column grid for optimal space usage

**Customization Tips:**
- Keep bio to 100-200 words for best readability
- Limit credentials to 3-6 items (3 displays best on desktop)
- Use professional, recent headshot (updated within 2 years)
- Bio appears on page load with smooth fade-in animation

### Change Layout

The CSS uses a mobile-first approach:

- Edit `css/main.css` for desktop styles
- Edit `css/responsive.css` for mobile/tablet adjustments
- Breakpoints: 768px (tablet), 1024px (desktop)

### Add Social Media

Add to `content.json` under `contact`:

```json
"contact": {
  "phone": "(555) 123-4567",
  "email": "your@email.com",
  "linkedIn": "https://linkedin.com/in/yourname",
  "facebook": "https://facebook.com/yourname",
  "instagram": "https://instagram.com/yourname"
}
```

Icons will automatically appear for any social links added.

## Performance Targets

- **Page Load**: <3 seconds on 3G
- **First Contentful Paint**: <1.5 seconds
- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices, SEO)
- **Total Page Size**: <200KB

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile Safari (iOS 13+)
- Chrome Android (last 2 versions)

## Troubleshooting

### Changes Not Showing

1. Clear browser cache: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. Wait 1-2 minutes for Netlify deployment
3. Check Netlify deploy log for errors

### Form Not Working

1. Verify Netlify Forms is enabled (Site settings → Forms)
2. Check that form has `data-netlify="true"` attribute
3. Test with a real email address
4. Check Netlify Forms dashboard for submissions

### Site Looks Broken

1. Validate JSON at [JSONLint.com](https://jsonlint.com)
2. Common errors:
   - Missing comma after a value
   - Using curly quotes instead of straight quotes
   - Missing closing bracket `}`
3. Restore from Git history if needed

### Slow Loading

1. Optimize images (keep under 500KB each)
2. Use [Squoosh.app](https://squoosh.app) or [TinyPNG.com](https://tinypng.com)
3. Run Lighthouse audit to identify issues
4. Check image formats (WebP is best)

## Documentation

- **Full Specification**: See `/specs/master/spec.md`
- **Implementation Plan**: See `/specs/master/plan.md`
- **Design Reference**: See `/specs/master/visual-design-reference.md`
- **User Guide**: See `/specs/master/quickstart.md`
- **Task Breakdown**: See `/specs/master/tasks.md`

## Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Grid + Flexbox layout, custom properties
- **JavaScript ES6+**: Vanilla JS (no frameworks)
- **Netlify Forms**: Email collection
- **Netlify Hosting**: CDN, HTTPS, deployments

## License

This project is created for commercial real estate agent landing pages. Modify freely for your needs.

## Support

For issues or questions:

1. Check `/specs/master/quickstart.md` for detailed guides
2. Validate your JSON at [JSONLint.com](https://jsonlint.com)
3. Test with Lighthouse in Chrome DevTools
4. Check Netlify documentation at [docs.netlify.com](https://docs.netlify.com)

---

**Built with**: Modern web standards and best practices  
**Design Inspiration**: Mark Manson's clean, minimal aesthetic  
**Target Audience**: Commercial real estate professionals  
**Last Updated**: October 31, 2025
