import {
  ServerIcon,
  AcademicCapIcon,
  BriefcaseIcon,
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
    metric: '10K+',
    label: 'Requests/Second',
    description: 'Architected at Cafe Bazaar',
    icon: ServerIcon,
  },
  {
    id: 'users-platform',
    metric: '51M+',
    label: 'User Platform',
    description: 'Worked on Cafe Bazaar products',
    icon: UserGroupIcon,
  },
  {
    id: 'years-experience',
    metric: '7',
    label: 'Years Experience',
    description: 'From Backend to Product',
    icon: BriefcaseIcon,
  },
  {
    id: 'academic-achievement',
    metric: '4.0',
    label: 'Perfect GPA',
    description: 'Sharif University - Top 1%',
    icon: AcademicCapIcon,
  },
] as const;

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'ai-product-stack',
    category: 'AI Product Stack & Multi-Agent Systems',
    skills: [
      'Multi-Agent System Architecture',
      'Prompt Engineering & Model Optimization',
      'RAG & Vector Databases',
      'Agentic AI Workflows & MCP',
      'Function Calling & Structured Outputs',
      'AI Observability & LLM Eval',
    ],
  },
  {
    id: 'product-leadership',
    category: 'Product Management & Leadership',
    skills: [
      'Technical Product Management',
      '0→1 Product to Product-Market Fit',
      'Cross-Functional Team Leadership',
      'Team Building & Mentorship',
      'Process Standardization',
      'Scrum, Kanban & Agile',
    ],
  },
  {
    id: 'backend-engineering',
    category: 'Software Engineering: Idea to Product',
    skills: [
      'Production-Ready Scalable Code (Golang)',
      'Converting Ideas to Running Products',
      'Python, C++, Scala, Django',
      'Microservices & Distributed Systems',
      'gRPC & REST API Development',
    ],
  },
  {
    id: 'infrastructure',
    category: 'Kubernetes & Cloud Infrastructure',
    skills: [
      'Kubernetes Orchestration',
      'Docker Containerization',
      'GitLab CI/CD Pipelines',
      'Prometheus & Grafana',
      'Performance Optimization',
    ],
  },
  {
    id: 'databases',
    category: 'Databases & Data Systems',
    skills: [
      'PostgreSQL',
      'Redis Caching',
      'Elasticsearch',
      'MongoDB',
      'Apache Kafka',
    ],
  },
  {
    id: 'cloud-architecture',
    category: 'Cloud & Distributed Systems',
    skills: [
      'Google Cloud Platform',
      'ArvanCloud',
      'Distributed Systems Design',
      'Scalability Engineering',
      'System Architecture',
    ],
  },
  {
    id: 'research',
    category: 'Academic Research',
    skills: [
      'Blockchain & Healthcare',
      'Fog Computing',
      'Workflow Optimization',
      '3 Published Papers',
      'Springer Journal Publication',
    ],
  },
] as const;
