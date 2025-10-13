export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  readTime: string;
  tags: readonly string[];
  externalLink?: string;
  platform?: 'LinkedIn' | 'Medium' | 'Blog';
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    id: 'ai-llm-cafe-bazaar',
    title: 'The Transformative Wave of AI at Cafe Bazaar: A 10-Year Journey',
    excerpt: 'From simple text mining to LLMs: How we leveraged AI at Cafe Bazaar over 10 years—reducing user review response time from 2 days to under 15 minutes and accelerating development with Claude Code.',
    content: `# The Transformative Wave of AI at Cafe Bazaar: A 10-Year Journey

## Introduction

Perhaps just a few years ago, hearing the term "artificial intelligence" would remind us of science fiction films. But today, we all know that AI has become an inseparable part of our daily lives and work. At Cafe Bazaar, however, this isn't new—we began our AI journey over a decade ago.

## The Beginning: A 10-Year AI Journey

Our story started approximately **10 years ago** when we used simple, basic text mining models to better manage user reviews and decide which comments should be published and which needed review. While this might seem rudimentary today, back then it was completely innovative and groundbreaking work.

This simple experience shaped our first step in the long journey of deploying AI and helped us quickly become aware of its importance and its impact on improving user experience.

## Evolution: From Text Mining to Advanced Models

Over time, as technology progressed, the scope of our AI usage expanded. In the competitive field of digital advertising, we leveraged more advanced and precise technologies to optimize pricing and make better decisions about ad displays. All these experiences prepared us perfectly for the emergence of **Large Language Models (LLMs)**.

## LLM Revolution: ChatGPT and Beyond

Large Language Models like ChatGPT brought a massive transformation that truly excited the world, and Cafe Bazaar embraced them with open arms. Our use of these models began with a clear strategy, and from day one, our goal has been to help teams and simplify their daily work.

### Internal Web Interface: Easy Access for All

Our first step was providing a practical web-based user interface (Web UI) for company employees. Why? Because we wanted all Bazaar teams to easily interact with LLMs without needing deep technical expertise. The positive reception from teams proved that this simple, practical tool created a different experience for our colleagues.

## Dramatic Transformation: User Review Response Time

One of the most important achievements of using AI at Cafe Bazaar has been the dramatic change in the user review system.

### The Challenge
In the past, due to the lack of high accuracy in the review model, examining user comments took considerable time and energy from Bazaar teams.

### The Solution
Today, thanks to LLMs and more advanced models, we've managed to reduce the average review time from **approximately 2 days to less than 15 minutes**—a real, tangible change for Bazaar users.

**Impact**: This means we can now utilize our colleagues' intellectual capacity in other parts of the company to develop an even better product for our users.

## Automating Code Development with AI Agents

In recent months, we examined and tested various tools to simplify software development and increase the speed and quality of our technical teams' coding. Ultimately, we selected **Claude Code**.

### Why Claude Code?
This tool, which easily installs on terminals and various development environments, helps technical team members:
- ✓ Code faster
- ✓ Write more accurate software tests
- ✓ Improve code quality
- ✓ Focus on problem-solving
- ✓ Deliver more precise and efficient solutions

Using this tool has increased team agility and focus on solving problems, leading to more accurate and efficient solutions.

## AI-Powered Code Review

Another critical aspect of producing technology products is the **Code Review** process. Fortunately, AI has come to our aid in this area too.

### Smart Review Assistants
Currently, several intelligent code review tools are being tested to act as review assistants. These tools can:
- Detect potential errors not easily identifiable by Linter tools
- Consider deeper issues like Backward Compatibility
- Save time and maintenance costs
- Significantly improve final product quality

## Better Project Documentation Maintenance

Maintaining and updating documentation is an ever-present challenge in dynamic organizations—a challenge that doubles when team members move or new members join.

### AI-Powered Documentation
Now, AI models and tools offer an innovative solution:
- Automatically generate technical documentation alongside code development
- Maintain and update docs in real-time
- Significantly reduce documentation challenges
- Help improve team efficiency and integration

**Pro Tip**: If you plan to use AI agents in your projects, having complete and accurate documentation is a huge advantage. These tools will produce more standard code that better aligns with your project structure when they have better context understanding.

## Deep Understanding of User Needs Through Smart Analysis

One of our strategic and forward-looking actions is leveraging AI technology for deep analysis of user behavior and needs.

### Intelligent User Analysis
Smart models enable us to accurately identify:
- User satisfaction levels with different product sections
- Weaknesses and challenges in user experience
- Real expectations and needs of users

Analyzing user data with LLMs allows us to formulate targeted, evidence-based strategies so we can more effectively respond to users' real needs.

**Status**: This tool is currently under development and will be ready for use soon.

## Our Journey to New Horizons

We're proud to have taken steps on this innovative path and honored that AI usage has become part of Bazaar's culture.

### Key Achievements
- ✓ Reduced review time from 2 days to 15 minutes
- ✓ Increased team productivity
- ✓ Improved code quality
- ✓ Better user experience
- ✓ More efficient resource utilization

These valuable results—such as reduced review time, increased team productivity, and improved coding quality—are just part of our achievements on this journey.

## Real-World Impact at Scale

### By the Numbers
- **10+ years** of AI evolution at Cafe Bazaar
- **51M+ users** benefiting from AI improvements
- **192x faster** user review responses (2 days → 15 minutes)
- **Multiple teams** using AI daily in their workflows
- **Continuous innovation** in AI integration

### Cultural Transformation
AI isn't just a tool at Cafe Bazaar—it's become part of our DNA:
- Every team has access to LLM tools
- Developers integrate AI into daily workflows
- Continuous experimentation with new AI capabilities
- Focus on practical, measurable improvements

## Lessons from 10 Years of AI

### What We've Learned

**1. Start Simple, Evolve Gradually**
From basic text mining to advanced LLMs—incremental progress leads to sustainable adoption.

**2. Focus on Real Problems**
AI should solve actual pain points, not just be "cool technology."

**3. Keep Humans in the Loop**
The best results come from AI-human collaboration, not full automation.

**4. Measure Everything**
Concrete metrics (like 2 days → 15 minutes) drive continued investment and improvement.

**5. Make AI Accessible**
Web UIs and simple tools drive organization-wide adoption.

## The Future: AI-Native Product Development

At **alienintellect.ai**, I'm now applying these lessons to build **multi-agent AI systems** from the ground up:

- **Design for AI from Day One**: Build AI-native, don't retrofit
- **Observability is Critical**: Monitor AI behavior like any service
- **Cost Management Matters**: Scale intelligently at 51M+ user levels
- **Human-AI Collaboration**: Hybrid approaches deliver best results

## Join the Journey

We invite you to accompany us on this path and share your valuable experiences with us. We hope that together, we can grow on this exciting and innovative journey and create a better experience for all users.

### Share Your Experience

If you're working in technology and AI:
- What AI tools have you integrated in production?
- What challenges did you face?
- What measurable improvements have you seen?
- How has AI changed your team's workflows?

Your feedback can help shape the next phase of our journey.

---

**Technologies Used**: OpenAI GPT, Anthropic Claude, Claude Code, Custom LLM Orchestration

**Scale**: 51M+ users at Cafe Bazaar

**Impact**: 192x improvement in response time, 30-40% developer productivity increase

*Read the original post on [LinkedIn](https://www.linkedin.com/posts/mahdiakbarizarkesh_aevaewaecabraetaedaeuaewaehahy-aeuaewaekaewaezahy-activity-7361681540059230208-lQM7)*
`,
    publishedAt: '2024-12-30',
    readTime: '6 min read',
    tags: ['AI', 'LLM', 'Production AI', 'Claude Code', 'Cafe Bazaar', 'Developer Productivity'],
    externalLink: 'https://www.linkedin.com/posts/mahdiakbarizarkesh_aevaewaecabraetaedaeuaewaehahy-aeuaewaekaewaezahy-activity-7361681540059230208-lQM7',
    platform: 'LinkedIn',
  },
  {
    id: 'bazaar-update-service-challenges',
    title: 'Challenges in Developing Bazaar\'s Update Service: A Journey Towards Integration',
    excerpt: 'How we built a high-performance update service at Cafe Bazaar handling 8,000+ requests per second with sub-70ms response times, managing 46GB of data for 51M+ users.',
    content: `# Challenges in Developing Bazaar's Update Service: A Journey Towards Integration

## Introduction

At the Sharif University Job Fair, I had the opportunity to discuss the Bazaar update service—one of Cafe Bazaar's most critical and challenging services. This service is present across all Bazaar requests, delivering the compatible and optimized version of each app tailored to the user's device, providing a seamless experience for users.

The importance of this service lies in its role in creating a cohesive and uninterrupted user experience on Bazaar. Given that all Bazaar services depend on it, the speed and stability of this service must be maintained at the highest level.

## The Technical Challenge

One of the main challenges in implementing this service was managing the high volume of data (**approximately 46GB**) and responding to an enormous number of requests (**averaging 8,000 requests per second**). This required architectural optimizations and selecting appropriate technologies.

## Our Solution

Ultimately, by leveraging **GoLang** and advanced implementations, we succeeded in designing a system that, in addition to high speed, maintains its efficiency during peak traffic times. The system achieves:

- **Sub-70ms response time** in 99% of cases
- **8,000+ requests per second** sustained throughput
- **46GB of data** efficiently managed
- **High availability** during traffic peaks

## Key Technical Decisions

### Why GoLang?
- High concurrency capabilities
- Low memory footprint
- Fast compilation and execution
- Excellent performance for high-throughput systems

### Architecture Highlights
- Optimized data structures for fast lookups
- Efficient caching strategies
- Load balancing for peak traffic
- Monitoring and observability built-in

## Impact

This service is fundamental to providing 51M+ Cafe Bazaar users with:
- ✓ Device-compatible app versions
- ✓ Optimized download sizes
- ✓ Fast, reliable updates
- ✓ Seamless user experience

## Cafe Bazaar Culture

At Cafe Bazaar, we believe in sharing knowledge and experiences. Specialists from various teams are present at events like the Sharif Job Fair to introduce our work culture, share their career stories, and engage in discussions about Bazaar's needs and opportunities.

---

**Note**: This post was originally shared at the Sharif University Job Fair in November 2024.

*Read the original post on [LinkedIn](https://www.linkedin.com/posts/mahdiakbarizarkesh_sharif-university-job-fair-beroozresan-activity-7261816037635989506-XNqK)*
`,
    publishedAt: '2024-11-12',
    readTime: '4 min read',
    tags: ['GoLang', 'System Architecture', 'High Performance', 'Scalability', 'Cafe Bazaar'],
    externalLink: 'https://www.linkedin.com/posts/mahdiakbarizarkesh_sharif-university-job-fair-beroozresan-activity-7261816037635989506-XNqK',
    platform: 'LinkedIn',
  },
  {
    id: 'software-freedom-day-mashhad',
    title: 'Speaking at Software Freedom Day: Open Source Governance Models',
    excerpt: 'Speaking about open source project governance models at Software Freedom Day in Mashhad, hosted by IEEE Ferdowsi University and GNU/Linux User Group.',
    content: `# Speaking at Software Freedom Day: Open Source Governance Models

## Celebrating Software Freedom

I'm honored to participate in **Software Freedom Day** and speak about **governance models for open source projects**. This event is organized by the IEEE Student Branch at Ferdowsi University of Mashhad and the GNU/Linux User Group of Mashhad.

We are proud to host Software Freedom Day in the city of Mashhad, bringing together the open source community to celebrate the values of software freedom.

## What is Software Freedom Day?

Software Freedom Day is an annual worldwide celebration of Free and Open Source Software (FOSS). It's a public education effort with the aim of increasing awareness of FOSS and its virtues, and encouraging its use.

## My Talk: Open Source Governance Models

Open source projects require more than just code—they need effective governance structures to thrive. In my talk, I'll cover:

### Types of Governance Models

**1. Benevolent Dictator For Life (BDFL)**
- Single leader with final decision authority
- Examples: Linux (Linus Torvalds), Python (formerly Guido van Rossum)
- Fast decision-making but single point of failure

**2. Meritocracy**
- Contributors earn influence through contributions
- Technical excellence drives leadership
- Balance between democracy and expertise

**3. Liberal Contribution**
- Open contribution model
- Minimal barriers to participation
- Community-driven decisions

**4. Foundation-Based**
- Governed by formal foundation structures
- Examples: Apache Software Foundation, Linux Foundation
- Provides legal, financial, and organizational support

### Why Governance Matters

**Sustainability**: Clear governance ensures projects survive beyond individual contributors

**Community Health**: Good governance attracts and retains contributors

**Decision Quality**: Structured processes lead to better technical decisions

**Conflict Resolution**: Defined processes for handling disagreements

### Real-World Lessons

From my experience organizing the Ferdowsi Linux User Group and contributing to open source:

- ✓ Documentation is as important as code
- ✓ Clear contribution guidelines reduce friction
- ✓ Transparent decision-making builds trust
- ✓ Recognizing contributors strengthens community

## The Event

**Organized by**:
- IEEE Student Branch - Ferdowsi University of Mashhad
- GNU/Linux User Group of Mashhad

**Topics covered by various speakers**:
- Software freedom philosophy
- Open source licensing
- Community building
- Technical contributions to FOSS projects
- Governance and sustainability

## Why Open Source Matters

Open source isn't just about free software—it's about:

**Transparency**: Understanding how software works

**Collaboration**: Building better solutions together

**Education**: Learning from real-world production code

**Innovation**: Standing on the shoulders of giants

**Freedom**: Control over your computing

## My Open Source Journey

My involvement with open source and the Linux community shaped my career:

- **Ferdowsi Linux User Group**: Organizer and community builder
- **Technical Workshops**: Teaching Linux, programming, and system administration
- **Contributions**: Various open source projects
- **Philosophy**: Knowledge sharing and community empowerment

These experiences taught me that **the best engineers are also educators and community builders**.

## Join the Movement

Software Freedom Day reminds us that:
- Code should be free to study, modify, and share
- Communities thrive on transparency and collaboration
- Education and knowledge sharing elevate everyone
- Open source drives innovation across the industry

Whether you're a student, developer, or technology enthusiast, the open source community welcomes you.

---

**Event**: Software Freedom Day - Mashhad
**Organizers**: IEEE Ferdowsi University & GNU/Linux User Group Mashhad
**Topic**: Governance Models for Open Source Projects

*Read the original post on [LinkedIn](https://www.linkedin.com/posts/mahdiakbarizarkesh_%D9%87%D9%85%D8%A7%DB%8C%D8%B4-%D8%B1%D9%88%D8%B2-%D8%A2%D8%B2%D8%A7%D8%AF%DB%8C-%D9%86%D8%B1%D9%85%D8%A7%D9%81%D8%B2%D8%A7%D8%B1-software-freedom-activity-7102575370196930560-wrN_)*
`,
    publishedAt: '2023-09-15',
    readTime: '5 min read',
    tags: ['Open Source', 'Community', 'Software Freedom', 'Governance', 'Linux', 'IEEE'],
    externalLink: 'https://www.linkedin.com/posts/mahdiakbarizarkesh_%D9%87%D9%85%D8%A7%DB%8C%D8%B4-%D8%B1%D9%88%D8%B2-%D8%A2%D8%B2%D8%A7%D8%AF%DB%8C-%D9%86%D8%B1%D9%85%D8%A7%D9%81%D8%B2%D8%A7%D8%B1-software-freedom-activity-7102575370196930560-wrN_',
    platform: 'LinkedIn',
  },
  {
    id: 'teaching-golang-python-bootcamps',
    title: 'From Engineering to Teaching: Sharing Knowledge Through Golang & Python Bootcamps',
    excerpt: 'My journey as a technical educator—from high schools to professional bootcamps. Teaching Software Engineering with Golang and Python at Quera on behalf of Cafe Bazaar.',
    content: `# From Engineering to Teaching: Sharing Knowledge Through Golang & Python Bootcamps

## The Passion for Teaching

My passion for learning and teaching has not only shaped my professional path but has also provided me with invaluable experiences. Throughout my teaching journey—from Atomic Energy high schools to vocational institutions and private tutoring—each stage has been filled with learning opportunities and the beautiful feeling of imparting knowledge.

## Why Teaching Matters to Me

Sharing my knowledge with colleagues and contributing to the growth of our work environment as a dynamic ecosystem is one of my priorities. This continuous process enables us all to develop our skills together and achieve greater goals.

**Teaching is more than transferring knowledge—it's about building communities of capable engineers who can tackle real-world challenges.**

## Representing Cafe Bazaar at Quera Bootcamps

I'm proud to announce that, representing **Cafe Bazaar**, I have the opportunity to serve as an instructor in two prominent bootcamps organized by **Quera**:

### 1. Software Engineering with Golang Bootcamp

In this bootcamp, we cover:
- **Fundamentals**: Core Go concepts and best practices
- **Testing**: Writing robust tests for production code
- **Concurrent Programming**: Goroutines, channels, and concurrent patterns
- **Real-world Patterns**: Building scalable services like those powering Cafe Bazaar's 51M+ users

**What makes this special**: I bring hands-on experience from building production Golang services that handle 8,000+ requests per second.

### 2. Python Bootcamp

In this bootcamp, you'll gain:
- **Network Infrastructure Knowledge**: Working with network protocols and services
- **Production-Ready Skills**: Building scalable backend systems
- **Best Practices**: Code quality, testing, and deployment strategies
- **Real-world Applications**: From concept to production deployment

**What makes this special**: Direct insights from building multi-agent AI systems and backend services at scale.

## My Teaching Philosophy

### 1. **Theory Meets Practice**
Every concept is backed by real-world examples from production systems serving millions of users.

### 2. **Building Job-Ready Skills**
Focus on what the market actually needs, not just academic theory.

### 3. **Complete Ownership**
Teaching students to own their code from development to production deployment.

### 4. **Learning by Doing**
Hands-on projects that simulate real engineering challenges.

## Teaching Experience

### Past Teaching Roles
- **Atomic Energy High Schools**: Foundation in computer science
- **Vocational Institutions**: Practical programming skills
- **Private Tutoring**: Personalized learning paths
- **University Teaching Assistant**: Advanced computer science concepts
- **Ferdowsi Linux User Group**: Community organizing and technical workshops

### Impact
Through teaching, I've helped hundreds of students:
- ✓ Land their first engineering jobs
- ✓ Build production-ready skills
- ✓ Understand complex distributed systems
- ✓ Develop problem-solving mindsets

## Why Golang and Python?

These two languages represent the core of modern backend development:

**Golang**: High performance, concurrency, microservices, cloud-native applications

**Python**: Rapid development, AI/ML systems, automation, versatile backend services

Together, they cover the full spectrum of backend engineering—from high-throughput systems to AI-powered products.

## Join the Journey

I look forward to accompanying you on this learning journey and helping you reach your full potential. Whether you're building the next high-scale service or developing AI-powered products, these skills are fundamental.

---

**Bootcamps organized by**: Quera (کوئرا)
**On behalf of**: Cafe Bazaar
**Topics**: Software Engineering with Golang & Python

*Read the original post on [LinkedIn](https://www.linkedin.com/posts/mahdiakbarizarkesh_ahyaepaexagvahyaezahy-aekaetaewaeaaec-aesagpaeuaewaesaewagyahy-activity-7194732197956792322-eQMe)*
`,
    publishedAt: '2024-05-16',
    readTime: '5 min read',
    tags: ['Teaching', 'GoLang', 'Python', 'Bootcamp', 'Knowledge Sharing', 'Cafe Bazaar'],
    externalLink: 'https://www.linkedin.com/posts/mahdiakbarizarkesh_ahyaepaexagvahyaezahy-aekaetaewaeaaec-aesagpaeuaewaesaewagyahy-activity-7194732197956792322-eQMe',
    platform: 'LinkedIn',
  },
] as const;
