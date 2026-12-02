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
  icon: ComponentType<{ className?: string }>;
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: readonly string[];
}

export const HIGHLIGHTS: readonly Highlight[] = [
  {
    id: 'requests-per-second',
    metric: '10,000+',
    label: 'Requests per second at peak',
    description: 'Cafe Bazaar update service',
    icon: ServerIcon,
  },
  {
    id: 'wallet-success',
    metric: '99.99%',
    label: 'Wallet API responses without a 5xx error',
    description: 'Cafe Bazaar, measured in Grafana',
    icon: ChartBarIcon,
  },
  {
    id: 'engineering-team',
    metric: '2 to 11',
    label: 'Engineering team growth',
    description: 'Alien Intellect',
    icon: UserGroupIcon,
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
      'Engineer onboarding',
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
      'Service consolidation and migration',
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
    ],
  },
  {
    id: 'databases',
    category: 'Data and payments',
    skills: [
      'PostgreSQL, Redis',
      'Indexing and caching',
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
      'Release criteria',
    ],
  },
] as const;
