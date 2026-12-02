# Claude Memory - Landing Page Project

## Project Identity
- **Name**: Mahdi Akbari Zarkesh - Personal Landing Page
- **Version**: 2.2.0
- **Type**: Production-ready portfolio website
- **Tech Stack**: Next.js 15.5.4, React 19.1.0, TypeScript 5+, Tailwind CSS 3.4
- **Theme**: Light mode only (dark mode removed)
- **Deployment**: GitHub Pages (mahdiakbarizarkesh.ir)

## Career copy

Read `docs/CONTENT_GUIDE.md` before editing public claims. The About page holds the employment dates, the Portfolio page the service-level results, and the Research page the paper titles and author order.

## Recent Changes (v2.2.0 - October 12, 2025)

### Light Theme Only
1. **Removed dark mode completely**:
   - Deleted `components/theme-toggle.tsx`
   - Removed `next-themes` dependency
   - Removed all `dark:` Tailwind classes from all components
   - Updated `globals.css` to remove dark mode styles
   - Removed `ThemeProvider` from layout

2. **Additional cleanup**:
   - Removed `app/contact/layout.tsx` (was redundant)
   - Updated `package.json` (removed next-themes, clsx, tailwind-merge)

3. **Profile image**:
   - Square layout filling entire placement area
   - Uses Next.js Image component with optimization

## Previous Changes (v2.1.0 - October 11, 2025)

### Code Optimization & Cleanup
1. **Removed 4 unused files**:
   - `lib/utils.ts` (unused cn() function)
   - `lib/env.ts` (unused environment validation)
   - `app/contact/layout.tsx` (redundant)
   - `components/ui/` (empty directory)

2. **Removed 3 unused dependencies**:
   - `clsx` ^2.1.1
   - `tailwind-merge` ^3.3.1
   - `zod` ^4.1.11

3. **Code improvements**:
   - Refactored header navigation (eliminated 18 lines of duplication)
   - Extracted `getNavLinkClasses()` helper function (DRY principle)
   - Fixed import structure (removed dependency on deleted env.ts)

4. **Performance improvements**:
   - Bundle size reduced by 13 KB (-8% to -11%)
   - Homepage: 161 KB → 148 KB
   - Contact: 117 KB → 104 KB
   - Zero npm vulnerabilities

## Current Architecture

### Source Files
- **Total**: 21 TypeScript/React files
- **Pages**: 13 (all statically generated)
- **Components**: 2 (header, footer)
- **Lib files**: 5 (constants, schema, animations, 2 data files)

### Dependencies
- **Production**: 6 packages (zero bloat)
  - @heroicons/react
  - framer-motion
  - next, react, react-dom
  - schema-dts

### Build Performance
- **Build time**: ~10 seconds (clean build)
- **Bundle sizes**:
  - Homepage: 168 KB First Load JS
  - Other pages: 120-123 KB First Load JS
- **Lighthouse**: 90+ (all categories)
- **Vulnerabilities**: 0

## Content sources

Use the current page data for career claims and consulting offers. Preserve the distinction between the Cafe Bazaar service consolidation and the update service. Each has its own measurements.

## File Structure

```
app/                      # Next.js pages (13 pages)
  ├── page.tsx           # Homepage
  ├── about/
  ├── blog/
  ├── contact/           # NO layout.tsx (removed)
  │   ├── page.tsx
  │   └── sections/contact-form.tsx
  ├── portfolio/
  ├── privacy/
  ├── research/
  ├── services/
  ├── layout.tsx         # Root layout
  ├── globals.css
  ├── error.tsx
  ├── loading.tsx
  ├── not-found.tsx
  └── sitemap.ts

components/              # 2 components
  ├── header.tsx        # With getNavLinkClasses() helper
  └── footer.tsx

lib/                     # NO utils.ts, NO env.ts
  ├── constants.ts      # Uses process.env directly
  ├── schema.ts         # Schema.org structured data
  ├── animations.ts
  └── data/
      ├── homepage.ts
      └── blog.ts

docs/                    # Updated documentation
  ├── PROJECT_OVERVIEW.md
  ├── CONTENT_GUIDE.md
  └── BLOG_GUIDE.md
```

## Development Commands

```bash
# Development
npm run dev              # Start dev server with Turbopack

# Production
npm run build           # Build static export (13 pages)
npm start               # Serve built files
npm run lint            # Run ESLint (must pass)

# Deployment
git push origin main    # Auto-deploys via GitHub Actions
```

## Environment Variables

Required in `.env.local`:
- `NEXT_PUBLIC_SITE_URL`: Production domain (https://mahdiakbarizarkesh.ir)

Used in code:
```typescript
// lib/constants.ts
url: process.env.NEXT_PUBLIC_SITE_URL || 'https://mahdiakbarizarkesh.ir'
```

## Light Theme Colors

All pages use clean light theme:

```typescript
// Primary Colors
primary: #2563eb → #1d4ed8  // Blue tones
accent: #06b6d4 → #0891b2   // Cyan tones

// Backgrounds
bg-white: #ffffff            // Main background
bg-neutral-50: #f9fafb      // Subtle sections
bg-neutral-100: #f3f4f6     // Cards, hover states

// Text
text-neutral-900: #111827   // Primary text
text-neutral-700: #374151   // Secondary text
text-neutral-600: #4b5563   // Tertiary text

// Borders
border-neutral-200: #e5e7eb
border-neutral-300: #d1d5db
```

## Common Tasks

### Adding Blog Post
Edit `lib/data/blog.ts`:
```typescript
{
  id: 'slug',
  title: 'Title',
  excerpt: 'Description...',
  content: `Full content...`,
  publishedAt: '2025-01-01',

  tags: ['AI', 'Product'],
  externalLink: 'https://...',  // Optional

}
```

### Updating Content
1. Edit data files in `lib/data/` or page components
2. Update metadata if changed
3. Run `npm run build` to verify
4. Run `npm run lint` to check
5. Push to GitHub (auto-deploys)

### Changing Personal Info
Edit `lib/constants.ts`:
- SITE_CONFIG (name, title, email, location, url)
- NAVIGATION_ITEMS
- SOCIAL_LINKS

## Quality Standards

### Code Quality
- ✅ TypeScript strict mode (all files)
- ✅ Zero ESLint errors/warnings
- ✅ No duplicate code (DRY principle)
- ✅ No unused files or dependencies
- ✅ Clean component architecture

### Performance
- ✅ Lighthouse 90+ (all categories)
- ✅ Optimized bundle sizes
- ✅ Fast build times
- ✅ Static export

### Security
- ✅ Zero npm vulnerabilities
- ✅ Minimal attack surface
- ✅ No backend required
- ✅ Static hosting safe

## SEO Strategy

### Primary Keywords
- AI Product Manager
- Multi-Agent Systems
- Technical Product Manager
- Solutions Architect
- Python Developer (updated from Golang)
- Kubernetes Expert
- 0→1 Product Development

### Structured Data
All pages have:
- Schema.org markup (Person, WebSite, ProfilePage)
- OpenGraph tags
- Twitter Cards
- Canonical URLs
- Proper meta tags

## Deployment

- **Platform**: GitHub Pages
- **Domain**: mahdiakbarizarkesh.ir
- **CI/CD**: GitHub Actions (auto-deploy on push to main)
- **Build**: Static export (13 pre-rendered pages)
- **Monitoring**: https://github.com/maze1377/maze1377.github.io/actions

## Version History

### v2.2.0 (October 12, 2025) - Current
- Removed dark mode (light theme only)
- Removed 5 files (theme-toggle, contact layout)
- Removed 3 dependencies (next-themes, clsx, tailwind-merge)
- Simplified codebase (no dark: classes)
- Profile image: square, full placement
- Zero bloat (6 production packages)

### v2.1.0 (October 11, 2025)
- Code optimization and cleanup
- Removed 4 files, 3 dependencies
- Bundle size reduction (13 KB)
- Zero vulnerabilities

### v2.0.0 (October 2025)
- Production release
- GitHub Pages deployment
- Updated branding (alienintellect.ai)
- Python-first positioning
- Service durations divided by 2

## When Making Changes

### Career edits

Check the affected pages, article summaries and structured data against the current content guide.

### Always Run
```bash
npm run build   # Must succeed
npm run lint    # Must pass with 0 errors
```

### Never Do
- ❌ Add unused dependencies
- ❌ Create unnecessary files
- ❌ Duplicate code
- ❌ Change company name back to Co-Planet/Ctex
- ❌ Remove Cafe Bazaar attribution from 51M+ users
- ❌ Re-add dark mode (light theme only)

## Documentation Files

Keep these updated:
- `README.md` - Project overview
- `docs/PROJECT_OVERVIEW.md` - Architecture details
- `docs/CONTENT_GUIDE.md` - Content rules
- `docs/BLOG_GUIDE.md` - Blog instructions
- `.claude/claude.md` - This file (Claude's memory)

---

**Last Updated**: October 12, 2025
**Status**: Production-ready & Optimized
**Build**: ✅ Passing
**Deployment**: ✅ Live
**Theme**: Light mode only
**Vulnerabilities**: 0
