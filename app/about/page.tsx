import { AcademicCapIcon, BriefcaseIcon, RocketLaunchIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { pageMetadata, serializeStructuredData } from '@/lib/metadata';
import { getProfilePageSchema } from '@/lib/schema';
import { RESUME_PDF_PATH, SITE_CONFIG } from '@/lib/constants';
import { caseStudiesForCompany } from '@/lib/data/case-studies';
import { CaseStudyLinks } from '@/components/case-study-links';

const title = 'About Mahdi Akbari Zarkesh | Engineering Manager | Hands-on Tech Lead';
const description = 'How I led the OKTAI agent platform and grew the engineering team at Alien Intellect, with earlier work in Go and Python at Cafe Bazaar.';

export const metadata = pageMetadata('/about', title, description, 'profile');
const timeline = [
  {
    id: 'alien-intellect',
    year: 'Jul 2025 to Dec 2026',
    role: 'Technical Product Manager, AI',
    company: 'Alien Intellect',
    description: 'I led OKTAI to private beta and managed the whole team as engineering grew from 2 to 11 in one year.',
    icon: RocketLaunchIcon,
    color: 'primary',
  },
  {
    id: 'cafe-bazaar',
    year: 'Sep 2020 to Jul 2025',
    role: 'Software Engineer',
    company: 'Cafe Bazaar',
    description: 'I built the Go service that finds an app update that will run on your phone. I also designed the shared A/B testing system and the state machine behind payments and wallets.',
    icon: BriefcaseIcon,
    color: 'accent',
  },
  {
    id: 'ferdowsi-cloud',
    year: 'Oct 2019 to Sep 2020',
    role: 'Software Engineer',
    company: 'Ferdowsi Cloud · Mashhad (on-site)',
    description: 'I built REST APIs in Django for a cloud product that used OpenStack. I also wrote Python services to monitor cloud infrastructure.',
    icon: BriefcaseIcon,
    color: 'accent',
  },
] as const;

const achievements = [
  {
    id: 'scale',
    icon: RocketLaunchIcon,
    title: '10,000+ requests per second',
    description: 'The Cafe Bazaar update service I designed handled that load at peak.',
    href: '/portfolio/#rps-architecture',
    linkLabel: 'Update service case study',
  },
  {
    id: 'teaching',
    icon: UserGroupIcon,
    title: 'Teaching Django and Go',
    description: 'I taught working engineers at Quera while I was at Cafe Bazaar.',
    href: '/research/#talks',
    linkLabel: 'Talks and teaching',
  },
  {
    id: 'education',
    icon: AcademicCapIcon,
    title: 'Ranked 1st of 200',
    description: "B.Sc. in Computer Engineering at Ferdowsi University of Mashhad. M.Sc. in Computer Engineering at Sharif University of Technology.",
    href: '/research/#education',
    linkLabel: 'Education and thesis',
  },
] as const;

export default function AboutPage() {
  const profile = getProfilePageSchema(SITE_CONFIG.name, description);

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(profile) }}
      />
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">
              About {SITE_CONFIG.name}
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600">
              I like working out what’s worth building and staying close enough to the code to help the team ship it.
            </p>
            <p className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-medium">
              <a href={RESUME_PDF_PATH} className="text-primary-700 underline underline-offset-4">
                Download resume (PDF)
              </a>
              <Link prefetch={false} href="/portfolio/" className="text-primary-700 underline underline-offset-4">
                Case studies
              </Link>
              <Link prefetch={false} href="/research/#talks" className="text-primary-700 underline underline-offset-4">
                Talks and teaching
              </Link>
            </p>
            <div className="mx-auto max-w-prose space-y-5 text-left text-lg leading-8 text-neutral-800">
              <p>
                I am an engineering manager and a hands-on tech lead. At Alien Intellect I grew engineering
                from 2 to 11 and led OKTAI to private beta. At Cafe Bazaar I built the Go update service for
                a marketplace with 51 million users. It handled 10,000+ requests per second at peak, with
                p99 latency under 70 ms and 99.9% uptime.
              </p>
              <p>
                At Alien Intellect, users told us they wanted to describe a task once and have OKTAI handle
                the steps. We shifted the roadmap from a dashboard to an agent. The original system split work
                across five contexts. I led a{' '}
                <Link prefetch={false} href="/blog/unifying-production-ai-agent/" className="text-primary-700 underline underline-offset-4">
                  month-long rewrite of the agent service
                </Link>{' '}
                on the Claude Agent SDK. I built{' '}
                <Link prefetch={false} href="/blog/agent-memory-that-survives/" className="text-primary-700 underline underline-offset-4">
                  memory
                </Link>{' '}
                and{' '}
                <Link prefetch={false} href="/blog/rag-that-cites-sources/" className="text-primary-700 underline underline-offset-4">
                  document retrieval
                </Link>{' '}
                so users could pick up where they left off and check the agent&apos;s answers against their documents.
              </p>
              <p>
                I learned to think about failure while on call at Cafe Bazaar, where the marketplace served
                51 million users. When I built the app-details backend, I used a circuit breaker so people
                could still open an app page if the ad service failed. I want the team to know what a user
                will see when something breaks and where to look for the cause.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section scroll-mt-24">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
              Experience
            </h2>
            <div className="space-y-8">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                const caseStudyIds = item.id === 'ferdowsi-cloud'
                  ? []
                  : caseStudiesForCompany(item.id).map(({ id }) => id);
                return (
                  <div key={item.id} id={item.id} className="relative pl-8 md:pl-12 scroll-mt-24">
                    {/* Timeline line */}
                    {index !== timeline.length - 1 && (
                      <div className="absolute left-[19px] md:left-[27px] top-12 bottom-0 w-0.5 bg-neutral-200" />
                    )}

                    {/* Timeline dot */}
                    <div className={`absolute left-0 md:left-2 top-1 w-10 h-10 rounded-full flex items-center justify-center ${
                      item.color === 'primary'
                        ? 'bg-primary-100'
                        : 'bg-accent-100'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        item.color === 'primary'
                          ? 'text-primary-600'
                          : 'text-accent-600'
                      }`} />
                    </div>

                    <div className="glass rounded-2xl p-6 md:p-8">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-neutral-900">
                            {item.role}
                          </h3>
                          <p className="text-lg text-primary-800">{item.company}</p>
                        </div>
                        <span className="text-sm md:text-base font-medium text-neutral-500 mt-2 md:mt-0">
                          {item.year}
                        </span>
                      </div>
                      <p className="text-neutral-600">{item.description}</p>
                      <CaseStudyLinks ids={caseStudyIds} label="Case studies from this role" />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-10 space-y-3">
              <h3 className="text-xl font-bold text-neutral-900">Startup projects and advisory work</h3>
              <p className="text-neutral-600">
                I founded three fintech startups. Two were stock-market ventures: one focused on submitting orders
                at market open, the other on copy trading. From April 2023 to July 2025, I also advised early-stage startups
                part-time on what to build first and how to design software they could extend.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected work and education */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
            Selected work and education
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="glass rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <Icon className="w-12 h-12 text-primary-600 mb-4" />
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-neutral-600">{item.description}</p>
                  <Link prefetch={false} href={item.href} className="mt-3 inline-block text-primary-700 underline underline-offset-4">
                    {item.linkLabel}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How I work */}
      <section className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
              How I lead engineering
            </h2>
            <div className="space-y-8">
              <div className="glass rounded-2xl p-8">
                <h3 className="mb-4 text-2xl font-bold text-primary-800">
                  Production checks
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  At Cafe Bazaar, I gave engineers ownership of CI/CD, deployments and production monitoring.
                  We went from deploying monthly to deploying daily. Mean time to recovery fell by 70%.
                  At Alien Intellect, I wrote regression tests and used production eval results to decide
                  when an agent change was ready.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  <Link prefetch={false} href="/portfolio/#agent-evals" className="text-primary-700 underline underline-offset-4">
                    Agent evals case study
                  </Link>
                  <Link prefetch={false} href="/portfolio/#service-consolidation" className="text-primary-700 underline underline-offset-4">
                    Service merges case study
                  </Link>
                </div>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="mb-4 text-2xl font-bold text-primary-800">
                  Help engineers take ownership
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  A new engineer at Alien Intellect got a mentor, a walkthrough of the system and a real
                  assignment in the first week. I held monthly one-on-ones with everyone and used pairing
                  and code reviews to help people get comfortable working in the codebase.
                </p>
                <div className="mt-4 text-sm">
                  <Link prefetch={false} href="/portfolio/#engineering-team" className="text-primary-700 underline underline-offset-4">
                    Team growth case study
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-neutral-900">
              My next role
            </h2>
            <p className="text-xl text-neutral-600">
              I&apos;m looking for an engineering manager or technical lead role on a backend or AI product team.
              I want to decide what to build, design it for scale and still write code.
              I&apos;m also open to senior backend roles in Go.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
