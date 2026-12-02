import { ArrowRightIcon, ChartBarIcon, CodeBracketIcon, CpuChipIcon, DocumentTextIcon, RocketLaunchIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';

const title = 'Engineering case studies | Mahdi Akbari Zarkesh';
const description = 'I led the OKTAI agent platform and built production systems at Cafe Bazaar, including the app update service and a shared A/B testing library.';
export const metadata = pageMetadata('/portfolio', title, description);
interface CaseStudy {
  id: string;
  title: string;
  company: string;
  challenge?: string;
  solution: string;
  results: string[];
  technologies?: string[];
  article: string;
  icon: React.ComponentType<{ className?: string }>;
  color: 'primary' | 'accent';
}

const caseStudies: CaseStudy[] = [
  {
    id: 'oktai-agent-platform',
    article: 'when-a-production-agent-change-is-done',
    title: 'OKTAI agent platform',
    company: 'Alien Intellect',
    challenge: 'OKTAI used five separate agent contexts. I led the work to bring them into one architecture.',
    solution: 'I coded memory that persisted across sessions for each user and document retrieval that cited its sources. I also coded the evaluation suites and tests used to check agent changes. I extended tool calling so users could see the agent\'s plan and progress.',
    results: [
      'We launched OKTAI in private beta, running on production infrastructure.',
    ],
    technologies: ['Python', 'LangGraph', 'Claude Agent SDK', 'Kubernetes', 'AWS'],
    icon: RocketLaunchIcon,
    color: 'primary',
  },
  {
    id: 'experiment-assignment',
    article: 'one-ab-test-standard-across-services',
    title: 'One A/B testing standard across services',
    company: 'Cafe Bazaar',
    challenge: 'Each service assigned users to test groups on its own. A user could end up in different groups across services, and one experiment could interfere with another.',
    solution: 'I built a shared library that hashed the user ID with a fast non-cryptographic hash. Several teams used the library in more than five services. Each service computed the same bucket locally. The result was a number from 0 through 99.',
    results: [
      'For example, a team could select buckets 20 through 29. That assigned ten of the hundred buckets to its test.',
      'A user in that range got the test version in every participating service.',
    ],
    technologies: ['Deterministic hashing', 'A/B testing'],
    icon: CodeBracketIcon,
    color: 'accent',
  },
  {
    id: 'agent-evals',
    article: 'writing-rubrics-for-ai-output',
    title: 'Agent evals for OKTAI',
    company: 'Alien Intellect',
    challenge: 'Changing a prompt or switching models could break a task that already worked. We ran evaluations before releasing changes to agent behavior.',
    solution: 'I coded the eval suite and tests, then set the release criteria. The suite ran regression cases and used a language model to score the agent\'s answers.',
    results: [
      'While testing a model change, we found that one provider rejected a tool setting before its model could answer. We enabled that setting only for tiers where every model supported it. Each tier then answered a test request on the release build.',
    ],
    technologies: ['Agent evals', 'Regression testing', 'Prompt and context engineering'],
    icon: DocumentTextIcon,
    color: 'accent',
  },
  {
    id: 'engineering-team',
    article: 'growing-a-team-and-reviewing-code',
    title: 'Growing the engineering team',
    company: 'Alien Intellect',
    challenge: 'As the OKTAI team grew, I needed a consistent way to interview engineers and help them get started.',
    solution: 'I wrote the hiring rubric and designed the interview process. I set up a first-week plan and paired new engineers with a buddy. I wrote the code review rules and set up an AI first pass before the human review. I used code reviews to train junior engineers.',
    results: [
      'I grew the engineering team from 2 to 11 people.',
      'New engineers had a clear first task and someone to pair with.',
    ],
    icon: UserGroupIcon,
    color: 'primary',
  },
  {
    id: 'rps-architecture',
    article: 'cafe-bazaar-update-service-at-10000-rps',
    title: 'Cafe Bazaar update service',
    company: 'Cafe Bazaar',
    challenge: 'I designed the app update service for Cafe Bazaar, a platform with 51M+ users.',
    solution: 'I designed the main endpoint to check for updates and device compatibility in one call. Pages across the store used it to show the same compatible version. We used Redis, gRPC and Kubernetes to handle peak traffic.',
    results: [
      'The update service handled 10,000+ requests per second at peak.',
      'On the main endpoint, the 99th percentile response time was under 70 ms and uptime was 99.9 percent.',
    ],
    technologies: ['Kubernetes', 'Redis', 'gRPC'],
    icon: CpuChipIcon,
    color: 'accent',
  },
  {
    id: 'service-consolidation',
    article: 'cafe-bazaar-service-consolidation',
    title: 'Service consolidation and rewrites',
    company: 'Cafe Bazaar',
    challenge: 'The team had separate services to deploy and maintain.',
    solution: 'I consolidated and rewrote 15+ services, leaving about 40 percent fewer services to run. Most of the work merged services, including Go services into other Go services. Some rewrites moved Python services to Go.',
    results: [
      'We compared the week before release with the week after in Grafana and Metabase. Average memory use fell by 75 percent and average response time fell by 80 percent.',
    ],
    technologies: ['Go', 'Python', 'Grafana', 'Metabase'],
    icon: CodeBracketIcon,
    color: 'primary',
  },
  {
    id: 'payment-wallet-platform',
    article: 'wallet-transaction-success-at-cafe-bazaar',
    title: 'Payment and wallet reliability',
    company: 'Cafe Bazaar',
    solution: 'I owned the architecture and reliability of the payment and wallet platform.',
    results: ['Grafana showed that 99.99 percent of wallet API responses returned without a 5xx server error.'],
    icon: ChartBarIcon,
    color: 'accent',
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">
              Engineering case studies
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600">
              I led the OKTAI agent platform at Alien Intellect and built backend systems at Cafe Bazaar.
            </p>
            <nav aria-label="Case studies">
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm font-medium text-primary-700 underline underline-offset-4">
                {caseStudies.map((study) => <li key={study.id}><a href={`#${study.id}`}>{study.title}</a></li>)}
              </ul>
            </nav>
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
                <div key={study.id} id={study.id} className="max-w-5xl mx-auto scroll-mt-24">
                  <div className="glass rounded-3xl p-5 sm:p-8 md:p-12">
                    {/* Header */}
                    <div className="flex items-start gap-6 mb-8">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                        study.color === 'primary'
                          ? 'bg-primary-100'
                          : 'bg-accent-100'
                      }`}>
                        <Icon className={`w-8 h-8 ${
                          study.color === 'primary'
                            ? 'text-primary-600'
                            : 'text-accent-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2">
                          {study.title}
                        </h2>
                        <div className="flex flex-wrap gap-4 text-sm md:text-base text-neutral-600">
                          <span className="font-medium">{study.company}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-6">
                      {study.challenge && (
                        <div>
                          <p className="text-neutral-600 leading-relaxed">
                            {study.challenge}
                          </p>
                        </div>
                      )}

                      {/* Solution */}
                      <div>
                        <p className="text-neutral-600 leading-relaxed">
                          {study.solution}
                        </p>
                      </div>

                      {/* Results */}
                      <div>
                        <ul className="space-y-2">
                          {study.results.map((result, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <ArrowRightIcon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                                study.color === 'primary'
                                  ? 'text-primary-600'
                                  : 'text-accent-600'
                              }`} />
                              <span className="text-neutral-600">{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {study.technologies && (
                        <div>
                          <div className="flex flex-wrap gap-2">
                            {study.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 text-sm font-medium rounded-lg bg-neutral-100 text-neutral-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      <Link prefetch={false} href={`/blog/${study.article}/`} className="inline-block font-medium text-primary-700 underline underline-offset-4">
                        Read the article<span className="sr-only"> about {study.title}</span>
                      </Link>
                    </div>
                  </div>

                  {/* Divider */}
                  {index < caseStudies.length - 1 && (
                    <div className="mt-16 border-t border-neutral-200" />
                  )}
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
              Work with me
            </h2>
            <p className="text-xl text-neutral-600">
              I&apos;m looking for a Tech Lead role on a backend or AI product team.
              I&apos;m also open to Senior Software Engineer roles in Go backend development.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
            >
              Contact me
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
