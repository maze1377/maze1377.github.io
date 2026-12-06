import {
  ServerIcon,
  ChartBarIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import type { ComponentType } from 'react';

export interface Highlight {
  id: string;
  metric: string;
  label: string;
  description: string;
  caseStudyId: string;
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
    caseStudyId: 'engineering-team',
    icon: UserGroupIcon,
  },
  {
    id: 'requests-per-second',
    metric: '10,000+',
    label: 'Requests per second at peak',
    description: 'Cafe Bazaar update service',
    caseStudyId: 'rps-architecture',
    icon: ServerIcon,
  },
  {
    id: 'wallet-success',
    metric: '99.99%',
    label: 'Wallet API responses without a 5xx error',
    description: 'Cafe Bazaar, measured in Grafana',
    caseStudyId: 'payment-wallet-platform',
    icon: ChartBarIcon,
  },
] as const;

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'technical-leadership',
    category: 'Technical leadership',
    skills: [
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
      'Service migrations and integration testing',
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
    ],
  },
  {
    id: 'databases',
    category: 'Data and payments',
    skills: [
      'PostgreSQL, Redis',
      'Indexing and caching',
      'Apache Spark, PySpark and Scala',
      'Payment and wallet reliability',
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
