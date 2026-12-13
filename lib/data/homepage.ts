import {
  AcademicCapIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  RocketLaunchIcon,
  ServerIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import type { ComponentType } from 'react';

export interface Highlight {
  id: string;
  metric: string;
  label: string;
  description: string;
  /** Page section that shows the evidence. */
  href: string;
  icon: ComponentType<{ className?: string }>;
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: readonly string[];
}

export const HIGHLIGHTS: readonly Highlight[] = [
  {
    id: 'engineering-team',
    metric: '2 to 11',
    label: 'Engineers in one year',
    description: 'Alien Intellect',
    href: '/portfolio/#engineering-team',
    icon: UserGroupIcon,
  },
  {
    id: 'agent-runtime',
    metric: '5 to 1',
    label: 'Agent contexts merged into one shared runtime',
    description: 'Alien Intellect, in a one-month rewrite',
    href: '/portfolio/#oktai-agent-platform',
    icon: RocketLaunchIcon,
  },
  {
    id: 'requests-per-second',
    metric: '10,000+',
    label: 'Requests per second at peak',
    description: 'Cafe Bazaar update service',
    href: '/portfolio/#rps-architecture',
    icon: ServerIcon,
  },
  {
    id: 'service-merges',
    metric: '75%',
    label: 'Lower average memory use after service merges',
    description: 'Cafe Bazaar, one week before and after release',
    href: '/portfolio/#service-consolidation',
    icon: ChartBarIcon,
  },
  {
    id: 'review-workflow',
    metric: '15 min',
    label: 'To answer a user review, down from about two days',
    description: 'Cafe Bazaar, language models in the review workflow',
    href: '/portfolio/#review-workflow',
    icon: ChatBubbleLeftRightIcon,
  },
  {
    id: 'research',
    metric: '3',
    label: 'Published papers, one as first author',
    description: 'IEEE CPSAT, Scientia Iranica, Springer',
    href: '/research/#publications',
    icon: AcademicCapIcon,
  },
] as const;

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'technical-leadership',
    category: 'Technical leadership',
    skills: [
      'Engineering management',
      'System design and architecture',
      'Code review and mentoring',
      'Technical hiring and interviews',
      'Team building and onboarding',
    ],
  },
  {
    id: 'backend-engineering',
    category: 'Backend engineering',
    skills: [
      'Go, Python',
      'gRPC and REST APIs',
      'Distributed systems and microservices',
      'Kafka and service events',
      'Domain-driven design and service merges',
    ],
  },
  {
    id: 'ai-agents',
    category: 'AI agent systems',
    skills: [
      'Agent architecture and tool calling',
      'LangGraph and Claude Agent SDK',
      'Retrieval-augmented generation (RAG)',
      'Prompt and context engineering',
      'Agent evals and regression testing',
      'Claude Code for development and test writing',
      'Agent evaluation loops',
    ],
  },
  {
    id: 'databases',
    category: 'Data and payments',
    skills: [
      'PostgreSQL, Redis',
      'Indexing and caching',
      'Apache Spark, PySpark and Scala',
      'Payment and wallet platforms',
    ],
  },
  {
    id: 'infrastructure',
    category: 'Cloud and observability',
    skills: [
      'Kubernetes and Docker',
      'AWS and Google Cloud',
      'CI/CD',
      'Prometheus and Grafana',
      'Alerting and on-call response',
    ],
  },
  {
    id: 'product-delivery',
    category: 'Product delivery',
    skills: [
      'Roadmaps and prioritization',
      'Beta releases and user feedback',
      'Scrum, QA and release criteria',
    ],
  },
] as const;
