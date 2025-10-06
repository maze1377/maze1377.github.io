# Development Guide

## Getting Started

### Prerequisites
- **Node.js**: 18.x or higher
- **npm**: 9.x or higher
- **Git**: For version control

### Installation

```bash
# Clone repository (if applicable)
git clone <repository-url>
cd landing-page

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the site.

### Available Scripts

```bash
# Development
npm run dev          # Start dev server with Turbopack
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Development Workflow

### 1. Before Making Changes

Always:
- Read `/docs/PROJECT_OVERVIEW.md` for context
- Check `/docs/CONTENT_GUIDE.md` for content rules
- Review the specific file you'll modify

### 2. Making Changes

#### Updating Personal Information
1. Update `/lib/constants.ts` FIRST (single source of truth)
2. Propagate to other files as needed:
   - `/lib/schema.ts` (structured data)
   - `/app/layout.tsx` (metadata)
   - Page-specific metadata

#### Adding New Skills
1. Update `/lib/data/homepage.ts`
2. Add to appropriate `SKILL_CATEGORIES` array
3. Follow existing format (6 skills per category)

#### Adding Case Study
1. Update `/app/portfolio/page.tsx`
2. Add to `caseStudies` array
3. Include: id, title, company, role, duration, challenge, solution, results, technologies, icon, color
4. Use HeroIcon from `@heroicons/react/24/outline`

#### Adding Service Offering
1. Update `/app/services/page.tsx`
2. Add to `services` array
3. Include: id, name, description, deliverables, duration, icon, color

#### Modifying Styles
1. For global changes: Edit `app/globals.css`
2. For theme colors: Edit `tailwind.config.ts`
3. For component styles: Use Tailwind classes inline
4. Follow existing patterns (`.glass`, `.gradient-text`, etc.)

### 3. Testing Changes

```bash
# Run development server
npm run dev

# Open browser and verify:
# - Desktop (1920px, 1440px, 1280px)
# - Tablet (768px, 1024px)
# - Mobile (375px, 414px)

# Check dark mode toggle

# Test all pages:
# /, /about, /portfolio, /services, /research, /contact

# Production build test
npm run build

# Verify no errors
# Check bundle size (should be ~164 kB)
```

### 4. Before Committing

- [ ] Run `npm run lint` (fix all errors)
- [ ] Run `npm run build` (must succeed)
- [ ] Test all pages in browser
- [ ] Test responsive design
- [ ] Test dark mode
- [ ] Verify no console errors
- [ ] Check network tab for 404s

## Common Tasks

### Update Experience Duration

**IMPORTANT**: Experience is 7 years. Update in these files:

1. `/lib/data/homepage.ts` - `HIGHLIGHTS` array
2. `/app/layout.tsx` - metadata description
3. `/lib/schema.ts` - person description
4. `/app/page.tsx` - CTA section text
5. `/app/services/page.tsx` - "Why Work With Me" section

### Update LinkedIn/Social URLs

1. `/lib/constants.ts` - `SOCIAL_LINKS` array (PRIMARY)
2. `/lib/schema.ts` - `sameAs` array

### Update Current Role

1. `/app/layout.tsx` - metadata (multiple places)
2. `/lib/schema.ts` - `worksFor` and description
3. `/app/about/page.tsx` - timeline first item
4. `/app/portfolio/page.tsx` - add new case study if applicable

### Add New Technology Skill

1. `/lib/data/homepage.ts` - appropriate `SKILL_CATEGORIES` entry
2. Keep to 6 skills per category (remove least relevant if full)

### Update Meta Tags

1. Page-level: Update `metadata` export in page file
2. Site-wide: Update `app/layout.tsx`
3. OpenGraph: Update both page and layout
4. Twitter Cards: Update in `app/layout.tsx`

## File Organization Rules

### Data Files
- Static data belongs in `/lib/data/`
- Export as `const` arrays with TypeScript types
- Use `as const` for readonly arrays

### Components
- Reusable components in `/components/`
- Page-specific components inline in page file
- Export named components (not default) from `/components/`
- Import default layout from `/app/layout.tsx`

### Styling
- Global styles in `/app/globals.css`
- Tailwind config in `/tailwind.config.ts`
- Use Tailwind classes (avoid custom CSS unless necessary)
- Follow existing color scheme (primary, accent, neutral)

### TypeScript
- Define interfaces for all data structures
- Use strict mode (enabled in `tsconfig.json`)
- Avoid `any` type
- Export types for reusable data

## Styling Conventions

### Colors
- **Primary**: Blue (`primary-50` to `primary-950`)
- **Accent**: Purple (`accent-50` to `accent-950`)
- **Neutral**: Gray (`neutral-50` to `neutral-950`)

### Spacing
- Sections: `section` class (py-16 md:py-24)
- Containers: `container-custom` class (mx-auto px-6)
- Gaps: Use Tailwind spacing scale (4, 6, 8, 12, 16, 24)

### Typography
- Font: Inter (from Google Fonts)
- Headings: `font-bold`, graduated sizes
- Body: `text-neutral-600 dark:text-neutral-300`

### Effects
- Glass: `.glass` class (blur background with border)
- Gradient Text: `.gradient-text` class
- Hover: Add shadow and transform
- Dark Mode: Use `dark:` prefix for all colors

### Responsive Design
- Mobile First approach
- Breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Test at: 375px, 768px, 1024px, 1440px

## Component Patterns

### Page Structure
```tsx
import type { Metadata } from 'next';
import { Icon } from '@heroicons/react/24/outline';

export const metadata: Metadata = {
  title: 'Page Title | Mehdi Akbari Zarkesh',
  description: 'Description...',
  openGraph: {
    title: 'OG Title',
    description: 'OG Description',
  },
};

interface DataType {
  id: string;
  // ... other fields
}

const data: DataType[] = [
  // ... data objects
];

export default function PageName() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white dark:from-neutral-900 dark:to-neutral-950">
        <div className="container-custom">
          {/* Content */}
        </div>
      </section>

      {/* Other sections */}
    </div>
  );
}
```

### Animation Pattern
```tsx
import { motion } from 'framer-motion';
import { fadeInUp, stagger } from '@/lib/animations';

<motion.div
  initial="initial"
  whileInView="animate"
  viewport={{ once: true }}
  variants={fadeInUp}
>
  {/* Content */}
</motion.div>
```

## Troubleshooting

### Build Failures

**Error: "Cannot find module"**
- Check import paths (use `@/` for root imports)
- Verify file exists
- Check TypeScript syntax

**Error: Type errors**
- Review interface definitions
- Check for `any` types
- Ensure all props are typed

**Error: Tailwind classes not working**
- Check `tailwind.config.ts` includes the file path
- Verify class names are correct
- Restart dev server

### Development Server Issues

**Error: Port 3000 already in use**
```bash
# Find and kill the process
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

**Error: Changes not reflecting**
- Hard refresh browser (Cmd+Shift+R / Ctrl+Shift+R)
- Restart dev server
- Clear `.next` cache: `rm -rf .next`

### Styling Issues

**Dark mode not working**
- Check `next-themes` provider in layout
- Ensure `dark:` classes are used
- Verify CSS variables in `globals.css`

**Layout breaking on mobile**
- Use responsive classes (`sm:`, `md:`, `lg:`)
- Test with browser dev tools
- Check overflow issues

## Performance Best Practices

### Images
- Use Next.js `<Image>` component (NOT `<img>`)
- Provide width and height
- Use WebP format when possible
- Add alt text for accessibility

### Code Splitting
- Pages are auto-split by Next.js
- Use dynamic imports for heavy components
- Lazy load animations with Framer Motion

### Bundle Size
- Keep total bundle under 200 kB
- Check with `npm run build`
- Remove unused dependencies
- Tree-shake imports (import specific functions)

### SEO
- Every page needs metadata export
- Include OpenGraph tags
- Add structured data where relevant
- Use semantic HTML

## Git Workflow (if applicable)

### Branch Naming
- `feature/` - New features
- `fix/` - Bug fixes
- `content/` - Content updates
- `style/` - Styling changes

### Commit Messages
- Use conventional commits
- Format: `type(scope): message`
- Examples:
  - `feat(portfolio): add new case study`
  - `fix(contact): form validation`
  - `content(about): update experience`
  - `style(global): improve dark mode contrast`

### Before Push
- Run `npm run lint`
- Run `npm run build`
- Test all pages
- Review git diff

## Deployment

### Build Command
```bash
npm run build
```

### Output
- Static files in `.next/` directory
- All 11 routes pre-rendered
- Optimized CSS and JS bundles

### Environment Variables
None required (all config in code)

### Hosting Recommendations
- **Vercel** (recommended, zero-config)
- **Netlify**
- **AWS Amplify**
- Any static hosting service

### Post-Deployment Checks
- [ ] All pages load correctly
- [ ] Dark mode works
- [ ] Forms submit properly (if backend connected)
- [ ] Images display correctly
- [ ] Social share previews work (OpenGraph)
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Performance: Lighthouse score 90+
