# Content Guide

## Career facts

The site presents Mahdi's engineering management and hands-on technical leadership at Alien Intellect and his backend engineering work at Cafe Bazaar. Use the employment dates in `app/about/page.tsx`. The main resume (`public/Mahdi-Akbari-Zarkesh-Resume.pdf`, built in the `mahdi-ai` repo by `projects/build_resume_pdf.py`) is the source for every career claim on the site. Where a page disagrees with it, the resume wins.

Never on the site: service counts, a wallet success-rate figure, the power and internet outage story or the war (he tells that story in interviews only), the name of his third fintech venture, and a handover note between Cafe Bazaar and Alien Intellect.

- At Cafe Bazaar he merged microservices that depended on each other in business terms into single services, using domain-driven design. Most merges joined Go services. Some rewrites moved Python services to Go. Average memory use fell about 75% and average response time 80%, measured over one week before and after release.
- Several teams used his shared hashing library across all Cafe Bazaar services. Each service computed a bucket from 0 through 99 locally. Ten bucket values represent 10 percent of the bucket space.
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

Use `app/about/page.tsx` for the employment timeline. The case studies live once, in `lib/data/case-studies.ts`, and `app/portfolio/page.tsx` renders them. Keep each result attached to its service and employer.

How the pages connect (13 Dec 2026):

- Each case study names the skill categories it is evidence for (`skills`) and the case studies next to it (`related`). A skill id must be one of the ids in `lib/data/homepage.ts`. A case-study id that does not exist stops the build (`caseStudiesByIds`).
- Home: every "Selected work" card (`href` in `HIGHLIGHTS`) and every skill card ("In practice") links to its case study.
- Portfolio: each case study links to its skills on the home page, to its related case studies, to its employer in the About timeline and to its article.
- About lists the case studies of each role. Services does the same for each role and each review. The Senior Software Engineer card includes the update service, the A/B library and the service merges, the same Cafe Bazaar work named on About.
- An article that belongs to a case study links back to it. The main article is the case study's `article` field. `ARTICLE_CASE_STUDY` adds the rest: the RAG and memory articles point at the OKTAI case study, the release-criteria article points at agent evals, the review-rules article points at team growth, and the Sharif talk report points at the update service.
- To add a case study, add one entry in `lib/data/case-studies.ts`, then add its id to the roles and skills it belongs to. Never copy a case study into a page.

The employment timeline distinguishes three roles.

1. Technical Product Manager, AI at Alien Intellect, July 2025 to December 2026.
2. Software Engineer at Cafe Bazaar, September 2020 to July 2025.
3. Software Engineer at Ferdowsi Cloud, October 2019 to September 2020.

The update service handled 10,000+ requests per second at peak, with p99 latency under 70 ms and 99.9% uptime on the main endpoint. It kept a 46 GB dataset in memory and processed requests with pre-processing and distributed synchronization. The article and case study also name gRPC for service calls and Kubernetes for scaling at peak. Those two details stay off the public resume PDF, which remains the Engineering Manager file. He designed the payment and wallet platform as a state machine, so invalid transitions could not happen, the system recovered from unexpected states and support calls fell. He traced the ad-service failure with monitoring, Sentry and distributed tracing. The team that grew from 2 to 11 was at Alien Intellect, where his one-on-ones were monthly.

### Services

The current roles and consulting engagements are in `app/services/page.tsx`.

### Research

Use the publisher records and author order linked in `app/research/page.tsx`. The academic rank belongs to the bachelor's degree at Ferdowsi University of Mashhad.

The three papers appeared in Scientia Iranica, IEEE CPSAT and The Journal of Supercomputing. Mahdi was first author of the IEEE paper and second author on the other two.

Talks and teaching live in `lib/data/talks.ts`. Each entry links to the article on this site that reports it, and the article links back. The wording follows the "Publications & talks" line of the main resume and his own LinkedIn posts:

- "Cafe Bazaar's update service architecture" at the Sharif University Job Fair, November 2024 (article `bazaar-update-service-challenges`, case study `rps-architecture`).
- "Governance Models for Open Source Projects" at Software Freedom Day, Mashhad, 2023 (article `software-freedom-day-mashhad`).
- Teaching Django and Go at Quera bootcamps as a Cafe Bazaar instructor. He places it in his last year at Cafe Bazaar (13 Dec 2026); the card shows 2024 from the write-up date of 10 May 2024 (article `teaching-golang-python-bootcamps`).
- The Education section carries his National Elite Foundation membership, 2018 to 2020 (from his July resume; his call of 13 Dec 2026: site only, never the resume).

"Other things I have done" repeats one sentence from each of those articles and one from the About page. Add a line there only when an article on this site or the resume backs it.

The certifications block lists the same items as "Certifications & languages" on the resume, with issuer names and no links.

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

- On the portfolio page, each card is labeled Problem, What I did, then Result. Start with the engineering problem and what Mahdi did. A card with no recorded problem skips the Problem label.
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
- [ ] Update the page title and description where the page focus changed
- [ ] Update structured data in `lib/schema.ts`
- [ ] Rebuild and test: `npm run build`
- [ ] Verify TypeScript: `npm run lint`
- [ ] Check responsive design
- [ ] Run `python3 scripts/check-export.py` against the generated site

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

The site sitemap includes the public resume PDF and all canonical HTML pages. Use the latest main resume (Engineering Manager | Hands-on Tech Lead | Distributed Systems & AI) at the existing public PDF path. The public file was replaced from `projects/Mahdi-Akbari-Zarkesh-Resume.pdf` on 29 Dec 2026. Keep the resume aligned with the About and Portfolio pages and verify that its text and links extract correctly.

`SITE_CONFIG.summary` in `lib/constants.ts` is the paragraph for Person structured data and `llms.txt`. `SITE_CONFIG.description` stays the short line for the page description. Both use only numbers that are on the main resume. Do not add a ranking or a superlative.

Color follows the quiet engineering sites, on warm paper. Navy `#1A3344` is `primary-800`: the wordmark, the hero title, and the closing band. Pine `#14685C` is `primary-600`: the filled button and the numbers. Links stay pine and underlined, so a path is visible without painting the title. The page ground and the section bands are warm paper, not a cool mint. A soft sage sits only behind icons. Clay is `accent` and only marks the second role. Long text stays in a column near 65 characters, in dark ink on a light ground. Do not put a sentence in a light gradient. On a phone, section padding is tighter than on a monitor, and the portfolio link list stays the same twelve titles with a larger tap size. The three results in the home paragraph link to their case studies. A result line uses a dot. The article link under the card is the way through.

The static `/llms.txt` route points to the main profile, case studies, publications and selected articles. Update its selection when adding a stronger source. Link to the canonical HTML pages for citations. `robots.txt` signals search and AI-answer use and excludes Cloudflare utility routes from crawling. Each named AI crawler repeats that signal. A named group that only says `Allow: /` would drop it.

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

**Career facts reviewed December 13, 2026, against the main resume.**
