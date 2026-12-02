import { AcademicCapIcon, BriefcaseIcon, RocketLaunchIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';

const title = 'About Mahdi Akbari Zarkesh | Tech Lead and Go Backend Engineer';
const description = 'I built Go services at Cafe Bazaar and led the OKTAI agent platform and engineering team at Alien Intellect.';

export const metadata = pageMetadata('/about', title, description, 'profile');
const timeline = [
  {
    id: 'alien-intellect',
    year: 'Jul 2025 to Dec 2026',
    role: 'Technical Product Manager, AI (Technical Lead, Agent Platform)',
    company: 'Alien Intellect',
    description: 'I joined Alien Intellect in July 2025, during my handover at Cafe Bazaar. I led architecture and product direction for OKTAI and grew the engineering team from 2 to 11.',
    icon: RocketLaunchIcon,
    color: 'primary',
  },
  {
    id: 'cafe-bazaar',
    year: 'Sep 2020 to Aug 2025',
    role: 'Software Engineer',
    company: 'Cafe Bazaar',
    description: 'I designed the app update service and owned architecture and reliability for the payment and wallet platform. I consolidated and rewrote 15+ services, leaving about 40 percent fewer services to run. I used Kafka in production for service events.',
    icon: BriefcaseIcon,
    color: 'accent',
  },
  {
    id: 'ferdowsi-cloud',
    year: 'Oct 2019 to Sep 2020',
    role: 'Software Engineer',
    company: 'Ferdowsi Cloud',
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
  },
  {
    id: 'teaching',
    icon: UserGroupIcon,
    title: 'Teaching Go and Python',
    description: 'I taught working engineers at Quera while I was at Cafe Bazaar.',
  },
  {
    id: 'education',
    icon: AcademicCapIcon,
    title: 'Computer engineering',
    description: "I ranked first of 200 in my bachelor's class at Ferdowsi University of Mashhad. I earned my master's degree at Sharif University of Technology.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">
              About me
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600">
              I lead engineering teams and build backend systems in Go.
            </p>
            <div className="prose prose-lg mx-auto text-left space-y-4">
              <p>
                I started out building APIs for cloud infrastructure. At Cafe Bazaar, I designed the app
                update service for a platform with 51M+ users. I also built a{' '}
                <Link href="/portfolio#experiment-assignment" className="text-primary-700 underline">
                  shared A/B testing library
                </Link>.
                Several teams used it in more than five services. Each service assigned users to the same test group without a network call.
              </p>
              <p>
                At Alien Intellect, I took the OKTAI agent platform to private beta. I coded memory
                that let the agent remember users across sessions, document retrieval that cited its sources,
                and the evaluation suites and tests used to check agent changes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
              Experience
            </h2>
            <div className="space-y-8">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="relative pl-8 md:pl-12">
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
                          <p className="text-lg text-primary-600">{item.company}</p>
                        </div>
                        <span className="text-sm md:text-base font-medium text-neutral-500 mt-2 md:mt-0">
                          {item.year}
                        </span>
                      </div>
                      <p className="text-neutral-600">{item.description}</p>
                    </div>
                  </div>
                );
              })}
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
                <h3 className="text-2xl font-bold text-primary-600 mb-4">
                  Production checks
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  I check that a change works in production before I call it done. At Cafe Bazaar,
                  I added metrics, dashboards, and alerts for my services with Prometheus and Grafana.
                  I used them on call. For the service consolidation, I compared measurements in Grafana and Metabase before and after the work.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-accent-600 mb-4">
                  Teach through code review
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  At Alien Intellect, I wrote the team&apos;s code review rules and set up an AI review
                  before the human review. I used code reviews to train junior engineers.
                </p>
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
              My role at Alien Intellect ended in December 2026. I&apos;m looking for a Tech Lead role
              on a backend or AI product team. I&apos;m also open to Senior Software Engineer roles
              building backend services in Go.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
