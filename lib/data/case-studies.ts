import type { ComponentType } from 'react';
import { ChartBarIcon, CodeBracketIcon, CpuChipIcon, DocumentTextIcon, RocketLaunchIcon, UserGroupIcon } from '@heroicons/react/24/outline';

export type CompanyId = 'alien-intellect' | 'cafe-bazaar';

/** The ids of SKILL_CATEGORIES in lib/data/homepage.ts. */
export type SkillCategoryId =
  | 'technical-leadership'
  | 'backend-engineering'
  | 'ai-agents'
  | 'databases'
  | 'infrastructure'
  | 'product-delivery';

export interface CaseStudy {
  id: string;
  title: string;
  /** Short form for cross-links, where the full title is too long. */
  shortTitle: string;
  companyId: CompanyId;
  company: string;
  challenge?: string;
  solution: string;
  results: readonly string[];
  technologies?: readonly string[];
  /** Skill categories this case study is the evidence for. */
  skills: readonly SkillCategoryId[];
  /** Ids of the case studies that share a service, a team or a decision. */
  related: readonly string[];
  /** Id of the site article that tells the longer story. */
  article?: string;
  icon: ComponentType<{ className?: string }>;
  color: 'primary' | 'accent';
}

/**
 * Career facts come from the main resume (see docs/CONTENT_GUIDE.md).
 * Keep every claim here identical to it.
 */
export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: 'oktai-agent-platform',
    article: 'unifying-production-ai-agent',
    title: 'OKTAI agent platform',
    shortTitle: 'OKTAI agent platform',
    companyId: 'alien-intellect',
    company: 'Alien Intellect',
    challenge: 'OKTAI passed work between five LangGraph contexts. At each handoff, the next context could miss constraints or repeat work the user had already seen.',
    solution: 'I led a one-month rewrite in Python on AWS. We replaced five LangGraph contexts with a single agent on the Claude Agent SDK. I wrote persistent memory and retrieval-augmented generation (RAG), including source citations, so users could resume across chats and check answers against their documents.',
    results: [
      'Users could describe a task once and let the agent handle the steps.',
      'We took the platform to private beta.',
    ],
    technologies: ['Python', 'LangGraph', 'Claude Agent SDK', 'Kubernetes', 'AWS'],
    skills: ['ai-agents', 'backend-engineering'],
    related: ['agent-evals', 'skill-factory', 'engineering-team'],
    icon: RocketLaunchIcon,
    color: 'primary',
  },
  {
    id: 'skill-factory',
    title: 'Skill Factory: an evaluation loop for agent skills',
    shortTitle: 'Skill Factory',
    companyId: 'alien-intellect',
    company: 'Alien Intellect',
    challenge: 'An agent skill can look right in a demo and still fail on a real task.',
    solution: 'I built Skill Factory to test when a skill should trigger and when it should stay out of the way. It uses failed runs to revise and retest the skill.',
    results: [
      'Agent tasks cost less and run faster.',
      'A skill ships after it passes on unseen prompts and in an end-to-end run.',
    ],
    technologies: ['Agent evaluation', 'Claude Agent SDK'],
    skills: ['ai-agents', 'product-delivery'],
    related: ['agent-evals', 'oktai-agent-platform'],
    icon: DocumentTextIcon,
    color: 'primary',
  },
  {
    id: 'engineering-team',
    article: 'growing-a-team-and-reviewing-code',
    title: 'Growing the engineering team',
    shortTitle: 'Team growth',
    companyId: 'alien-intellect',
    company: 'Alien Intellect',
    challenge: 'As the OKTAI team grew, I needed a consistent way to interview engineers and help them get started.',
    solution: 'I wrote a hiring rubric and ran two-stage interviews. I introduced a first-week ticket and a buddy for each joiner. I also wrote the team\'s code review rules, with an AI pass before an engineer\'s review, and used reviews to train new engineers.',
    results: [
      'The engineering team grew from 2 to 11 in one year.',
    ],
    skills: ['technical-leadership', 'product-delivery'],
    related: ['agent-evals', 'oktai-agent-platform'],
    icon: UserGroupIcon,
    color: 'primary',
  },
  {
    id: 'experiment-assignment',
    article: 'one-ab-test-standard-across-services',
    title: 'One A/B testing standard across services',
    shortTitle: 'A/B testing standard',
    companyId: 'cafe-bazaar',
    company: 'Cafe Bazaar',
    challenge: 'Each service assigned users to test groups on its own. A user could end up in different groups across services, and one experiment could interfere with another.',
    solution: 'I wrote a shared hashing library that each service ran locally. Each service hashed the user ID and took the remainder after dividing by 100, so the bucket was a stable number from 0 through 99. One range was the same group across all Cafe Bazaar services, with no extra network call.',
    results: [
      'A team could assign 10 percent of the bucket space to one test. A user in that range saw the same variant in every service.',
    ],
    technologies: ['Deterministic hashing', 'A/B testing'],
    skills: ['backend-engineering', 'product-delivery'],
    related: ['rps-architecture'],
    icon: CodeBracketIcon,
    color: 'accent',
  },
  {
    id: 'agent-evals',
    article: 'writing-rubrics-for-ai-output',
    title: 'Agent evals for OKTAI',
    shortTitle: 'Agent evals',
    companyId: 'alien-intellect',
    company: 'Alien Intellect',
    challenge: 'A new model or prompt could break a task that already worked, even when the new behavior looked good in a demo.',
    solution: 'I wrote regression cases and used a language model to score answers against a rubric. I required production eval results before calling an agent change done.',
    results: [
      'While testing a model change, we found that one provider rejected a tool setting before its model could answer. We enabled that setting only for tiers where every model supported it. Each tier then answered a test request on the release build.',
    ],
    technologies: ['Agent evals', 'Regression testing', 'Prompt and context engineering'],
    skills: ['ai-agents', 'product-delivery'],
    related: ['skill-factory', 'oktai-agent-platform'],
    icon: DocumentTextIcon,
    color: 'accent',
  },
  {
    id: 'rps-architecture',
    article: 'cafe-bazaar-update-service-at-10000-rps',
    title: 'Cafe Bazaar update service',
    shortTitle: 'Update service',
    companyId: 'cafe-bazaar',
    company: 'Cafe Bazaar',
    challenge: 'Different pages in Cafe Bazaar had to give the same answer when a user checked which app version would run on their phone. The platform served 51M+ users.',
    solution: 'After researching Android compatibility, I designed a Go service that checked for updates and device compatibility in one request, to reduce failed installs. It kept a 46 GB dataset in memory and processed requests with pre-processing and distributed synchronization. It used gRPC for service calls and Kubernetes to scale out at peak traffic.',
    results: [
      'The update service handled 10,000+ requests per second at peak, with p99 latency under 70 ms and 99.9% uptime on the main endpoint.',
    ],
    technologies: ['Go', 'gRPC', 'Kubernetes'],
    skills: ['backend-engineering', 'infrastructure'],
    related: ['app-details-resilience', 'experiment-assignment'],
    icon: CpuChipIcon,
    color: 'accent',
  },
  {
    id: 'service-consolidation',
    article: 'cafe-bazaar-service-consolidation',
    title: 'Merging services with domain-driven design',
    shortTitle: 'Service merges',
    companyId: 'cafe-bazaar',
    company: 'Cafe Bazaar',
    challenge: 'Related business logic lived in separate services, so changes crossed service boundaries.',
    solution: 'I merged microservices that depended on each other in business terms into single services, using domain-driven design. That made later changes easier.',
    results: [
      'The code was easier to change. Comparing one week before release with one week after, average memory use fell about 75% and average response time fell 80%.',
    ],
    technologies: ['Go', 'Python', 'Domain-driven design', 'Grafana', 'Metabase'],
    skills: ['backend-engineering', 'technical-leadership'],
    related: ['rps-architecture', 'app-details-resilience'],
    icon: CodeBracketIcon,
    color: 'primary',
  },
  {
    id: 'app-details-resilience',
    title: 'Keeping app details available when the ad service fails',
    shortTitle: 'App details availability',
    companyId: 'cafe-bazaar',
    company: 'Cafe Bazaar',
    challenge: 'Monitoring, Sentry and distributed tracing showed that an ad-service failure could slow the app-details page and cause HTTP 500s.',
    solution: 'I built the Go backend that assembled app details by calling several microservices in parallel, with a circuit breaker so pages kept loading when the ad service failed.',
    results: ['Users could still open app details during an ad outage.'],
    technologies: ['Go', 'Circuit breaker', 'Distributed tracing'],
    skills: ['backend-engineering', 'infrastructure'],
    related: ['rps-architecture', 'ticket-routing'],
    icon: CpuChipIcon,
    color: 'accent',
  },
  {
    id: 'ticket-routing',
    title: 'Routing tickets with a knowledge graph of microservices',
    shortTitle: 'Ticket routing',
    companyId: 'cafe-bazaar',
    company: 'Cafe Bazaar',
    solution: 'I built a knowledge graph of Cafe Bazaar\u2019s microservices that recorded what each one was and what it did.',
    results: ['Each incoming ticket went to the related service.'],
    technologies: ['Knowledge graphs', 'Microservices'],
    skills: ['backend-engineering', 'ai-agents'],
    related: ['app-details-resilience'],
    icon: CpuChipIcon,
    color: 'accent',
  },
  {
    id: 'spark-migration',
    title: 'Rewriting PySpark jobs in Scala',
    shortTitle: 'Spark jobs in Scala',
    companyId: 'cafe-bazaar',
    company: 'Cafe Bazaar',
    challenge: 'Python serialization added overhead to existing Spark jobs.',
    solution: 'I traced what the old jobs produced, rewrote them in Scala and added logs for the team maintaining them. I used Spark execution plans to tune partitioning and compared both versions in parallel for a week before switching.',
    results: ['CPU use per job, measured in Grafana, fell to about one-seventh of baseline.'],
    technologies: ['Apache Spark', 'Scala', 'PySpark', 'Grafana'],
    skills: ['databases', 'backend-engineering'],
    related: ['service-consolidation'],
    icon: CodeBracketIcon,
    color: 'primary',
  },
  {
    id: 'review-workflow',
    article: 'ai-llm-cafe-bazaar',
    title: 'Answering user reviews with language models',
    shortTitle: 'Review answers',
    companyId: 'cafe-bazaar',
    company: 'Cafe Bazaar',
    solution: 'I brought language models into the review workflow and rolled out Claude Code across engineering for development and testing.',
    results: ['The time to answer a user review fell from about two days to under 15 minutes.'],
    technologies: ['Language models', 'Claude Code'],
    skills: ['ai-agents', 'product-delivery'],
    related: ['skill-factory', 'agent-evals'],
    icon: ChartBarIcon,
    color: 'primary',
  },
  {
    id: 'payment-wallet-platform',
    article: 'wallet-transaction-success-at-cafe-bazaar',
    title: 'Payment and wallet platform as a state machine',
    shortTitle: 'Payment and wallet platform',
    companyId: 'cafe-bazaar',
    company: 'Cafe Bazaar',
    solution: 'I designed the payment and wallet platform as a state machine, so invalid transitions could not happen.',
    results: ['The system could recover from unexpected states, and support calls fell.'],
    skills: ['databases', 'backend-engineering'],
    related: ['service-consolidation'],
    icon: ChartBarIcon,
    color: 'accent',
  },
];

/** Articles that tell the same work as a case study but are not that study's main article. */
export const ARTICLE_CASE_STUDY: Readonly<Record<string, string>> = {
  'rag-that-cites-sources': 'oktai-agent-platform',
  'agent-memory-that-survives': 'oktai-agent-platform',
  'when-a-production-agent-change-is-done': 'agent-evals',
  'bringing-ai-into-an-engineering-team': 'engineering-team',
  'bazaar-update-service-challenges': 'rps-architecture',
};

export function caseStudyById(id: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.id === id);
}

/** Resolves the ids a page lists. An id that no entry has stops the build. */
export function caseStudiesByIds(ids: readonly string[]): readonly CaseStudy[] {
  return ids.map((id) => {
    const study = caseStudyById(id);
    if (!study) throw new Error(`Unknown case study id: ${id}`);
    return study;
  });
}

export function caseStudiesForSkill(skill: SkillCategoryId): readonly CaseStudy[] {
  return CASE_STUDIES.filter((study) => study.skills.includes(skill));
}

export function caseStudiesForCompany(companyId: CompanyId): readonly CaseStudy[] {
  return CASE_STUDIES.filter((study) => study.companyId === companyId);
}

export function caseStudyForArticle(articleId: string): CaseStudy | undefined {
  return caseStudyById(ARTICLE_CASE_STUDY[articleId] ?? '')
    ?? CASE_STUDIES.find((study) => study.article === articleId);
}
