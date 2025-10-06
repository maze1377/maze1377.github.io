# Technical Architecture

## Technology Stack

### Framework & Core
- **Next.js 15.5.4** - React framework with App Router
- **React 19** - Latest React with server components
- **TypeScript** - Strict mode enabled
- **Tailwind CSS 3.4.0** - Utility-first CSS framework

### Build & Development
- **Turbopack** - Next.js build tool (faster than Webpack)
- **ESLint** - Code linting with Next.js config
- **PostCSS** - CSS processing

### Additional Libraries
- **Framer Motion** - Animation library for smooth transitions
- **next-themes** - Dark mode support
- **@heroicons/react** - Icon library
- **schema-dts** - TypeScript types for Schema.org

## Project Structure

```
/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with metadata & structured data
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── portfolio/         # Portfolio & case studies
│   ├── services/          # Services & consulting
│   ├── research/          # Academic research
│   ├── contact/           # Contact page
│   ├── sitemap.ts         # Dynamic sitemap generation
│   ├── error.tsx          # Error boundary
│   ├── loading.tsx        # Loading state
│   ├── not-found.tsx      # 404 page
│   └── globals.css        # Global styles
│
├── components/            # Reusable React components
│   ├── header.tsx         # Navigation header
│   ├── footer.tsx         # Site footer
│   └── theme-toggle.tsx   # Dark/light mode toggle
│
├── lib/                   # Utility functions & data
│   ├── constants.ts       # Site-wide constants (SINGLE SOURCE OF TRUTH)
│   ├── schema.ts          # Schema.org structured data generators
│   ├── animations.ts      # Framer Motion animation variants
│   ├── utils.ts           # Utility functions
│   └── data/
│       └── homepage.ts    # Homepage data (highlights, skills)
│
├── public/                # Static assets
│   ├── robots.txt         # Search engine directives
│   └── images/            # Image assets
│       ├── profile.jpg
│       ├── og-image.jpg
│       └── twitter-card.jpg
│
└── docs/                  # Documentation for AI assistants
    ├── PROJECT_OVERVIEW.md
    ├── ARCHITECTURE.md
    ├── CONTENT_GUIDE.md
    ├── DEVELOPMENT_GUIDE.md
    └── AI_ASSISTANT_GUIDE.md
```

## Key Files Explained

### `/lib/constants.ts` - SINGLE SOURCE OF TRUTH
Contains all site-wide constants:
- Site URL, name, title
- Email and contact information
- Social media links (LinkedIn, GitHub, Twitter)

**IMPORTANT**: When updating personal information, ALWAYS update this file first, then propagate changes.

### `/lib/schema.ts` - Structured Data
Generates Schema.org JSON-LD for SEO:
- `getPersonSchema()` - Person entity
- `getWebSiteSchema()` - Website entity
- `getProfilePageSchema()` - Profile page entity

These are injected in `app/layout.tsx` for search engine understanding.

### `/lib/data/homepage.ts` - Homepage Data
Contains:
- `HIGHLIGHTS` - 4 key metrics displayed prominently
- `SKILL_CATEGORIES` - 6 skill categories with specific skills

### `/app/layout.tsx` - Root Layout
Critical file containing:
- Metadata for SEO (title, description, keywords)
- OpenGraph tags for social sharing
- Twitter Card tags
- Robots directives for Google
- Structured data injection
- Theme provider
- Header and Footer

### Page Components
Each page in `/app/**/page.tsx` follows this pattern:
1. Export `metadata` object for SEO
2. Define TypeScript interfaces for data types
3. Define data arrays (case studies, services, timeline, etc.)
4. Export default React component with JSX

## Styling Architecture

### Tailwind Configuration (`tailwind.config.ts`)
Custom design system with:
- **Primary Colors**: Blue shades (50-950)
- **Accent Colors**: Purple shades (50-950)
- **Neutral Colors**: Gray shades (50-950)
- **Custom Classes**: `.glass`, `.gradient-text`, `.container-custom`, `.section`

### Global Styles (`app/globals.css`)
Contains:
- CSS custom properties for colors
- Dark mode variables
- Utility classes (glass effect, gradient text)
- Container and section spacing
- Smooth scroll behavior

### Dark Mode
Implemented using `next-themes`:
- System preference detection
- Manual toggle via `theme-toggle.tsx`
- CSS variables swap on theme change
- Tailwind `dark:` variants for all components

## Animation System (`lib/animations.ts`)
Framer Motion variants for consistent animations:
- `fadeInUp` - Element slides up with fade in
- `stagger` - Children animate in sequence
- `floatingAnimation` - Floating icons effect
- `floatingTransition` - Smooth floating motion

## SEO & Crawlability

### Metadata Strategy
1. **Page-level metadata** in each `page.tsx`
2. **OpenGraph tags** for social media previews
3. **Twitter Cards** for Twitter sharing
4. **Canonical URLs** to prevent duplicate content
5. **Robots directives** for crawler instructions

### Structured Data (JSON-LD)
Implemented in `lib/schema.ts` and injected in `layout.tsx`:
- Person schema with job title, education, skills
- Website schema with description
- ProfilePage schema with dates

### robots.txt
Located in `/public/robots.txt`:
- Allows all major search engines (Google, Bing)
- **ALLOWS AI scrapers** (GPTBot, Claude, ChatGPT, CCBot)
- Disallows `/api/`, `/_next/static/`, `/_next/image/`
- Sitemap reference

### Sitemap (`app/sitemap.ts`)
Dynamic sitemap generation with:
- All main routes
- Priority levels
- Change frequency
- Last modified dates

## Build Output

Production build creates:
- **164 kB** total bundle size (excellent)
- **All 11 routes** statically generated (○ Static)
- No dynamic routes requiring server
- Optimized images
- Minified CSS and JS

## Performance Optimizations

1. **Static Generation**: All pages pre-rendered at build time
2. **Image Optimization**: Next.js automatic image optimization
3. **Font Optimization**: Inter font with `display: swap`
4. **CSS Purging**: Tailwind removes unused CSS
5. **Code Splitting**: Automatic per-route splitting
6. **Turbopack**: Faster builds than Webpack
7. **Lazy Loading**: Framer Motion animations load on demand

## Accessibility

1. **Skip to content** link in header
2. **Semantic HTML** throughout (nav, main, footer, etc.)
3. **ARIA labels** on interactive elements
4. **Keyboard navigation** fully supported
5. **Focus indicators** on all interactive elements
6. **Color contrast** meets WCAG AA standards
7. **Screen reader friendly** structure

## Browser Support

Modern browsers with:
- ES2020+ JavaScript
- CSS Grid and Flexbox
- CSS Custom Properties
- Intersection Observer API (for animations)
