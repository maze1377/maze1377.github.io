# AI Assistant Guide

## Quick Start for AI Assistants

When you start working on this project:

1. **Read this file completely** - Critical context below
2. **Read `/docs/PROJECT_OVERVIEW.md`** - Know who this is for
3. **Read `/docs/CONTENT_GUIDE.md`** - Content rules MUST be followed
4. **Read `/docs/ARCHITECTURE.md`** - Technical structure
5. **Read `/docs/DEVELOPMENT_GUIDE.md`** - How to make changes

## Critical Rules - NEVER VIOLATE

### 1. Experience Duration
**ALWAYS "7 years"** - NEVER change to 9+, 10+, or any other number

❌ Wrong:
- "9+ years experience"
- "Over a decade of experience"
- "10 years in tech"

✅ Correct:
- "7 years experience"
- "7 years progressive experience"

**Context**: The user has 7 years of professional experience. Sometimes worked multiple roles simultaneously, which might seem like 10+ years, but ALWAYS state "7 years".

### 2. 51M+ Users Attribution
**ALWAYS attribute to Cafe Bazaar platform**

❌ Wrong:
- "Served 51M+ users"
- "Built products for 51M+ users" (implies personal product)
- "51M+ users across platforms"

✅ Correct:
- "Worked on products with 51M+ users at Cafe Bazaar"
- "Cafe Bazaar platform serving 51M+ users"
- "Products serving 51M+ users at Cafe Bazaar"

**Context**: 51M+ refers to the Cafe Bazaar platform where the user worked, not a personal achievement. This must be clear in all mentions.

### 3. LinkedIn URL
**ALWAYS use**: `https://www.linkedin.com/in/mahdiakbarizarkesh/`

❌ Wrong: `/maz1377` or any other variation

### 4. Current Role Positioning
**ALWAYS emphasize**:
- "Building multi-agent systems at Co-Planet"
- "AI-focused Technical Product Manager"
- "0→1 MVP development"
- "Product Manager who codes"

## Data Update Hierarchy

When updating information, follow this order:

### 1. Constants (HIGHEST PRIORITY)
File: `/lib/constants.ts`

This is the **SINGLE SOURCE OF TRUTH** for:
- Site URL
- Name and title
- Email
- Social media links

**ALWAYS update this file FIRST**, then propagate changes.

### 2. Structured Data
File: `/lib/schema.ts`

Update Schema.org JSON-LD:
- Person schema (job title, description, skills)
- Website schema (description)
- Profile page schema

### 3. Layout Metadata
File: `/app/layout.tsx`

Update:
- Page title
- Meta description
- Keywords array
- OpenGraph tags
- Twitter Card tags

### 4. Page-Specific Content
Files: `/app/**/page.tsx` and `/lib/data/homepage.ts`

Update specific content in pages and data files.

## Common Tasks for AI Assistants

### Task 1: Update Professional Information

**Example**: "Update my current role to Senior TPM at NewCo"

**Steps**:
1. Update `/lib/constants.ts` if company changes
2. Update `/lib/schema.ts`:
   - `jobTitle` field
   - `worksFor` object
   - `description` field
3. Update `/app/layout.tsx` metadata
4. Update `/app/about/page.tsx` timeline (first entry)
5. Add new case study to `/app/portfolio/page.tsx` if applicable
6. Run `npm run build` to verify

### Task 2: Add New Skills

**Example**: "Add Rust programming to my skills"

**Steps**:
1. Determine appropriate category in `/lib/data/homepage.ts`
2. Add to `SKILL_CATEGORIES` array
3. Keep 6 skills per category (remove least relevant if adding to full category)
4. Update `/lib/schema.ts` `knowsAbout` array
5. Run `npm run build` to verify

### Task 3: Add Case Study

**Example**: "Add a case study about the XYZ project"

**Steps**:
1. Open `/app/portfolio/page.tsx`
2. Add new object to `caseStudies` array
3. Include all required fields: id, title, company, role, duration, challenge, solution, results (array), technologies (array), icon, color
4. Import icon from `@heroicons/react/24/outline`
5. Place AI-related case studies FIRST in array
6. Run `npm run build` to verify
7. Check page renders correctly in browser

### Task 4: Update Contact Information

**Example**: "Change my email address"

**Steps**:
1. Update `/lib/constants.ts` FIRST - `SITE_CONFIG.email`
2. Update `/lib/schema.ts` - `email` field
3. Update `/app/contact/page.tsx` if email is displayed
4. Run `npm run build` to verify

### Task 5: Modify Styling

**Example**: "Make the primary color more vibrant"

**Steps**:
1. Update `/tailwind.config.ts` - `theme.extend.colors.primary`
2. Generate full color scale (50-950)
3. Update `/app/globals.css` CSS custom properties
4. Test in browser (both light and dark mode)
5. Run `npm run build` to verify

### Task 6: Update Metadata for SEO

**Example**: "Improve SEO for AI Product Manager keyword"

**Steps**:
1. Update `/app/layout.tsx`:
   - Title (include "AI Product Manager")
   - Description (naturally include keyword)
   - Keywords array (add if not present)
2. Update page-level metadata in relevant pages
3. Update `/lib/schema.ts` description and `knowsAbout`
4. Run `npm run build` to verify
5. Check metadata renders correctly (view source)

## Content Creation Guidelines

### Writing Style
- **Be specific**: Use numbers (10K RPS, 51M+ users, 7 years, 75% reduction)
- **Be action-oriented**: Built, Led, Designed, Implemented (not "helped with")
- **Be technical but clear**: Explain acronyms on first use
- **Be data-driven**: Back claims with metrics

### Formatting
- **Headings**: H1 once per page, H2 for sections, H3 for subsections
- **Lists**: Use bullet points for 3+ items
- **Bold**: Use for emphasis on key metrics and terms
- **Links**: Include on CTA buttons and social links

### Tone
- Professional and confident
- Technical but accessible
- Results-focused
- Avoid marketing fluff

## Technical Context

### Framework
- **Next.js 15.5.4** with App Router
- **TypeScript** (strict mode)
- **Tailwind CSS 3.4.0**
- **React 19**

### Key Patterns
- Server Components by default (no 'use client' unless needed)
- Static generation for all pages
- TypeScript interfaces for all data
- Metadata exports for SEO

### File Naming
- Pages: `page.tsx`
- Layouts: `layout.tsx`
- Components: `kebab-case.tsx`
- Data: `kebab-case.ts`

### Import Aliases
- `@/` = project root
- Example: `@/lib/constants`, `@/components/header`

## Testing Checklist

Before considering any task complete:

### Build Test
```bash
npm run build
```
- [ ] Build succeeds (no errors)
- [ ] Bundle size ~164 kB (not significantly larger)
- [ ] All 11 routes static (○ Static)

### Browser Test
- [ ] Homepage loads correctly
- [ ] All pages accessible
- [ ] Dark mode toggle works
- [ ] Responsive on mobile (375px)
- [ ] Responsive on tablet (768px)
- [ ] Responsive on desktop (1440px)
- [ ] No console errors
- [ ] Images load
- [ ] Links work

### Content Verification
- [ ] "7 years" (NOT 9+ or 10+)
- [ ] "worked on products with 51M+ users at Cafe Bazaar"
- [ ] LinkedIn URL correct
- [ ] Current role mentions multi-agent systems
- [ ] No typos in new content

### SEO Check
- [ ] Page title includes name
- [ ] Meta description under 160 characters
- [ ] Keywords relevant and natural
- [ ] OpenGraph tags present
- [ ] Structured data valid (view source)

## Common Pitfalls to Avoid

### ❌ Don't Do This

1. **Change experience to 9+ years** - It's 7 years, always
2. **Say "served 51M+ users"** - Must say "at Cafe Bazaar"
3. **Update metadata without updating schema.ts** - Keep in sync
4. **Add new pages without metadata export** - SEO critical
5. **Use custom CSS without Tailwind** - Follow existing patterns
6. **Break responsive design** - Test all breakpoints
7. **Remove critical keywords** - AI, multi-agent, 0→1, product-market fit
8. **Change LinkedIn URL** - It's mahdiakbarizarkesh
9. **Ignore TypeScript errors** - Fix all errors before completing
10. **Skip build test** - Always run `npm run build`

### ✅ Do This Instead

1. **Keep experience at 7 years** - Exact and consistent
2. **Attribute 51M+ to Cafe Bazaar platform** - Always clear
3. **Update constants.ts first** - Single source of truth
4. **Export metadata on all pages** - Complete SEO
5. **Use Tailwind classes** - Maintain consistency
6. **Test responsive breakpoints** - Mobile-first approach
7. **Emphasize key differentiators** - PM who codes, 0→1, AI
8. **Verify all URLs** - mahdiakbarizarkesh, not maz1377
9. **Fix all TypeScript errors** - Strict mode enabled
10. **Always build before finishing** - Catch issues early

## Working with the User

### Understanding Context
- User is **Mehdi Akbari Zarkesh** (also goes by Mahdi)
- Currently **Technical Product Manager at Co-Planet**
- Building **multi-agent AI systems**
- Has **software engineering background** (still codes in Golang)
- Emphasizes **hands-on technical leadership**

### When User Provides Information
- **Ask for clarification** if metrics unclear (what scale? what impact?)
- **Suggest placement** (homepage highlight? portfolio case study?)
- **Verify accuracy** (is this 51M+ at Cafe Bazaar or different project?)
- **Recommend emphasis** (should this be featured prominently?)

### When Making Suggestions
- **Align with positioning**: PM who codes, 0→1 expertise, AI focus
- **Use specific examples**: "Add this to portfolio as case study"
- **Explain SEO benefit**: "This keyword will help with X searches"
- **Show not tell**: Provide exact code snippets

### Communication Style with User
- Be **concise** - User is busy
- Be **specific** - Show exactly what you'll change
- Be **proactive** - Suggest improvements
- Be **accurate** - Double-check critical rules (7 years, 51M+, etc.)

## SEO Strategy for AI Assistants

### Primary Target Keywords
1. AI Product Manager
2. Multi-Agent Systems
3. Technical Product Manager
4. 0→1 Product Development
5. Product-Market Fit
6. Golang Developer
7. Kubernetes Expert
8. System Architect

### Content Optimization
- **Natural keyword placement** - No keyword stuffing
- **Long-tail variations** - "AI Product Manager for startups"
- **Semantic relevance** - Related terms (RAG, prompt engineering, LLM)
- **Internal linking** - Link between related pages
- **External authority** - Link to LinkedIn, GitHub, university

### Structured Data
- Ensure **Schema.org** types are accurate
- Include all **skills in knowsAbout**
- Keep **descriptions current**
- Validate with **schema.org validator**

## Version Control Tips

### Before Committing
1. Run linter: `npm run lint`
2. Fix all errors
3. Build successfully: `npm run build`
4. Test in browser
5. Review changes carefully

### Commit Message Format
```
type(scope): brief description

Detailed explanation if needed

- Bullet points for multiple changes
```

**Types**: feat, fix, content, style, docs, refactor

**Examples**:
- `feat(portfolio): add Co-Planet AI case study`
- `fix(about): correct timeline duration`
- `content(homepage): update to 7 years experience`
- `style(theme): improve dark mode contrast`

## Emergency Contacts & Resources

### If Build Fails
1. Check TypeScript errors in output
2. Verify all imports are correct (`@/` prefix)
3. Check for syntax errors
4. Clear cache: `rm -rf .next && npm run build`

### If Styles Break
1. Verify Tailwind classes are correct
2. Check `tailwind.config.ts` includes file paths
3. Restart dev server
4. Check for CSS conflicts in `globals.css`

### If Metadata Not Appearing
1. Check metadata export exists on page
2. Verify no syntax errors in metadata object
3. Build and check page source
4. Clear browser cache

### External Resources
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs
- **Schema.org**: https://schema.org
- **Framer Motion**: https://www.framer.com/motion

## Final Checklist for AI Assistants

Before completing ANY task:

- [ ] Read all documentation in `/docs/`
- [ ] Follow critical rules (7 years, 51M+ at Cafe Bazaar, etc.)
- [ ] Update constants.ts FIRST if applicable
- [ ] Maintain consistency across all files
- [ ] Run `npm run build` successfully
- [ ] Test in browser (desktop, tablet, mobile)
- [ ] Test dark mode
- [ ] Verify no TypeScript errors
- [ ] Check content accuracy
- [ ] Verify SEO metadata present
- [ ] Confirm responsive design works
- [ ] No console errors
- [ ] Bundle size reasonable (~164 kB)

Remember: **Quality over speed**. It's better to take time and get it right than to rush and break something critical.

## Questions to Ask Yourself

Before submitting work:

1. Did I follow the "7 years" rule?
2. Did I attribute 51M+ users to Cafe Bazaar?
3. Did I update constants.ts first?
4. Is the LinkedIn URL correct (mahdiakbarizarkesh)?
5. Did I emphasize multi-agent systems and AI?
6. Does the build pass?
7. Did I test in a browser?
8. Are there any TypeScript errors?
9. Does dark mode still work?
10. Did I maintain the "PM who codes" positioning?

If you can answer YES to all questions, you're ready to submit your work.

---

**Remember**: This website represents someone's professional brand. Accuracy and quality are paramount. When in doubt, ask the user for clarification rather than guessing.
