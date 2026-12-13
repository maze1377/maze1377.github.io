# Project Overview

## Mahdi Akbari Zarkesh - Personal Landing Page

A production-ready, modern personal landing page showcasing professional expertise in AI product management, solutions architecture, and software engineering.

---

## Key Information

### Personal Details
- **Name**: Mahdi Akbari Zarkesh (also known as Mahdi Akbari)
- **Most recent role**: Technical Product Manager, AI at Alien Intellect (July 2025 to December 2026)
- **LinkedIn**: https://www.linkedin.com/in/mahdiakbarizarkesh/
- **GitHub**: https://github.com/maze1377
- **Telegram**: https://t.me/mahdi_akbari_zarkesh
- **Email**: m_akbarizarkesh@yahoo.com
- **Location**: Tehran, Iran

### Professional background

The [content guide](./CONTENT_GUIDE.md) records Mahdi's confirmed career facts. The About page holds the employment timeline. The Portfolio page describes the Cafe Bazaar services and his work on OKTAI at Alien Intellect. The Research page lists the publications and degrees.

## Educational Background

### Master's Degree
- **University**: Sharif University of Technology
- **Thesis**: Blockchain and Healthcare (IoT)
- **Focus**: Distributed Systems & Cloud Computing

### Bachelor's Degree
- **University**: Ferdowsi University of Mashhad
- **Achievement**: **#1 out of 200 students** in Computer Engineering
- **Thesis**: Cost-Efficient Kubernetes Autoscaling
- **Recognition**: National Elite Foundation member
- **Activities**: Teaching Assistant & Ferdowsi LUG Community Organizer

---

## Technology Stack

### AI & Modern Stack
- Multi-Agent Systems Architecture
- Prompt and Context Engineering
- RAG (Retrieval Augmented Generation)
- Agentic AI Workflows & MCP
- Function Calling & Structured Outputs
- AI Agent Evaluation
- LangGraph and Claude Agent SDK

### Software Engineering
- Python
- Go
- Django
- Microservices & Distributed Systems
- gRPC & REST APIs
- System Design & Architecture

### Infrastructure & DevOps
- Kubernetes Orchestration
- Docker Containerization
- GitLab CI/CD / GitHub Actions
- Prometheus & Grafana
- Google Cloud Platform
- AWS Services

### Databases
- PostgreSQL
- Redis

### Product Management
- Technical Product Management
- 0→1 Product Development
- Private beta releases and user feedback
- Cross-Functional Team Leadership
- Team Building & Mentorship
- Process Standardization
- Scrum, Kanban & Agile
- KPI & OKR Development

---

## Site Purpose

This landing page serves as:
1. **Professional Portfolio** - Showcasing real-world impact with measurable results
2. **Personal Brand** - Engineering manager and hands-on technical lead
3. **Lead Generation** - Consulting and full-time opportunities
4. **Expertise Demonstration** - Technical and product leadership capabilities
5. **Academic Credentials** - Published research and top-tier education

---

## Target Audience

1. **Startups** seeking 0→1 product leadership
2. **Growth-stage companies** needing scalability expertise
3. **AI companies** building multi-agent systems
4. **Recruiters** for engineering manager, technical lead and senior engineering roles
5. **Search engines** for professional discovery and SEO

---

## Site Sections

### 1. Home (`/`)
- Hero with professional introduction and photo
- Selected work (6 cards, each linking to its case study)
- Technical expertise (6 categories, each linking to its case studies)
- Call-to-actions

### 2. About (`/about`)
- Employment timeline (each role lists its case studies)
- Academic background
- Key achievements
- Philosophy & approach
- Beyond technology

### 3. Portfolio (`/portfolio`)
- 12 case studies with measurable impact, each linking to its skills, related case studies and article
- Technologies used
- Results and metrics
- From alienintellect.ai and Cafe Bazaar

### 4. Services (`/services`)
- Full-time engineering roles
- Short reviews of backend architecture and agent evaluations
- Case studies behind each role

### 5. Research (`/research`)
- Three academic publications
- Springer, Scientia Iranica, IEEE
- Talks and teaching
- Academic background and honors (National Elite Foundation)
- Certifications and languages

### 6. Blog (`/blog`)
- Technical articles and insights
- LinkedIn post integration
- Persian and English content
- External links supported

### 7. Contact (`/contact`)
- Mailto form (static-friendly)
- Social media links
- Professional contact information

### 8. Privacy (`/privacy`)
- Privacy policy
- Data handling
- User rights

---

## Technical Stack

### Framework & Language
- **Next.js**: 15.5.4 with App Router
- **React**: 19.1.0
- **TypeScript**: 5+ (strict mode)
- **Node.js**: 20+

### Styling & UI
- **Tailwind CSS**: 3.4.1
- **Heroicons**: 2.2.0 (icons)

### Tools & Schema
- **schema-dts**: 1.1.5 (structured data types)
- **Lightning CSS**: Latest (optimization)

### Deployment
- **GitHub Pages**: Automated via GitHub Actions
- **Custom Domain**: mahdiakbarizarkesh.ir
- **Static Export**: Full SSG
- **Docker**: Multi-stage build support

---

## Key Features

### Design & UX
- ✅ Modern glassmorphism UI with clean light theme
- ✅ Fully responsive (mobile-first)
- ✅ Accessibility (WCAG 2.2 AA)

### Performance
- ✅ 125 kB first-load JS on the homepage, 120 kB on other pages (Next build report, 13 Dec 2026)
- ✅ Static generation (32 pages)
- ✅ Optimized bundles (zero bloat)
- ✅ Fast build times (~10s clean build)
- ✅ Core Web Vitals optimized

### SEO
- ✅ Schema.org structured data
- ✅ Dynamic sitemap generation
- ✅ OpenGraph metadata
- ✅ Twitter Cards
- ✅ Canonical URLs
- ✅ Proper heading hierarchy

### Security
- ✅ Zero npm vulnerabilities
- ✅ Static export (minimal attack surface)
- ✅ Mailto contact form (no backend)
- ✅ TypeScript strict mode
- ✅ No unused dependencies

### Browser Support
- ✅ Chrome 64+
- ✅ Edge 79+
- ✅ Firefox 100+
- ✅ Safari 13+
- ✅ >99% global coverage

---

## File Structure

```
├── app/                          # Next.js pages
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── about/page.tsx            # About page
│   ├── portfolio/page.tsx        # Portfolio (renders lib/data/case-studies.ts)
│   ├── services/page.tsx         # Services
│   ├── research/page.tsx         # Research, talks and teaching
│   ├── blog/page.tsx             # Blog
│   ├── contact/                  # Contact (mailto)
│   │   ├── page.tsx
│   │   └── sections/
│   │       └── contact-form.tsx
│   ├── privacy/page.tsx          # Privacy policy
│   ├── error.tsx                 # Error page
│   ├── not-found.tsx             # 404 page
│   └── sitemap.ts                # Dynamic sitemap
├── components/                   # React components
│   ├── header.tsx                # Navigation
│   ├── footer.tsx                # Footer
│   └── case-study-links.tsx      # One labelled line of case-study links
├── lib/                          # Utilities & data
│   ├── constants.ts              # Site config
│   ├── schema.ts                 # Schema.org structured data
│   └── data/
│       ├── homepage.ts           # Homepage content (highlights, skill categories)
│       ├── case-studies.ts        # The case studies and their links
│       ├── talks.ts               # Talks and teaching
│       └── blog.ts               # Blog posts
├── public/                       # Static assets
│   ├── images/
│   ├── .nojekyll                 # GitHub Pages
│   ├── CNAME                     # Custom domain
│   └── robots.txt                # SEO
├── docs/                         # Documentation
│   ├── CONTENT_GUIDE.md          # Content guidelines
│   ├── BLOG_GUIDE.md             # Blogging instructions
│   └── PROJECT_OVERVIEW.md       # This file
└── Configuration
    ├── next.config.ts            # Next.js config
    ├── tailwind.config.ts        # Tailwind config
    ├── tsconfig.json             # TypeScript config
    ├── package.json              # Dependencies
    ├── .env.example              # Environment template
    ├── Dockerfile                # Docker build
    └── .github/workflows/        # CI/CD
        └── deploy.yml
```

---

## Development Workflow

### Local Development
```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with NEXT_PUBLIC_SITE_URL

# Run dev server
npm run dev
```

### Content Updates
1. Edit `lib/data/homepage.ts` or `lib/data/blog.ts`
2. Update page components as needed
3. Update `lib/schema.ts` if changing structured data
4. Test with `npm run dev`
5. Build with `npm run build`
6. Verify with `npm run lint`

### Deployment
```bash
# Push to GitHub
git add .
git commit -m "Update content"
git push origin main

# GitHub Actions auto-deploys to Pages
# Monitor: https://github.com/maze1377/maze1377.github.io/actions
```

---

## Quality Assurance

### Code Quality
- ✅ TypeScript strict mode (100% coverage)
- ✅ ESLint (0 errors, 0 warnings)
- ✅ No console logs in production
- ✅ Proper error handling

### Performance
- ✅ Lighthouse score: 90+ (all categories)
- ✅ Bundle size optimized
- ✅ Static export for speed
- ✅ Efficient animations

### Accessibility
- ✅ WCAG 2.1 AA compliant
- ✅ Semantic HTML
- ✅ ARIA labels where needed
- ✅ Keyboard navigation
- ✅ Color contrast verified

### SEO
- ✅ All pages have metadata
- ✅ Sitemap generated
- ✅ Structured data valid
- ✅ Mobile-friendly
- ✅ Fast loading

---

## Maintenance

### Regular Updates
- **Monthly**: Add blog posts (1-2/month)
- **Quarterly**: Review and update metrics
- **Annually**: Major content refresh

### When to Update
1. Job change → Update timeline, current role
2. New project → Add to portfolio
3. New publication → Add to research page
4. New skills → Update expertise sections
5. Contact info → Update constants.ts

### Quality Checks
- [ ] Run `npm run build` - Must succeed
- [ ] Run `npm run lint` - Must pass
- [ ] Check mobile responsive
- [ ] Verify all links work
- [ ] Test contact form mailto
- [ ] Check Lighthouse scores

---

## Documentation

### Essential Docs
- **README.md** - Project setup & quick start
- **DEPLOYMENT.md** - GitHub Pages deployment guide
- **BROWSER_COMPATIBILITY.md** - Browser support (>99%)
- **docs/CONTENT_GUIDE.md** - Content management rules
- **docs/BLOG_GUIDE.md** - Blog post creation
- **docs/PROJECT_OVERVIEW.md** - This file

---

## Version History

### v2.2.0 - Light Theme Only (October 12, 2025)
- 🎨 **Removed dark mode** (simplified to clean light theme only)
- 🧹 **Removed 5 additional files** (theme-toggle.tsx, contact/layout.tsx restored)
- 📦 **Removed next-themes** (now 6 production dependencies)
- ♻️ **Simplified all components** (removed all dark: classes)
- 🖼️ **Updated profile image** (square layout, full placement)
- ✅ **Zero bloat** (minimal dependencies, maximum performance)

### v2.1.0 - Code Optimization (October 11, 2025)
- 🧹 **Removed 4 unused files** (lib/utils.ts, lib/env.ts, etc.)
- 📦 **Removed 3 unused dependencies** (clsx, tailwind-merge, zod)
- ♻️ **Refactored header component** (eliminated navigation link duplication)
- 📊 **Bundle size reduction** (13 KB reduction)
- ✅ **Zero vulnerabilities** (clean npm audit)

### v2.0.0 - Production (October 2025)
- ✅ Clean, simple codebase
- ✅ All unnecessary files removed
- ✅ Updated with accurate information
- ✅ alienintellect.ai company name
- ✅ Go and Python language stack
- ✅ Top 1% academic positioning
- ✅ Correct university attributions
- ✅ Updated service durations
- ✅ Browser compatibility verified
- ✅ Production-ready documentation

---

**Version**: 2.2.0
**Last Updated**: October 12, 2025
**Build Status**: ✅ Production-ready & Optimized
**Deployment**: GitHub Pages (mahdiakbarizarkesh.ir)
**Stack**: Next.js 15.5.4 | React 19.1.0 | TypeScript 5+ | Tailwind CSS 3.4
**Source Files**: 21 TypeScript/React files
**Dependencies**: 6 production packages (zero bloat)
**Bundle Size**: 168 KB (homepage), 120-123 KB (other pages)
**Theme**: Light mode only
