import type { Metadata } from 'next';
import { ArrowRightIcon, ChartBarIcon, CodeBracketIcon, CpuChipIcon, DocumentTextIcon, RocketLaunchIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Portfolio | Mehdi Akbari Zarkesh - Case Studies & Projects',
  description: '10K RPS architecture, worked on products with 51M+ users at Cafe Bazaar, Python to Go migration, microservices consolidation. Real-world case studies.',
  openGraph: {
    title: 'Portfolio - Mehdi Akbari Zarkesh',
    description: '10K RPS architecture, products with 51M+ users, Python to Go migration, microservices consolidation.',
  },
};

interface CaseStudy {
  id: string;
  title: string;
  company: string;
  role: string;
  duration: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  icon: React.ComponentType<{ className?: string }>;
  color: 'primary' | 'accent';
}

const caseStudies: CaseStudy[] = [
  {
    id: 'ai-mvp-development',
    title: 'AI-Powered MVP: Concept to Closed Beta',
    company: 'Co-Planet',
    role: 'Technical Product Manager',
    duration: '2022-Present',
    challenge: 'Lead end-to-end product development from concept to closed beta launch for an AI-powered creative platform. Build and integrate multiple AI models (lyric generation, image generation, music composition) while leading cross-functional teams and incorporating early adopter feedback.',
    solution: 'Architected multi-agent system combining prompt engineering, RAG, and function calling for creative AI workflows. Led MVP development with iterative design cycles based on early adopter feedback. Implemented AI observability and evaluation frameworks for model performance. Coordinated cross-functional teams across engineering, design, and product using Agile methodologies.',
    results: [
      'Successfully launched closed beta with integrated AI models',
      'Built multi-agent system for creative content generation',
      'Implemented RAG and vector databases for context-aware generation',
      'Established AI evaluation and benchmarking frameworks',
      'Led cross-functional team through 0→1 product development',
      'Incorporated feedback from early adopters into iterative releases',
    ],
    technologies: ['Multi-Agent Systems', 'RAG', 'Vector Databases', 'Prompt Engineering', 'LLM Eval', 'Function Calling', 'AI Observability'],
    icon: RocketLaunchIcon,
    color: 'primary',
  },
  {
    id: 'rps-architecture',
    title: '10,000 Requests Per Second Architecture',
    company: 'Cafe Bazaar',
    role: 'Senior Software Engineer',
    duration: '2020-2022',
    challenge: 'Design and implement a high-performance architecture capable of handling 10,000 requests per second while serving 51+ million users globally. The existing system was experiencing performance bottlenecks and needed a complete architectural overhaul.',
    solution: 'Led the design and implementation of a distributed microservices architecture with strategic optimizations: implemented efficient caching layers with Redis, designed horizontal scaling strategies with Kubernetes, optimized database queries and indexing, and used gRPC for inter-service communication to reduce latency.',
    results: [
      'Successfully achieved 10,000+ requests per second throughput',
      'Reduced average response time by 65%',
      'Maintained 99.9% uptime on products serving 51M+ users',
      'Enabled seamless horizontal scaling during traffic spikes',
      'Implemented comprehensive monitoring with Prometheus and Grafana',
    ],
    technologies: ['Golang', 'Kubernetes', 'Redis', 'PostgreSQL', 'gRPC', 'Prometheus', 'Grafana'],
    icon: CpuChipIcon,
    color: 'primary',
  },
  {
    id: 'python-go-migration',
    title: 'Strategic Python to Golang Migration',
    company: 'Cafe Bazaar',
    role: 'Senior Software Engineer',
    duration: '2020-2022',
    challenge: 'Critical services written in Python were facing scalability issues and performance bottlenecks. The system needed to handle increasing load while maintaining service quality for millions of users.',
    solution: 'Led a strategic migration of key services from Python to Go, focusing on high-traffic services first. Implemented comprehensive testing strategies, gradual rollout with feature flags, and extensive performance profiling using gprof. Established best practices for Go development across the organization.',
    results: [
      'Reduced memory usage by 75% across migrated services',
      'Improved response times by 80% on average',
      'Achieved better CPU utilization and concurrent request handling',
      'Created reusable Go libraries and patterns for future development',
      'Successfully migrated 15+ critical services with zero downtime',
    ],
    technologies: ['Golang', 'Python', 'gprof', 'Docker', 'GitLab CI/CD', 'Kubernetes'],
    icon: CodeBracketIcon,
    color: 'accent',
  },
  {
    id: 'microservices-consolidation',
    title: 'Microservices Architecture Optimization',
    company: 'Cafe Bazaar',
    role: 'Senior Software Engineer',
    duration: '2020-2022',
    challenge: 'The system had evolved into an over-fragmented microservices architecture with inefficiently separated services. This created unnecessary network overhead, complex deployments, and difficult-to-maintain codebases.',
    solution: 'Led the initiative to analyze service boundaries and consolidate inefficiently separated microservices. Identified services with tight coupling, merged them strategically, and redesigned APIs for better service boundaries. Implemented domain-driven design principles for clearer service definitions.',
    results: [
      'Reduced total number of services by 40% without losing functionality',
      'Decreased inter-service network calls by 60%',
      'Simplified deployment processes and reduced CI/CD time by 50%',
      'Improved system maintainability and developer productivity',
      'Reduced infrastructure costs by 30%',
    ],
    technologies: ['Golang', 'Kubernetes', 'gRPC', 'REST APIs', 'Docker', 'Helm'],
    icon: RocketLaunchIcon,
    color: 'primary',
  },
  {
    id: 'documentation-system',
    title: 'Documentation Generation System',
    company: 'Cafe Bazaar',
    role: 'Software Engineer',
    duration: '2017-2020',
    challenge: 'With rapid team growth and increasing system complexity, maintaining up-to-date documentation became a major challenge. Manual documentation was often outdated and developers spent significant time searching for information.',
    solution: 'Developed an automated documentation generation system that extracted API documentation from code comments, generated interactive API references, and created system architecture diagrams. Integrated with CI/CD pipeline to ensure documentation was always current.',
    results: [
      'Automated 80% of documentation workflow',
      'Reduced onboarding time for new developers by 60%',
      'Created single source of truth for API documentation',
      'Improved cross-team communication and knowledge sharing',
      'System adopted organization-wide at Cafe Bazaar',
    ],
    technologies: ['Golang', 'Markdown', 'GitLab CI/CD', 'Swagger/OpenAPI', 'Static Site Generators'],
    icon: DocumentTextIcon,
    color: 'accent',
  },
  {
    id: 'complete-ownership',
    title: 'Complete Ownership Philosophy Implementation',
    company: 'Cafe Bazaar',
    role: 'Software Engineer → Senior Software Engineer',
    duration: '2017-2022',
    challenge: 'Build a culture where engineers take complete ownership of their services from development to production, including deployment, monitoring, and data-driven decision making.',
    solution: 'Implemented "zero to 100" ownership model where engineers owned their entire stack: wrote services, managed CI/CD pipelines, self-managed Kubernetes deployments, dockerized applications, monitored with Prometheus/Grafana, and ran A/B tests for data-driven decisions.',
    results: [
      'Increased deployment frequency from monthly to daily',
      'Reduced mean time to recovery (MTTR) by 70%',
      'Improved system reliability and uptime to 99.9%',
      'Enhanced developer autonomy and job satisfaction',
      'Created culture of accountability and continuous improvement',
      'Data-driven decision making became standard practice',
    ],
    technologies: ['Kubernetes', 'Docker', 'GitLab CI/CD', 'Prometheus', 'Grafana', 'A/B Testing Tools'],
    icon: UserGroupIcon,
    color: 'primary',
  },
  {
    id: 'payment-wallet-platform',
    title: 'Payment & Wallet Platform at Scale',
    company: 'Cafe Bazaar',
    role: 'Software Engineer',
    duration: '2017-2020',
    challenge: 'Build and maintain a payment and wallet system serving 51+ million Persian-speaking users globally with high reliability, security, and performance requirements.',
    solution: 'Developed robust payment processing services with comprehensive error handling, implemented secure wallet management with audit trails, designed idempotent APIs to handle network issues, and created real-time monitoring dashboards for transaction tracking.',
    results: [
      'Successfully served 51+ million users globally',
      'Processed millions of transactions with 99.99% success rate',
      'Achieved zero critical security incidents',
      'Implemented comprehensive fraud detection mechanisms',
      'Built scalable infrastructure handling peak loads during promotions',
    ],
    technologies: ['Golang', 'PostgreSQL', 'Redis', 'Kafka', 'Elasticsearch', 'Kubernetes'],
    icon: ChartBarIcon,
    color: 'accent',
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white dark:from-neutral-900 dark:to-neutral-950">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white">
              Portfolio & Case Studies
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-300">
              Real-world impact: From 10K RPS architectures to products serving 51M+ users at Cafe Bazaar
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section">
        <div className="container-custom">
          <div className="space-y-16">
            {caseStudies.map((study, index) => {
              const Icon = study.icon;
              return (
                <div key={study.id} className="max-w-5xl mx-auto">
                  <div className="glass rounded-3xl p-8 md:p-12">
                    {/* Header */}
                    <div className="flex items-start gap-6 mb-8">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                        study.color === 'primary'
                          ? 'bg-primary-100 dark:bg-primary-900/30'
                          : 'bg-accent-100 dark:bg-accent-900/30'
                      }`}>
                        <Icon className={`w-8 h-8 ${
                          study.color === 'primary'
                            ? 'text-primary-600 dark:text-primary-400'
                            : 'text-accent-600 dark:text-accent-400'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-2">
                          {study.title}
                        </h2>
                        <div className="flex flex-wrap gap-4 text-sm md:text-base text-neutral-600 dark:text-neutral-400">
                          <span className="font-medium">{study.company}</span>
                          <span>•</span>
                          <span>{study.role}</span>
                          <span>•</span>
                          <span>{study.duration}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-6">
                      {/* Challenge */}
                      <div>
                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3">
                          Challenge
                        </h3>
                        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                          {study.challenge}
                        </p>
                      </div>

                      {/* Solution */}
                      <div>
                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3">
                          Solution
                        </h3>
                        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                          {study.solution}
                        </p>
                      </div>

                      {/* Results */}
                      <div>
                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3">
                          Results & Impact
                        </h3>
                        <ul className="space-y-2">
                          {study.results.map((result, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <ArrowRightIcon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                                study.color === 'primary'
                                  ? 'text-primary-600 dark:text-primary-400'
                                  : 'text-accent-600 dark:text-accent-400'
                              }`} />
                              <span className="text-neutral-600 dark:text-neutral-300">{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3">
                          Technologies Used
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {study.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 text-sm font-medium rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  {index < caseStudies.length - 1 && (
                    <div className="mt-16 border-t border-neutral-200 dark:border-neutral-800" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-b from-white to-primary-50 dark:from-neutral-950 dark:to-neutral-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
              Ready to Build Something Great?
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300">
              Let&apos;s discuss how we can architect scalable systems and build high-performing teams together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
            >
              Get in Touch
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
