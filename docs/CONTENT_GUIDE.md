# Content Guide

## Messaging Framework

### Core Positioning Statement
"AI Product Manager & System Architect who converts ideas into scalable running products"

### Three Pillars of Differentiation

1. **Product Manager Who Codes**
   - Not just strategic, but hands-on
   - Writes production-ready Golang code
   - Technical architecture + product vision
   - Bridges engineering and business

2. **0→1 to Product-Market Fit**
   - Early-stage product development expertise
   - MVP to closed beta to growth
   - Experience across venture stages
   - AI product integration specialist

3. **Proven at Scale**
   - 10K+ RPS architectures
   - 51M+ user platforms (Cafe Bazaar)
   - Cross-functional team leadership
   - Process standardization

### Tone & Voice

- **Professional but approachable**
- **Data-driven** (use specific numbers: 10K RPS, 51M+ users, 7 years, 75% reduction)
- **Action-oriented** (built, led, designed, implemented)
- **Technical but clear** (explain acronyms in context)
- **Confident without arrogance**

## Critical Content Rules

### MUST FOLLOW

1. **Experience Duration**: ALWAYS "7 years" (never 9+, 10+, or any other number)

2. **51M+ Users Attribution**:
   ✅ "worked on products with 51M+ users at Cafe Bazaar"
   ✅ "Cafe Bazaar platform serving 51M+ users"
   ❌ "served 51M+ users" (implies personal project)
   ❌ "51M+ users served" (ambiguous)

3. **LinkedIn URL**: https://www.linkedin.com/in/mahdiakbarizarkesh/
   (Not /maz1377 or any other variation)

4. **Current Role Emphasis**:
   - Always mention "building multi-agent systems at Co-Planet"
   - Include AI model integration (lyrics, images, music)
   - Emphasize 0→1 MVP development

### Content Hierarchy by Page

#### Homepage (`/`)
**Purpose**: First impression, hook visitors

**Hero Section**:
- Name
- Title: "AI Product Manager & System Architect"
- Description: AI-focused, multi-agent systems, 0→1 ventures, 10K RPS, 51M+ at Cafe Bazaar
- CTA: "Get in Touch" + "View Portfolio"

**Highlights** (4 metrics):
1. 10K+ Requests/Second (Architected at Cafe Bazaar)
2. 51M+ User Platform (Worked on Cafe Bazaar products)
3. 7 Years Experience (From Backend to Product)
4. 4.0 Perfect GPA (Sharif University - Top 1%)

**Skills** (6 categories):
1. AI Product Stack & Multi-Agent Systems
2. Product Management & Leadership
3. Software Engineering: Idea to Product
4. Kubernetes & Cloud Infrastructure
5. Databases & Data Systems
6. Cloud & Distributed Systems

#### About Page (`/about`)
**Purpose**: Personal story, credibility, philosophy

**Sections**:
1. Hero: Journey from code to product leadership
2. Career Timeline: 5 roles from 2014 to present
3. Key Achievements: 6 major accomplishments
4. Philosophy: 3 core beliefs
   - Complete Ownership: From Code to Product
   - Technical Excellence in AI & Systems
   - Knowledge Sharing
5. Beyond Technology: Sports, community, robotics

#### Portfolio Page (`/portfolio`)
**Purpose**: Demonstrate real-world impact

**Case Studies** (7 total):
1. **AI-Powered MVP** (Co-Planet) - FIRST
2. 10K RPS Architecture (Cafe Bazaar)
3. Python to Go Migration (Cafe Bazaar)
4. Microservices Consolidation (Cafe Bazaar)
5. Documentation System (Cafe Bazaar)
6. Complete Ownership Philosophy (Cafe Bazaar)
7. Payment & Wallet Platform (Cafe Bazaar)

Each case study has:
- Company, Role, Duration
- Challenge
- Solution
- Results (5-6 bullet points with metrics)
- Technologies

#### Services Page (`/services`)
**Purpose**: Convert visitors to leads

**7 Service Offerings**:
1. System Architecture & Scalability
2. Cloud Optimization & Migration
3. Team Building & Process Optimization
4. **AI Product Stack & Multi-Agent Systems** (featured)
5. Technology Migration & Modernization
6. **0→1 Ventures & Growth-Stage Startups** (featured)
7. Business & Technology Consulting

**Why Work With Me** (4 reasons):
1. Product Manager Who Codes
2. 0→1 to Product-Market Fit
3. Modern AI Product Stack
4. Proven at Scale

**Process**: 4-step engagement model

#### Research Page (`/research`)
**Purpose**: Academic credibility

**3 Published Papers**:
1. Blockchain in Healthcare (Springer)
2. Fog Computing & Healthcare
3. Workflow Optimization

#### Contact Page (`/contact`)
**Purpose**: Lead capture

**Form Fields**:
- Name (required)
- Email (required)
- Subject (required)
- Message (required)

**Contact Info**:
- Email from constants
- LinkedIn, GitHub, Twitter links
- Location: Tehran, Iran

## SEO Strategy

### Primary Keywords
- AI Product Manager
- Multi-Agent Systems
- Technical Product Manager
- System Architect
- 0→1 Product Development
- Product-Market Fit
- Golang Developer
- Kubernetes Expert

### Secondary Keywords
- Prompt Engineering
- RAG (Retrieval Augmented Generation)
- Vector Databases
- LLM Evaluation
- AI Observability
- Cross-Functional Team Leadership
- Microservices Architecture
- Distributed Systems

### Content for Search Engines

**Title Tags** (50-60 characters):
- Homepage: "Mehdi Akbari Zarkesh | AI Product Manager & System Architect"
- About: "About Mehdi | Technical Product Manager & System Architect"
- Portfolio: "Portfolio | Mehdi Akbari Zarkesh - Case Studies & Projects"
- Services: "Services & Consulting | Mehdi Akbari Zarkesh"

**Meta Descriptions** (150-160 characters):
Include key terms: AI, multi-agent, 0→1, product-market fit, 10K RPS, 51M+ users, Golang, Kubernetes

**Headings Hierarchy**:
- H1: Page title (one per page)
- H2: Major sections
- H3: Subsections
- Use keywords naturally in headings

## Writing Style Guidelines

### Numbers & Metrics
- Use specific numbers: "10,000 RPS" not "many"
- Include percentages: "75% memory reduction", "80% faster"
- Show impact: "Reduced services by 40%"
- Timeframes: "6-12 weeks", "2020-2022"

### Action Verbs
✅ Built, Led, Designed, Implemented, Architected, Developed, Created, Established
❌ Helped with, Worked on (unless specifically about Cafe Bazaar platform)

### Technical Terms
- Spell out first time, then acronym: "Retrieval Augmented Generation (RAG)"
- Assume intelligent but not necessarily technical audience
- Explain complex concepts with context
- Use industry-standard terminology

### Social Proof
Always include:
- Company names (Cafe Bazaar, Co-Planet, Sharif University)
- Scale indicators (51M+ users, 10K RPS, Perfect GPA)
- Recognized achievements (National Elite Foundation, #1 ranking)

## Content Maintenance

### When to Update

1. **Job Change**: Update current role, timeline, case studies
2. **New Projects**: Add to portfolio with results
3. **New Skills**: Add to skill categories
4. **Contact Info**: Update in `lib/constants.ts` first
5. **Metrics Change**: Update specific numbers if outdated

### Update Checklist

When changing content:
- [ ] Update source data in `lib/data/homepage.ts` or page
- [ ] Update metadata (title, description, keywords)
- [ ] Update structured data in `lib/schema.ts`
- [ ] Update OpenGraph images if major change
- [ ] Rebuild and test (`npm run build`)
- [ ] Verify no TypeScript errors
- [ ] Check responsive design
- [ ] Validate SEO with Lighthouse

## Conversion Optimization

### Primary CTA
"Get in Touch" - leads to `/contact`

### Secondary CTAs
- "View Portfolio" - demonstrates credibility
- "Schedule Free Consultation" - low-friction offer
- "View Services" - for qualified leads

### CTA Placement
- Above the fold on every page
- After key sections (highlights, case studies)
- Bottom of every page (except contact)

### Trust Signals
- Social media links (LinkedIn, GitHub, Twitter)
- University credentials (Sharif, Perfect GPA)
- Company names (Cafe Bazaar, Co-Planet)
- Specific metrics (10K RPS, 51M+ users, 7 years)
- Published papers (Springer)
