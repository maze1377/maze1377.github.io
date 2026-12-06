# Content Guide

## Career facts

The site presents Mahdi's backend engineering work at Cafe Bazaar and technical leadership at Alien Intellect. Use the employment dates in `app/about/page.tsx`. July 2025 was the handover month when the roles overlapped.

- At Cafe Bazaar he consolidated and rewrote 15+ services, leaving about 40 percent fewer services. Most changes merged services, including Go into Go. Some rewrites moved Python services to Go. Grafana and Metabase showed 75 percent lower memory use and 80 percent lower response time.
- Several teams used his shared hashing library in more than five services. Each service computed a bucket from 0 through 99 locally. Ten bucket values represent 10 percent of the bucket space.
- Cafe Bazaar used Kafka in production for service events. He added Prometheus metrics, Grafana dashboards and alerts to his services and used them on call.
- At Alien Intellect he wrote the review rules, set up an AI first pass before human review and trained junior engineers through reviews.
- Attribute the 51M+ user base to the Cafe Bazaar platform and peak request rate to its update service. Report only the measures Mahdi has supplied. Where the scope, window or denominator is unknown, leave that detail open.

## Content by Page

### Homepage (`/`)
**Purpose**: First impression, hook visitors

The hero and `lib/data/homepage.ts` show the target roles and selected work. Keep profile metadata consistent with the visible copy.

**Technical Expertise** (6 categories):
1. Technical leadership
2. Backend engineering
3. AI agent systems
4. Data and payments
5. Cloud and observability
6. Product delivery

### About and portfolio

Use `app/about/page.tsx` for the employment timeline and `app/portfolio/page.tsx` for the case studies. Keep each result attached to its service and employer.

The employment timeline distinguishes three roles.

1. Technical Product Manager, AI at Alien Intellect, July 2025 to December 2026.
2. Software Engineer at Cafe Bazaar, September 2020 to August 2025.
3. Software Engineer at Ferdowsi Cloud, October 2019 to September 2020.

The update service handled 10,000+ requests per second at peak. Grafana counted wallet API responses without a 5xx error. They made up 99.99 percent of responses. The team that grew from 2 to 11 was at Alien Intellect.

### Services

The current roles and consulting engagements are in `app/services/page.tsx`.

### Research

Use the publisher records and author order linked in `app/research/page.tsx`. The academic rank belongs to the bachelor's degree at Ferdowsi University of Mashhad.

The three papers appeared in Scientia Iranica, IEEE CPSAT and The Journal of Supercomputing. Mahdi was first author of the IEEE paper and second author on the other two.

### Contact Page (`/contact`)
**Purpose**: Lead capture via mailto

**Contact Method**: Opens email client (static-friendly)
**Email**: m_akbarizarkesh@yahoo.com

**Social Links**:
- LinkedIn: https://www.linkedin.com/in/mahdiakbarizarkesh/
- GitHub: https://github.com/maze1377
- Telegram: https://t.me/mahdi_akbari_zarkesh

---

## Writing and metadata

Use the job titles in `lib/constants.ts` and a description specific to the page. Explain technical terms in context. Use the measured value and its original units.

### Tone and voice

- Start a case study with the engineering problem and what Mahdi did.
- Explain the metric and name the service that produced it.
- Use Go and Python where the work supports them.
- Use a source when stating a measurement, date or academic rank.

### Action Verbs
✅ Built, Led, Designed, Architected, Developed, Created, Implemented
❌ Helped with, Worked on (except when specifically about Cafe Bazaar)

### Technical Terms
- Spell out acronyms first: "Retrieval Augmented Generation (RAG)"
- Assume intelligent but not necessarily technical audience
- Use industry-standard terminology
- Provide context for complex concepts

### Attribution

Name the employer, product or university to which each result belongs.

## Content Maintenance

### When to Update

1. **Job Change**: Update current role, timeline, case studies
2. **New Projects**: Add to portfolio with measurable results
3. **New Skills**: Add to skill categories
4. **Contact Info**: Update in `lib/constants.ts` first
5. **Metrics**: Update numbers if significantly improved

### Update Checklist

When changing content:
- [ ] Update source data in `lib/data/homepage.ts` or page component
- [ ] Update metadata (title, description, keywords)
- [ ] Update structured data in `lib/schema.ts`
- [ ] Rebuild and test: `npm run build`
- [ ] Verify TypeScript: `npm run lint`
- [ ] Check responsive design
- [ ] Validate SEO with Lighthouse (target: 90+)

---

## Conversion Optimization

The homepage links to the contact page and case studies. The contact form prepares an email draft that the visitor reviews and sends.

### CTA placement

- Put the main contact link in the homepage hero.
- Link to case studies when the surrounding text describes engineering work.
- Use the contact page for role descriptions and consulting inquiries.

### Trust signals

- Link to the author's LinkedIn and GitHub profiles.
- Use paper records for author order, titles and publication dates.
- Attribute user scale to Cafe Bazaar and academic rank to Ferdowsi.

## Public discovery and resume

The site sitemap includes the public resume PDF and all canonical HTML pages. Use the latest Technical Lead resume at the existing public PDF path. Keep the resume aligned with the About and Portfolio pages and verify that its text and links extract correctly.

The static `/llms.txt` route points to the main profile, case studies, publications and selected articles. Update its selection when adding a stronger source. Link to the canonical HTML pages for citations. `robots.txt` signals search and AI-answer use and excludes Cloudflare utility routes from crawling.

## Blog & Articles

See [`BLOG_GUIDE.md`](./BLOG_GUIDE.md) for detailed blogging instructions.

**Quick Tips**:
- Title: Clear, specific, keyword-rich
- Excerpt: 50-150 characters
- Tags: 3-5 relevant keywords
- Content: 800-2000 words for depth
- Platform: Blog, LinkedIn, or Medium
- External links supported

---

## Before publishing

Check the biography, metadata and structured data against the same career facts. Verify paper titles and author order against the publication records.

**Career facts reviewed December 2, 2026.**
