import type { Metadata } from 'next';
import { ArrowRightIcon, BriefcaseIcon, ChartBarIcon, CloudIcon, CodeBracketIcon, CogIcon, RocketLaunchIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Services & Consulting | Mehdi Akbari Zarkesh',
  description: 'AI product development, idea-to-product conversion, technical consulting for multi-agent systems, scalable code, product-market fit, and team building. Expert guidance for 0→1 ventures and growth-stage startups.',
  openGraph: {
    title: 'Services & Consulting - Mehdi Akbari Zarkesh',
    description: 'AI product development, idea-to-product conversion, multi-agent systems, scalable code, product-market fit.',
  },
};

interface Service {
  id: string;
  name: string;
  description: string;
  deliverables: string[];
  duration: string;
  icon: React.ComponentType<{ className?: string }>;
  color: 'primary' | 'accent';
}

const services: Service[] = [
  {
    id: 'architecture',
    name: 'System Architecture & Scalability',
    description: 'Design and optimize distributed systems that handle massive scale. Leverage my experience building 10K RPS architectures for products with 51M+ users.',
    deliverables: [
      'Architecture review and optimization recommendations',
      'Scalability roadmap and implementation plan',
      'Performance bottleneck identification and resolution',
      'Database design and optimization strategy',
      'Microservices architecture design and consolidation',
      'Comprehensive technical documentation',
    ],
    duration: '4-8 weeks',
    icon: CogIcon,
    color: 'primary',
  },
  {
    id: 'cloud',
    name: 'Cloud Optimization & Migration',
    description: 'Optimize your cloud infrastructure for cost, performance, and reliability. Expert guidance on GCP, multi-cloud strategies, and containerization.',
    deliverables: [
      'Cloud infrastructure assessment and audit',
      'Cost optimization recommendations (reduce by 30-50%)',
      'Migration strategy and execution plan',
      'Kubernetes deployment and optimization',
      'CI/CD pipeline setup and automation',
      'Monitoring and alerting implementation',
    ],
    duration: '6-12 weeks',
    icon: CloudIcon,
    color: 'accent',
  },
  {
    id: 'team',
    name: 'Team Building & Process Optimization',
    description: 'Build high-performing engineering teams with standardized processes. Implement the complete ownership philosophy for maximum productivity.',
    deliverables: [
      'Team structure and hiring roadmap',
      'Complete ownership methodology implementation',
      'Development process standardization',
      'DevOps culture and best practices',
      'Knowledge sharing and documentation systems',
      'Performance metrics and KPI definition',
    ],
    duration: '8-16 weeks',
    icon: UserGroupIcon,
    color: 'primary',
  },
  {
    id: 'ai',
    name: 'AI Product Stack & Multi-Agent Systems',
    description: 'Expert guidance on modern AI product stack including multi-agent systems architecture, LLM integration, and AI-powered features. Leverage experience building multi-agent systems at Co-Planet.',
    deliverables: [
      'Multi-agent system architecture design',
      'AI product stack selection and integration',
      'LLM-based application development strategy',
      'AI use case identification and prioritization',
      'Modern AI technologies, practices, and services',
      'Performance monitoring and optimization',
    ],
    duration: '6-10 weeks',
    icon: ChartBarIcon,
    color: 'accent',
  },
  {
    id: 'migration',
    name: 'Technology Migration & Modernization',
    description: 'Strategic technology migrations for improved performance and scalability. Proven experience leading Python to Go migrations and microservices consolidation.',
    deliverables: [
      'Technology stack assessment and recommendations',
      'Migration strategy and risk mitigation plan',
      'Proof of concept and benchmarking',
      'Phased migration execution plan',
      'Team training and knowledge transfer',
      'Post-migration optimization and support',
    ],
    duration: '8-16 weeks',
    icon: CodeBracketIcon,
    color: 'primary',
  },
  {
    id: 'startup',
    name: '0→1 Ventures & Growth-Stage Startups',
    description: 'Product management and technical strategy for 0→1 ventures and growth-stage startups. Leverage experience spanning early-stage product development to scaling 51M+ user platforms.',
    deliverables: [
      '0→1 product development strategy',
      'Growth-stage scaling architecture',
      'Technology stack selection and validation',
      'Product-market fit optimization',
      'Team structure and hiring strategy',
      'Ongoing technical advisory and mentorship',
    ],
    duration: '3-6 months (retainer)',
    icon: RocketLaunchIcon,
    color: 'accent',
  },
  {
    id: 'business',
    name: 'Business & Technology Consulting',
    description: 'Strategic guidance for businesses at the intersection of technology and business growth. Leverage 2 years of business consulting experience helping companies scale.',
    deliverables: [
      'Business-technology alignment strategy',
      'Digital transformation roadmap',
      'Technology investment recommendations',
      'ROI analysis and optimization',
      'Vendor selection and evaluation',
      'Long-term scalability planning',
    ],
    duration: '4-12 weeks',
    icon: BriefcaseIcon,
    color: 'primary',
  },
];

const whyWorkWithMe = [
  {
    id: 'coding-pm',
    title: 'Product Manager Who Codes',
    description: 'Production-ready Golang code, technical architecture, and strategic product vision. Convert ideas into scalable running products with hands-on engineering.',
  },
  {
    id: 'product-market-fit',
    title: '0→1 to Product-Market Fit',
    description: 'Led MVP development from concept to closed beta with AI integration. Experience spanning early-stage ventures to scaling 51M+ user platforms at Cafe Bazaar.',
  },
  {
    id: 'ai-expertise',
    title: 'Modern AI Product Stack',
    description: 'Multi-agent systems, RAG, prompt engineering, LLM eval, and AI observability. Building production AI products at Co-Planet with measurable results.',
  },
  {
    id: 'proven-scale',
    title: 'Proven at Scale',
    description: '10K RPS architectures, cross-functional team leadership, process standardization. Perfect GPA, 1st at Sharif University, National Elite Foundation.',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white dark:from-neutral-900 dark:to-neutral-950">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white">
              Consulting & Advisory Services
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-300">
              Convert ideas into scalable running products. AI product development, technical consulting, and team building with hands-on coding expertise
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.id} className="glass rounded-3xl p-8 md:p-10 hover:shadow-xl transition-shadow">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      service.color === 'primary'
                        ? 'bg-primary-100 dark:bg-primary-900/30'
                        : 'bg-accent-100 dark:bg-accent-900/30'
                    }`}>
                      <Icon className={`w-7 h-7 ${
                        service.color === 'primary'
                          ? 'text-primary-600 dark:text-primary-400'
                          : 'text-accent-600 dark:text-accent-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
                        {service.name}
                      </h3>
                      <p className="text-neutral-600 dark:text-neutral-300">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-3 uppercase tracking-wide">
                      What You Get
                    </h4>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                          <ArrowRightIcon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                            service.color === 'primary'
                              ? 'text-primary-600 dark:text-primary-400'
                              : 'text-accent-600 dark:text-accent-400'
                          }`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-neutral-900 dark:text-white">Duration:</span>
                    <span className="text-neutral-600 dark:text-neutral-400">{service.duration}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="section bg-neutral-50 dark:bg-neutral-900/50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
            Why Work With Me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {whyWorkWithMe.map((item) => (
              <div key={item.id} className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
              How We Work Together
            </h2>
            <div className="space-y-6">
              <div className="glass rounded-2xl p-8 flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                    Discovery Call
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300">
                    Free 30-minute consultation to understand your challenges, goals, and current technical landscape.
                  </p>
                </div>
              </div>

              <div className="glass rounded-2xl p-8 flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                    Assessment & Proposal
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300">
                    Detailed assessment of your needs with a customized proposal including scope, timeline, and deliverables.
                  </p>
                </div>
              </div>

              <div className="glass rounded-2xl p-8 flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                    Execution & Delivery
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300">
                    Structured engagement with regular check-ins, milestone deliveries, and continuous communication.
                  </p>
                </div>
              </div>

              <div className="glass rounded-2xl p-8 flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                    Support & Success
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300">
                    Post-engagement support to ensure successful implementation and long-term success of our solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-b from-white to-primary-50 dark:from-neutral-950 dark:to-neutral-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
              Ready to Scale Your Systems?
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300">
              Let&apos;s discuss how we can architect solutions that handle your growth and build teams that own their success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
              >
                Schedule Free Consultation
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-primary-600 dark:text-primary-400 font-semibold rounded-xl border-2 border-primary-600 dark:border-primary-400 transition-colors"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
