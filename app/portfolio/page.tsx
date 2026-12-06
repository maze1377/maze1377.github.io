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
  article?: string;
  icon: React.ComponentType<{ className?: string }>;
  color: 'primary' | 'accent';
}

const caseStudies: CaseStudy[] = [
  {
    id: 'oktai-agent-platform',
    article: 'unifying-production-ai-agent',
    title: 'OKTAI agent platform',
    company: 'Alien Intellect',
    challenge: 'OKTAI passed work between five LangGraph contexts. At each handoff, the next context could miss constraints or repeat work the user had already seen.',
    solution: 'I reviewed research on context management and chose a shared Claude Agent SDK runtime for general-purpose tasks. I led the migration and wrote the Python code for persistent memory and document retrieval with citations.',
    results: [
      'We moved from five contexts to one shared runtime in a month and shipped private beta on schedule.',
    ],
    technologies: ['Python', 'LangGraph', 'Claude Agent SDK', 'Kubernetes', 'AWS'],
    icon: RocketLaunchIcon,
    color: 'primary',
  },
  {
    id: 'engineering-team',
    article: 'growing-a-team-and-reviewing-code',
    title: 'Growing the engineering team',
    company: 'Alien Intellect',
    challenge: 'As the OKTAI team grew, I needed a consistent way to interview engineers and help them get started.',
    solution: 'I wrote a hiring rubric and ran two-stage interviews. I introduced a first-week ticket and a buddy for each joiner, and used code review to teach how the system worked.',
    results: [
      'The engineering team grew from 2 to 11 in one year.',
    ],
    icon: UserGroupIcon,
    color: 'primary',
  },
  {
    id: 'experiment-assignment',
    article: 'one-ab-test-standard-across-services',
    title: 'One A/B testing standard across services',
    company: 'Cafe Bazaar',
    challenge: 'Each service assigned users to test groups on its own. A user could end up in different groups across services, and one experiment could interfere with another.',
    solution: 'I built a shared library that hashed a user ID into one of 100 buckets. Each service could compute the same assignment locally, without a network call.',
    results: [
      'A user stayed in the same experiment group across more than five services.',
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
    challenge: 'A new model or prompt could break a task that already worked, even when the new behavior looked good in a demo.',
    solution: 'I wrote regression cases and used a language model to score answers against a rubric. I required production eval results before calling an agent change done.',
    results: [
      'While testing a model change, we found that one provider rejected a tool setting before its model could answer. We enabled that setting only for tiers where every model supported it. Each tier then answered a test request on the release build.',
    ],
    technologies: ['Agent evals', 'Regression testing', 'Prompt and context engineering'],
    icon: DocumentTextIcon,
    color: 'accent',
  },
  {
    id: 'rps-architecture',
    article: 'cafe-bazaar-update-service-at-10000-rps',
    title: 'Cafe Bazaar update service',
    company: 'Cafe Bazaar',
    challenge: 'Different pages in Cafe Bazaar had to give the same answer when a user checked which app version would run on their phone. The platform served 51M+ users.',
    solution: 'After researching Android compatibility, I designed a Go endpoint that checked for updates and compatibility in one call. I used Redis caching and gRPC between services to keep that path fast.',
    results: [
      'The update service handled 10,000+ requests per second at peak, with p99 latency under 70 ms on the main endpoint.',
    ],
    technologies: ['Go', 'Redis', 'gRPC', 'Kubernetes'],
    icon: CpuChipIcon,
    color: 'accent',
  },
  {
    id: 'service-consolidation',
    article: 'cafe-bazaar-service-consolidation',
    title: 'Service consolidation and rewrites',
    company: 'Cafe Bazaar',
    challenge: 'The team had separate services to deploy and maintain.',
    solution: 'I consolidated and rewrote 15+ services. Most of the work was merging services, including Go into Go. In a few cases I rewrote Python services in Go.',
    results: [
      'We ended up with about 40 percent fewer services. One-week averages in Grafana and Metabase showed 75 percent lower memory use and 80 percent lower response times after release.',
    ],
    technologies: ['Go', 'Python', 'Grafana', 'Metabase'],
    icon: CodeBracketIcon,
    color: 'primary',
  },
  {
    id: 'app-details-resilience',
    title: 'Keeping app details available during ad outages',
    company: 'Cafe Bazaar',
    challenge: 'Prometheus metrics in Grafana showed that an ad-service failure could slow the app-details endpoint and cause HTTP 500s.',
    solution: 'I skipped ad rows when the dependency failed and added a circuit breaker. After repeated errors, it paused requests to the ad service to give it time to recover.',
    results: ['Users could still open app details during an ad outage.'],
    technologies: ['Circuit breaker', 'Prometheus', 'Grafana'],
    icon: CpuChipIcon,
    color: 'accent',
  },
  {
    id: 'spark-migration',
    title: 'Rewriting PySpark jobs in Scala',
    company: 'Cafe Bazaar',
    challenge: 'Python serialization added overhead to existing Spark jobs.',
    solution: 'I traced what the old jobs produced, rewrote them in Scala and added logs for the team maintaining them. I used Spark execution plans to tune partitioning and compared both versions in parallel for a week before switching.',
    results: ['CPU use per job, measured in Grafana, fell to about one-seventh of baseline.'],
    technologies: ['Apache Spark', 'Scala', 'PySpark', 'Grafana'],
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
              Decisions I made on AI architecture, team building and backend reliability, with the results we measured.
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
                      {study.article && (
                        <Link prefetch={false} href={`/blog/${study.article}/`} className="inline-block font-medium text-primary-700 underline underline-offset-4">
                          Read the article<span className="sr-only"> about {study.title}</span>
                        </Link>
                      )}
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
              Get in touch about Technical Lead roles in AI or backend engineering.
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
