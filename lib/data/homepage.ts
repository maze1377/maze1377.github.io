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
    description: 'Worked on products with 51M+ users at Cafe Bazaar',
    icon: UserGroupIcon,
  },
  {
    id: 'years-experience',
    metric: '+7',
    label: 'Years Experience',
    description: 'Building systems, products & AI platforms',
    icon: BriefcaseIcon,
  },
  {
    id: 'academic-achievement',
    metric: 'Top 1%',
    label: 'Academic Excellence',
    description: 'Rank #1 at Ferdowsi University And Master Sharif University',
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
    category: 'Backend Engineering & Software Development',
    skills: [
      'Production-Ready Scalable Code (Python)',
      'Converting Ideas to Running Products',
      'Golang, C++, Scala, Django',
      'Microservices & Distributed Systems',
      'gRPC & REST API Development',
      'System Design & Architecture',
    ],
  },
  {
    id: 'cloud-infrastructure',
    category: 'Cloud Infrastructure & Distributed Systems',
    skills: [
      'Kubernetes Orchestration & Scaling',
      'Docker Containerization',
      'Google Cloud Platform & ArvanCloud',
      'GitLab CI/CD Pipelines',
      'Distributed Systems Design',
      'Performance Optimization & Monitoring',
    ],
  },
  {
    id: 'databases',
    category: 'Databases & Data Infrastructure',
    skills: [
      'PostgreSQL & Relational Databases',
      'Redis Caching & In-Memory Storage',
      'Elasticsearch & Full-Text Search',
      'MongoDB & Document Stores',
      'Apache Kafka & Event Streaming',
      'Data Architecture & Modeling',
    ],
  },
  {
    id: 'research',
    category: 'Research & Innovation',
    skills: [
      'Blockchain & Healthcare Systems',
      'Fog Computing & Edge Architecture',
      'Workflow Optimization Algorithms',
      '3 Published Papers (Springer)',
      'Academic Research Methodology',
      'Innovation & Thought Leadership',
    ],
  },
] as const;
