# Mahdi Akbari Zarkesh - Personal Landing Page

A modern, production-ready personal landing page built with Next.js 15, TypeScript, and Tailwind CSS. Optimized for SEO, accessibility, and performance with a clean, professional light theme design.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your NEXT_PUBLIC_SITE_URL

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Features

### Design & UX
- ✨ Modern glassmorphism UI with clean light theme
- 📱 Fully responsive (mobile-first design)
- 🎭 Smooth Framer Motion animations
- ♿ WCAG 2.2 AA accessible
- 🎨 Professional color scheme with primary (blue) and accent (cyan) tones

### Performance & SEO
- ⚡ Core Web Vitals optimized (90+ score)
- 🔍 SEO optimized with proper metadata, canonical URLs, and OpenGraph tags
- 🗺️ Dynamic sitemap generation
- 📊 Structured data (Schema.org Person, WebSite, ProfilePage)
- 🚀 Static page generation for optimal performance

### Security
- 🔒 Client-side form validation
- 📧 Mailto contact form (no server-side processing)
- 🛡️ Static export (minimal attack surface)
- ✅ Zero npm vulnerabilities

### Content Sections
- 🏠 Hero with professional introduction
- 📊 Proven track record highlights (10K+ RPS, 51M+ users, +7 years)
- 💼 Technical expertise (6 optimized categories)
- 🔗 "Learn & Connect" section (Telegram channel, Blog)
- 📁 Portfolio with case studies
- 📝 Blog & Articles section
- 🔬 Academic research publications
- 🎯 Services & consulting offerings
- 📧 Contact form (opens email client)

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.4 (App Router, Static Export)
- **Language**: TypeScript 5+ (strict mode)
- **UI**: React 19.1.0
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 12.23.22
- **Icons**: Heroicons 2.2.0
- **Structured Data**: schema-dts 1.1.5
- **Deployment**: GitHub Pages + GitHub Actions
- **Container**: Docker (multi-stage build)

## 📁 Project Structure

```
├── app/                      # Next.js app directory
│   ├── page.tsx             # Homepage
│   ├── about/               # About page
│   ├── portfolio/           # Portfolio/case studies
│   ├── blog/                # Blog & articles
│   ├── research/            # Academic research
│   ├── services/            # Services & consulting
│   ├── contact/             # Contact page & form
│   ├── privacy/             # Privacy policy
│   ├── layout.tsx           # Root layout with SEO
│   ├── sitemap.ts           # Dynamic sitemap
│   ├── error.tsx            # Error boundary
│   ├── loading.tsx          # Loading state
│   ├── not-found.tsx        # 404 page
│   └── globals.css          # Global styles + dark mode
├── components/              # React components
│   ├── header.tsx           # Site header & navigation
│   └── footer.tsx           # Site footer
├── lib/                     # Utilities and data
│   ├── data/                # Content data
│   │   ├── homepage.ts      # Homepage data
│   │   └── blog.ts          # Blog posts
│   ├── constants.ts         # Site constants
│   ├── schema.ts            # Schema.org markup
│   └── animations.ts        # Framer Motion configs
├── public/                  # Static assets
│   ├── images/              # Images
│   ├── robots.txt           # Robots.txt
│   ├── CNAME                # Custom domain
│   └── .nojekyll            # GitHub Pages config
└── docs/                    # Documentation
```

**Total Source Files**: 21 TypeScript/React files
**Dependencies**: 6 production packages (zero bloat)
**Bundle Size**: ~148 KB First Load JS (homepage)

## 📝 Content Management

### Add Your Information

1. **Profile Photo**: Add `public/images/profile.jpg` (square, 800x800px recommended)
2. **Personal Info**: Edit `lib/constants.ts`
3. **Homepage Content**: Edit `lib/data/homepage.ts`
4. **Blog Posts**: Edit `lib/data/blog.ts`
5. **Environment**: Copy `.env.example` to `.env.local` and configure

### Add Blog Posts

Edit `lib/data/blog.ts`:

```typescript
export const BLOG_POSTS: readonly BlogPost[] = [
  {
    id: 'your-post-slug',
    title: 'Your Post Title',
    excerpt: 'Brief description...',
    content: `Full markdown content...`,
    publishedAt: '2024-01-01',
    readTime: '5 min read',
    tags: ['AI', 'Product Management'],
    externalLink: 'https://linkedin.com/...',  // Optional
    platform: 'LinkedIn',  // Optional: 'LinkedIn' | 'Medium' | 'Blog'
  },
];
```

## 🚀 Deployment

### GitHub Pages (Current Setup) - **READY TO DEPLOY!**

Your site is configured for GitHub Pages with automated deployment:

```bash
# 1. Test build
npm run build

# 2. Push to GitHub
git push origin main

# 3. Monitor deployment
# Visit: https://github.com/maze1377/maze1377.github.io/actions
```

**Complete setup instructions**: See `DEPLOYMENT.md`

**Key features**:
- ✅ Automated builds with GitHub Actions
- ✅ Custom domain support (mahdiakbarizarkesh.ir)
- ✅ Docker configuration included
- ✅ Mailto contact form (no backend needed)
- ✅ Static export optimized for performance

### Alternative: Vercel

For server-side features (if needed):

```bash
vercel
```

### Environment Variables

Required:
- `NEXT_PUBLIC_SITE_URL`: Your production domain (e.g., `https://mahdiakbarizarkesh.ir`)

## 📊 SEO Features

- ✅ Proper meta tags on all pages
- ✅ Canonical URLs configured
- ✅ OpenGraph tags for social sharing
- ✅ Twitter Card support
- ✅ Structured data (JSON-LD)
- ✅ Sitemap generation
- ✅ Robots.txt
- ✅ Mobile viewport configuration

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette:

**Light Theme Colors** (Current):
- **Primary**: Blue tones (#2563eb → #1d4ed8)
- **Accent**: Cyan tones (#06b6d4 → #0891b2)
- **Neutral**: Grays for text and borders
- **Background**: White with subtle neutral tones

### Animations

Edit `lib/animations.ts` to customize Framer Motion animations.

### Layout

Edit `app/globals.css` to modify the gradient background or global styles.

## 📚 Documentation

- **`README.md`** - This file (project overview & quick start)
- **`DEPLOYMENT.md`** - GitHub Pages deployment guide
- **`BROWSER_COMPATIBILITY.md`** - Browser support details (>99% coverage)
- **`Dockerfile`** - Docker containerization

### `/docs` Folder
- `PROJECT_OVERVIEW.md` - Project architecture & features
- `CONTENT_GUIDE.md` - Content management guidelines
- `BLOG_GUIDE.md` - Blog post creation guide

## 🧪 Testing

```bash
# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server (after build)
npm start
```

## 📈 Performance

- **Build Time**: ~10 seconds (clean build)
- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices, SEO)
- **Bundle Size**:
  - Homepage: ~168 KB First Load JS
  - Other pages: ~120-123 KB First Load JS
- **Static Pages**: All 13 pages pre-rendered at build time
- **Deployment**: 2-5 minutes via GitHub Actions
- **Dependencies**: 6 production packages (optimized)

## 🧹 Code Quality

- ✅ **Zero npm vulnerabilities**
- ✅ **No duplicate code** (DRY principle applied)
- ✅ **No unused files or dependencies**
- ✅ **TypeScript strict mode**
- ✅ **ESLint with Next.js rules**
- ✅ **Clean component architecture**
- ✅ **Optimized bundle sizes**

## 🆕 What's New (v2.2.0 - October 12, 2025)

### Light Theme Only
- 🎨 **Single Theme**: Removed dark mode for simplified, clean light theme
- 🧹 **Code Cleanup**: Removed 5 unused files (theme-toggle, contact layout, etc.)
- 📦 **Dependencies**: Removed next-themes, clsx, tailwind-merge (now 6 packages)
- ♻️ **Simplified Codebase**: All dark: classes removed from components
- 🖼️ **Profile Image**: Square layout filling entire placement area
- ✅ **Zero Bloat**: Minimal dependencies, maximum performance

### Previous (v2.1.0 - October 11, 2025)
- 🧹 **Code Cleanup**: Removed 4 unused files and 3 unused dependencies
- 📦 **Bundle Reduction**: 13 KB reduction in main bundle sizes
- ♻️ **Refactored Header**: Eliminated navigation link duplication (DRY principle)
- 🔒 **Security**: Zero npm vulnerabilities

### Previous Updates (v2.0.0)
- 🚀 **GitHub Pages Deployment**: Automated CI/CD with GitHub Actions
- 📧 **Mailto Contact Form**: Opens email client (perfect for static hosting)
- 🎨 **Enhanced Mobile UX**: Better typography, navigation, and gradients
- 🏷️ **Updated Branding**: "Technical Product Manager, AI | Solutions Architect"
- 📊 **Experience**: Changed to "+7 Years" (ongoing growth)
- 💼 **Role Update**: "Solutions Architect" (business-focused)
- ✨ **Smooth Gradients**: Each section visually distinct with blue tints
- 🔗 **"Learn & Connect"**: New section with Telegram channel and Blog
- 📱 **React 19 Compatible**: Updated to React 19.1.0
- 🐳 **Docker Support**: Multi-stage containerized builds

### Professional Bio Rewrite
Achievement-first structure emphasizing proven track record, 51M+ users impact, and consistent delivery for startups and growth-stage companies.

## 🤝 Contributing

This is a personal portfolio project. Feel free to use it as a template for your own site!

## 📄 License

MIT License - Feel free to use this template for your own portfolio.

---

**Version**: 2.2.0
**Last Updated**: October 12, 2025
**Built with**: Next.js 15, React 19, TypeScript 5+, Tailwind CSS 3.4
**Deployed on**: GitHub Pages
**Domain**: https://mahdiakbarizarkesh.ir
