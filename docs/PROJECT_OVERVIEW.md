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

## Site architecture

The site uses Next.js with the App Router, React, TypeScript, Tailwind CSS and Heroicons. GitHub Actions builds on Node.js 24 and GitHub Pages serves the files in `out/`. The public URL is [mahdiakbarizarkesh.ir](https://mahdiakbarizarkesh.ir/).

- `app/` contains the pages and static routes, including the blog, sitemap, `llms.txt` and 404 page.
- `components/` contains the shared navigation and case-study links.
- `lib/data/` contains the homepage, blog, case studies, talks and teaching. See the [content guide](CONTENT_GUIDE.md) for what belongs in each source.
- `lib/metadata.ts` builds canonical URLs, page metadata and social cards. `lib/schema.ts` builds the Person, WebSite, ProfilePage and BlogPosting data.
- `public/` contains the portrait, social images, resume PDF, domain configuration and `robots.txt`.
- `scripts/check-export.py` checks sitemap coverage, page metadata, internal links and fragments in the static build before Pages deploys it.

Follow the [deployment guide](../DEPLOYMENT.md) to build, preview or publish, and use the [browser checks](../BROWSER_COMPATIBILITY.md) for changes to navigation or page layouts.
