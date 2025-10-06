# Documentation Directory

This directory contains comprehensive documentation for working on Mehdi Akbari Zarkesh's personal landing page.

## Documentation Structure

### 📋 [AI_ASSISTANT_GUIDE.md](./AI_ASSISTANT_GUIDE.md)
**START HERE if you're an AI assistant**

Complete guide for AI assistants working on this project:
- Critical rules that MUST be followed
- Common tasks with step-by-step instructions
- Content creation guidelines
- Technical context
- Testing checklist
- Common pitfalls and how to avoid them

### 🎯 [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)
**Context about the person and project**

Essential information:
- Who is Mehdi Akbari Zarkesh
- Professional positioning
- Key achievements
- Technology expertise
- Site purpose and audience

### 🏗️ [ARCHITECTURE.md](./ARCHITECTURE.md)
**Technical architecture and structure**

Technical deep-dive:
- Technology stack
- Project structure
- File organization
- Styling architecture
- SEO implementation
- Build output
- Performance optimizations

### ✍️ [CONTENT_GUIDE.md](./CONTENT_GUIDE.md)
**Content strategy and writing guidelines**

Content rules and strategy:
- Messaging framework
- Critical content rules (7 years, 51M+ users, etc.)
- Content hierarchy by page
- SEO strategy
- Writing style guidelines
- Conversion optimization

### 🛠️ [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)
**How to develop and maintain the site**

Development workflow:
- Getting started
- Making changes
- Testing changes
- Common tasks
- File organization
- Styling conventions
- Troubleshooting
- Deployment

## Quick Reference

### For AI Assistants

**Read order**:
1. AI_ASSISTANT_GUIDE.md (complete guide)
2. PROJECT_OVERVIEW.md (context)
3. CONTENT_GUIDE.md (content rules)
4. ARCHITECTURE.md (technical details)
5. DEVELOPMENT_GUIDE.md (how to make changes)

**Critical Rules**:
- Experience: ALWAYS "7 years"
- 51M+ Users: ALWAYS "at Cafe Bazaar"
- LinkedIn: mahdiakbarizarkesh (not maz1377)
- Update `/lib/constants.ts` FIRST

### For Developers

**Read order**:
1. PROJECT_OVERVIEW.md (who this is for)
2. ARCHITECTURE.md (technical structure)
3. DEVELOPMENT_GUIDE.md (how to develop)
4. CONTENT_GUIDE.md (content rules)

**Quick Start**:
```bash
npm install
npm run dev
# Make changes
npm run build
```

### For Content Writers

**Read order**:
1. PROJECT_OVERVIEW.md (background)
2. CONTENT_GUIDE.md (writing rules)
3. AI_ASSISTANT_GUIDE.md (detailed guidelines)

**Key Rules**:
- 7 years experience (not 9+)
- 51M+ at Cafe Bazaar (not personal)
- Emphasize: AI, multi-agent, 0→1, PM who codes

## File Locations Reference

### Critical Files
- Constants: `/lib/constants.ts` (SINGLE SOURCE OF TRUTH)
- Schema: `/lib/schema.ts` (structured data)
- Layout: `/app/layout.tsx` (site metadata)
- Homepage Data: `/lib/data/homepage.ts` (highlights, skills)

### Pages
- Homepage: `/app/page.tsx`
- About: `/app/about/page.tsx`
- Portfolio: `/app/portfolio/page.tsx`
- Services: `/app/services/page.tsx`
- Research: `/app/research/page.tsx`
- Contact: `/app/contact/page.tsx`

### Components
- Header: `/components/header.tsx`
- Footer: `/components/footer.tsx`
- Theme Toggle: `/components/theme-toggle.tsx`

### Styling
- Global CSS: `/app/globals.css`
- Tailwind Config: `/tailwind.config.ts`
- Animations: `/lib/animations.ts`

## Common Questions

### Q: How do I update experience years?
**A:** It's 7 years. Don't change it. If you must update, see CONTENT_GUIDE.md "Update Experience Duration" section.

### Q: How do I add a new skill?
**A:** Update `/lib/data/homepage.ts` and see DEVELOPMENT_GUIDE.md "Add New Technology Skill".

### Q: How do I add a case study?
**A:** Update `/app/portfolio/page.tsx` and see AI_ASSISTANT_GUIDE.md "Task 3: Add Case Study".

### Q: How do I change contact info?
**A:** Update `/lib/constants.ts` FIRST, then see DEVELOPMENT_GUIDE.md "Update LinkedIn/Social URLs".

### Q: How do I modify colors?
**A:** Update `/tailwind.config.ts` and `/app/globals.css`, see DEVELOPMENT_GUIDE.md "Modify Styles".

### Q: Build is failing, what do I do?
**A:** See DEVELOPMENT_GUIDE.md "Troubleshooting" section.

## Update Checklist

When making ANY changes:

- [ ] Read relevant documentation
- [ ] Follow critical rules (7 years, 51M+, etc.)
- [ ] Update constants.ts FIRST if changing contact info
- [ ] Maintain consistency across files
- [ ] Run `npm run build` (must succeed)
- [ ] Test in browser (desktop, tablet, mobile)
- [ ] Test dark mode
- [ ] No TypeScript errors
- [ ] No console errors
- [ ] Verify content accuracy

## Getting Help

### If Documentation Unclear
1. Check AI_ASSISTANT_GUIDE.md for detailed instructions
2. Search all docs for keyword
3. Read ARCHITECTURE.md for technical context
4. Check DEVELOPMENT_GUIDE.md for troubleshooting

### If Technical Issue
1. See DEVELOPMENT_GUIDE.md "Troubleshooting"
2. Check error message carefully
3. Verify all files are correct
4. Clear cache: `rm -rf .next`
5. Rebuild: `npm run build`

### If Content Question
1. See CONTENT_GUIDE.md for writing rules
2. Check PROJECT_OVERVIEW.md for context
3. Review existing similar content
4. Follow established patterns

## Maintenance

### Keep Documentation Updated
When making significant changes to the site:
- Update relevant documentation files
- Keep critical rules current
- Add new sections if needed
- Update examples with real code

### Documentation Review Checklist
- [ ] All information accurate
- [ ] Examples use real project code
- [ ] File paths correct
- [ ] No outdated information
- [ ] Links work (if any)
- [ ] Formatting consistent

---

**Last Updated**: [This should be updated when docs change]

**Maintained by**: Project owner and contributors

**Purpose**: Comprehensive guide for anyone working on this personal landing page, with special focus on AI assistants to ensure accurate, consistent updates.
