import { ArrowRightIcon, ChartBarIcon, CodeBracketIcon, CogIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';
import { CaseStudyLinks } from '@/components/case-study-links';

const title = 'Engineering roles and consulting | Mahdi Akbari Zarkesh';
const description = 'I lead backend and AI product teams, build Go services, and take on short reviews of backend architecture or AI agent evals.';
export const metadata = pageMetadata('/services', title, description);
const roles = [
  {
    id: 'tech-lead',
    name: 'Engineering Manager and Technical Lead',
    description: 'I work with the team to decide what to ship and how we’ll know it works. I stay involved in the design, write code with engineers and check what happens in production.',
    work: [
      'I plan service merges and define what we need to see in production before moving on.',
      'I build teams through hiring, onboarding, pairing and code review.',
    ],
    icon: UserGroupIcon,
    color: 'primary',
    caseStudies: ['oktai-agent-platform', 'engineering-team', 'agent-evals', 'service-consolidation'],
  },
  {
    id: 'senior-engineer',
    name: 'Senior Software Engineer',
    description: 'I build and run Go services. At Cafe Bazaar, I designed a high-traffic update service, a shared A/B testing system and a payment and wallet platform.',
    work: [
      'I use production metrics to find bottlenecks and measure changes to caching and database queries.',
      'I plan service merges so the team can keep serving users during the change.',
    ],
    icon: CodeBracketIcon,
    color: 'accent',
    caseStudies: ['rps-architecture', 'experiment-assignment', 'service-consolidation', 'payment-wallet-platform', 'app-details-resilience', 'spark-migration'],
  },
] as const;

const engagements = [
  {
    id: 'architecture-review',
    name: 'Go backend architecture review',
    description: 'I review a Go service and its production metrics with your team. You get a written review of the main risks and a plan for testing the proposed change.',
    icon: CogIcon,
    caseStudies: ['service-consolidation', 'rps-architecture'],
  },
  {
    id: 'agent-eval-review',
    name: 'AI agent and eval review',
    description: 'I review one agent workflow with your team. You get a list of failure cases and proposed evals to run before the next release.',
    icon: ChartBarIcon,
    caseStudies: ['agent-evals', 'skill-factory'],
  },
] as const;

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">
              Work with me
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600">
              I&apos;m looking for an engineering manager or technical lead role on a backend or AI product team.
              I also take on short architecture and evaluation reviews.
            </p>
          </div>
        </div>
      </section>

      {/* Full-time roles */}
      <section className="section">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
            Full-time roles
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <div key={role.id} className="glass rounded-3xl p-8 md:p-10 hover:shadow-xl transition-shadow">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      role.color === 'primary'
                        ? 'bg-primary-100'
                        : 'bg-accent-100'
                    }`}>
                      <Icon className={`w-7 h-7 ${
                        role.color === 'primary'
                          ? 'text-primary-600'
                          : 'text-accent-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                        {role.name}
                      </h3>
                      <p className="text-neutral-600">
                        {role.description}
                      </p>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div>
                    <ul className="space-y-2">
                      {role.work.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-base text-neutral-700">
                          <span aria-hidden="true" className={`mt-2 h-2 w-2 flex-shrink-0 rounded-full ${
                            role.color === 'primary'
                              ? 'bg-primary-600'
                              : 'bg-accent-600'
                          }`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <CaseStudyLinks ids={role.caseStudies} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consulting */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-neutral-900">
            Short consulting engagements
          </h2>
          <p className="text-xl text-neutral-600 text-center max-w-3xl mx-auto mb-12">
            We agree on one question, what I&apos;ll review, and what your team needs at the end.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
            {engagements.map((engagement) => {
              const Icon = engagement.icon;
              return (
                <div key={engagement.id} className="glass rounded-2xl p-6">
                  <Icon className="w-8 h-8 text-primary-600 mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-neutral-900 mb-3">
                    {engagement.name}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {engagement.description}
                  </p>
                  <CaseStudyLinks ids={engagement.caseStudies} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-b from-white to-primary-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
              Get in touch
            </h2>
            <p className="text-xl text-neutral-600">
              Send me a role description or tell me what you&apos;d like me to review.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                prefetch={false}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
              >
                Contact me
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <Link
                href="/portfolio"
                prefetch={false}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-neutral-50 text-primary-600 font-semibold rounded-xl border-2 border-primary-600 transition-colors"
              >
                Read case studies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
