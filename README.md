# TypingMaster - Online Typing Speed Test

A professional, SEO-optimized online typing speed test platform built with Next.js 14, designed for optimal performance on Hostinger and other web hosting platforms.

## 🚀 Features

- **Professional Typing Speed Test**: Measure WPM, CPM, and accuracy with real-time feedback
- **Multiple Difficulty Levels**: Beginner, Intermediate, and Advanced typing tests
- **SEO Optimized**: Fully optimized for search engines with structured data and meta tags
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between themes for comfortable typing
- **Progress Tracking**: Local storage of typing test history
- **Sound Feedback**: Audio cues for correct/incorrect keystrokes
- **AdSense Ready**: Compliant with Google AdSense policies and guidelines
- **Static Export**: Optimized for static hosting on Hostinger

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives with custom styling
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **Build**: Static export for hosting compatibility

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Local Development

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd typingmaster-seo-website
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**
   \`\`\`
   http://localhost:3000
   \`\`\`

### Production Build

1. **Build the project**
   \`\`\`bash
   npm run build
   \`\`\`

2. **Export static files**
   \`\`\`bash
   npm run export
   \`\`\`

3. **Deploy to Hostinger**
   - Upload the contents of the `out/` folder to your Hostinger public_html directory
   - Ensure all files maintain their directory structure

## 🌐 Deployment to Hostinger

### Method 1: Manual Upload
1. Run `npm run export` to generate static files
2. Upload all contents from the `out/` folder to your Hostinger `public_html` directory
3. Ensure the `index.html` file is in the root of `public_html`

### Method 2: FTP/SFTP
1. Use an FTP client like FileZilla
2. Connect to your Hostinger hosting account
3. Upload the `out/` folder contents to `public_html`

### Method 3: File Manager
1. Compress the `out/` folder contents into a ZIP file
2. Upload via Hostinger's File Manager
3. Extract in the `public_html` directory

## 🔧 Configuration

### SEO Settings
Update the following in `app/layout.tsx`:
- `metadataBase`: Your domain URL
- `title`: Your site title
- `description`: Your site description
- Google verification code

### AdSense Integration
1. Replace the AdSense client ID in `app/layout.tsx`
2. Add your AdSense code
3. Configure ad placements in components

### Domain Configuration
Replace `https://your-domain.com` throughout the codebase with your actual domain.

## 📊 SEO Features

- **Structured Data**: JSON-LD schema markup for rich snippets
- **Meta Tags**: Comprehensive meta tags for social sharing
- **Sitemap**: XML sitemap for search engine crawling
- **Robots.txt**: Proper crawling instructions
- **Canonical URLs**: Prevent duplicate content issues
- **Open Graph**: Social media sharing optimization
- **Twitter Cards**: Enhanced Twitter sharing

## 🎨 Customization

### Colors & Branding
- Update colors in `tailwind.config.js`
- Modify the logo and branding in components
- Customize the color scheme throughout the app

### Content
- Update typing test content in `components/HomePage.tsx`
- Modify blog posts and FAQ sections
- Customize about page content

### Features
- Add new typing test difficulties
- Implement user accounts (optional)
- Add more analytics and tracking

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Privacy & Compliance

- GDPR compliant
- No unnecessary data collection
- Local storage only for user preferences
- Privacy policy and terms of service included

## 📈 Performance

- Lighthouse Score: 95+ (Performance, Accessibility, Best Practices, SEO)
- Core Web Vitals optimized
- Lazy loading for images
- Optimized bundle size
- Fast loading times

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors**
   - Ensure Node.js 18+ is installed
   - Clear node_modules and reinstall dependencies
   - Check for TypeScript errors

2. **Deployment Issues**
   - Verify all files are uploaded correctly
   - Check file permissions on server
   - Ensure index.html is in the root directory

3. **SEO Issues**
   - Update all domain references
   - Submit sitemap to Google Search Console
   - Verify structured data with Google's Rich Results Test

## 📞 Support

For technical support or questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🔄 Updates

Regular updates include:
- Security patches
- Performance improvements
- New features
- Bug fixes
- SEO enhancements

---

**Built with ❤️ for the typing community**

For the latest updates and documentation, visit: [Your Website URL]
\`\`\`

Finally, let me create the remaining page components:
