import type { Metadata } from 'next';
import { ArrowRightIcon, BriefcaseIcon, ChartBarIcon, CloudIcon, CodeBracketIcon, CogIcon, RocketLaunchIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AI & Technical Consulting Services | Scale Your Product Fast',
  description: 'Overcome scalability bottlenecks, integrate AI capabilities, and build high-performing teams. Hands-on consulting for multi-agent systems, distributed architecture, and 0→1 product-market fit. Proven results: 10K+ RPS, 51M+ users.',
  openGraph: {
    title: 'Technical Consulting & AI Product Development Services',
    description: 'Expert consulting for AI integration, system architecture, and team building. Hands-on solutions, not just recommendations. Proven track record scaling products to 51M+ users.',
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
    name: 'Solutions Architecture & Scalability',
    description: 'Is your system struggling under load? Optimize distributed systems for massive scale. Proven expertise building 10K+ RPS architectures that served 51M+ users at Cafe Bazaar. Get actionable solutions, not theoretical advice.',
    deliverables: [
      'Architecture review and optimization recommendations',
      'Scalability roadmap and implementation plan',
      'Performance bottleneck identification and resolution',
      'Database design and optimization strategy',
      'Microservices architecture design and consolidation',
      'Comprehensive technical documentation',
    ],
    duration: '2-4 weeks',
    icon: CogIcon,
    color: 'primary',
  },
  {
    id: 'cloud',
    name: 'Cloud & Technology Migration',
    description: 'Cloud costs spiraling out of control? Reduce infrastructure costs by 30-50% while improving performance. Expert migration strategies for cloud platforms, containerization, and orchestration with zero downtime.',
    deliverables: [
      'Cloud infrastructure assessment and audit',
      'Cost optimization recommendations (reduce by 30-50%)',
      'Migration strategy and execution plan',
      'Container orchestration deployment and optimization',
      'CI/CD pipeline setup and automation',
      'Monitoring and alerting implementation',
    ],
    duration: '3-6 weeks',
    icon: CloudIcon,
    color: 'accent',
  },
  {
    id: 'team',
    name: 'Team Building & Process Optimization',
    description: 'Team velocity stuck? Ship faster with standardized processes and complete ownership culture. Transform good engineers into high-performing teams that own their success and deliver consistently.',
    deliverables: [
      'Team structure and hiring roadmap',
      'Complete ownership methodology implementation',
      'Development process standardization',
      'DevOps culture and best practices',
      'Knowledge sharing and documentation systems',
      'Performance metrics and KPI definition',
    ],
    duration: '4-8 weeks',
    icon: UserGroupIcon,
    color: 'primary',
  },
  {
    id: 'ai',
    name: 'AI Product Stack & Multi-Agent Systems',
    description: 'Overwhelmed by AI integration complexity? Navigate the modern AI stack with confidence. Hands-on expertise building production multi-agent systems at alienintellect.ai. From LLM selection to RAG implementation — get it right the first time.',
    deliverables: [
      'Multi-agent system architecture design',
      'AI product stack selection and integration',
      'LLM-based application development strategy',
      'AI use case identification and prioritization',
      'Modern AI technologies, practices, and services',
      'Performance monitoring and optimization',
    ],
    duration: '3-5 weeks',
    icon: ChartBarIcon,
    color: 'accent',
  },
  {
    id: 'migration',
    name: 'Technology Migration & Modernization',
    description: 'Afraid of breaking everything during a tech migration? De-risk your technology stack evolution. Led successful Python→Go migrations and microservices consolidation at scale. Minimize disruption, maximize performance gains.',
    deliverables: [
      'Technology stack assessment and recommendations',
      'Migration strategy and risk mitigation plan',
      'Proof of concept and benchmarking',
      'Phased migration execution plan',
      'Team training and knowledge transfer',
      'Post-migration optimization and support',
    ],
    duration: '4-8 weeks',
    icon: CodeBracketIcon,
    color: 'primary',
  },
  {
    id: 'startup',
    name: '0→1 Ventures & Growth-Stage Startups',
    description: 'Struggling to find product-market fit? Get strategic product management from someone who has been there. Proven experience taking products from 0→1 concept to 51M+ users. Technical strategy that drives real growth.',
    deliverables: [
      '0→1 product development strategy',
      'Growth-stage scaling architecture',
      'Technology stack selection and validation',
      'Product-market fit optimization',
      'Team structure and hiring strategy',
      'Ongoing technical advisory and mentorship',
    ],
    duration: '6-12 weeks (retainer)',
    icon: RocketLaunchIcon,
    color: 'accent',
  },
  {
    id: 'business',
    name: 'Business & Technology Consulting',
    description: 'Technology decisions holding back growth? Bridge the gap between technical capabilities and business objectives. Strategic consulting that aligns your technology investments with real ROI and sustainable growth.',
    deliverables: [
      'Business-technology alignment strategy',
      'Digital transformation roadmap',
      'Technology investment recommendations',
      'ROI analysis and optimization',
      'Vendor selection and evaluation',
      'Long-term scalability planning',
    ],
    duration: '2-6 weeks',
    icon: BriefcaseIcon,
    color: 'primary',
  },
];

const whyWorkWithMe = [
  {
    id: 'coding-pm',
    title: 'Product Manager Who Codes',
    description: 'Production-ready Python code (with some Golang), technical architecture, and strategic product vision. Convert ideas into scalable running products with hands-on engineering.',
  },
  {
    id: 'product-market-fit',
    title: '0→1 to Product-Market Fit',
    description: 'Led MVP development from concept to closed beta with AI integration. Experience spanning early-stage ventures to scaling 51M+ user platforms at Cafe Bazaar.',
  },
  {
    id: 'ai-expertise',
    title: 'Modern AI Product Stack',
    description: 'Multi-agent systems, RAG, prompt engineering, LLM eval, and AI observability. Building production AI products at alienintellect.ai with measurable results.',
  },
  {
    id: 'proven-scale',
    title: 'Proven at Scale',
    description: '10K RPS architectures, cross-functional team leadership, process standardization. #1 at Ferdowsi University, top rank at Sharif University, National Elite Foundation.',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">
              Hands-On Technical Consulting
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600">
              Transform your ideas into scalable products. AI integration, system architecture, and team building — delivered by a Technical Product Manager who codes. Real solutions, not just slides.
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
                        ? 'bg-primary-100'
                        : 'bg-accent-100'
                    }`}>
                      <Icon className={`w-7 h-7 ${
                        service.color === 'primary'
                          ? 'text-primary-600'
                          : 'text-accent-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                        {service.name}
                      </h3>
                      <p className="text-neutral-600">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-neutral-900 mb-3 uppercase tracking-wide">
                      What You Get
                    </h4>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-neutral-600">
                          <ArrowRightIcon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                            service.color === 'primary'
                              ? 'text-primary-600'
                              : 'text-accent-600'
                          }`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-neutral-900">Duration:</span>
                    <span className="text-neutral-600">{service.duration}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
            Why Work With Me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {whyWorkWithMe.map((item) => (
              <div key={item.id} className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-neutral-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600">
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
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
              How We Work Together
            </h2>
            <div className="space-y-6">
              <div className="glass rounded-2xl p-8 flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    Discovery Call
                  </h3>
                  <p className="text-neutral-600">
                    Free 30-minute consultation to understand your challenges, goals, and current technical landscape.
                  </p>
                </div>
              </div>

              <div className="glass rounded-2xl p-8 flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    Assessment & Proposal
                  </h3>
                  <p className="text-neutral-600">
                    Detailed assessment of your needs with a customized proposal including scope, timeline, and deliverables.
                  </p>
                </div>
              </div>

              <div className="glass rounded-2xl p-8 flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    Execution & Delivery
                  </h3>
                  <p className="text-neutral-600">
                    Structured engagement with regular check-ins, milestone deliveries, and continuous communication.
                  </p>
                </div>
              </div>

              <div className="glass rounded-2xl p-8 flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    Support & Success
                  </h3>
                  <p className="text-neutral-600">
                    Post-engagement support to ensure successful implementation and long-term success of our solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-b from-white to-primary-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
              Ready to Solve Your Technical Challenges?
            </h2>
            <p className="text-xl text-neutral-600">
              Get actionable solutions from hands-on experience scaling systems to 51M+ users. Free 30-minute consultation to discuss your specific challenges.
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
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-neutral-50 text-primary-600 font-semibold rounded-xl border-2 border-primary-600 transition-colors"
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
