import type { Metadata } from 'next';
import { AcademicCapIcon, BriefcaseIcon, LightBulbIcon, RocketLaunchIcon, TrophyIcon, UserGroupIcon } from '@heroicons/react/24/outline';

export const metadata: Metadata = {
  title: 'About Mehdi | Technical Product Manager & System Architect',
  description: 'Journey from Backend Engineer to Technical Product Manager. Perfect GPA, 10K RPS systems. Worked on products with 51M+ users at Cafe Bazaar. Complete ownership philosophy from code to product.',
  openGraph: {
    title: 'About Mehdi Akbari Zarkesh',
    description: 'Journey from Backend Engineer to Technical Product Manager. Perfect GPA, 10K RPS systems. Worked on products with 51M+ users at Cafe Bazaar.',
  },
};

const timeline = [
  {
    id: 'tpm',
    year: '2022 - Present',
    role: 'Technical Product Manager',
    company: 'Ctex Co. (Co-Planet)',
    description: 'Leading multi-agent AI system development from concept to closed beta. Managing cross-functional teams (engineering, design, product) using Scrum and Agile. Building MVP with integrated AI models for creative content generation. KPI and OKR-driven product management.',
    icon: RocketLaunchIcon,
    color: 'primary',
  },
  {
    id: 'senior',
    year: '2020 - 2022',
    role: 'Senior Software Engineer',
    company: 'Cafe Bazaar',
    description: 'Led cross-functional teams through Python to Go migration, designed 10K RPS architecture, developed documentation system, and merged microservices. Hands-on coding with team mentorship and technical leadership.',
    icon: BriefcaseIcon,
    color: 'accent',
  },
  {
    id: 'engineer',
    year: '2017 - 2020',
    role: 'Software Engineer',
    company: 'Cafe Bazaar',
    description: 'Complete ownership of systems. Worked on products serving 51M+ users at Cafe Bazaar. Managed CI/CD, Kubernetes deployments, and Prometheus monitoring.',
    icon: BriefcaseIcon,
    color: 'accent',
  },
  {
    id: 'consultant',
    year: '2015 - 2017',
    role: 'Business Consultant',
    company: 'Independent',
    description: 'Helped businesses develop scalable systems, establish robust processes, and make sound architectural decisions.',
    icon: LightBulbIcon,
    color: 'primary',
  },
  {
    id: 'cloud',
    year: '2014 - 2015',
    role: 'Cloud Developer',
    company: 'Abre Ferdowsi',
    description: 'Gained hands-on experience with cloud infrastructure and early cloud adoption.',
    icon: BriefcaseIcon,
    color: 'accent',
  },
] as const;

const achievements = [
  {
    id: 'gpa',
    icon: AcademicCapIcon,
    title: 'Perfect GPA (20/20)',
    description: 'Top of class in undergraduate Computer Engineering, completed in 8 semesters',
  },
  {
    id: 'sharif',
    icon: TrophyIcon,
    title: '1st out of 200 Students',
    description: "Ranked first at Sharif University (Iran's most prestigious technical university)",
  },
  {
    id: 'elite',
    icon: TrophyIcon,
    title: 'National Elite Foundation',
    description: '2-year membership in Iran\'s National Elite Foundation',
  },
  {
    id: 'scale',
    icon: RocketLaunchIcon,
    title: '10K RPS Architecture',
    description: 'Designed and implemented systems handling 10,000 requests per second',
  },
  {
    id: 'users',
    icon: UserGroupIcon,
    title: 'Cafe Bazaar Platform',
    description: 'Worked on products serving 51+ million Persian-speaking users globally',
  },
  {
    id: 'research',
    icon: AcademicCapIcon,
    title: '3 Published Papers',
    description: 'Academic research in Blockchain, Healthcare, and Fog Computing (Springer)',
  },
] as const;

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white dark:from-neutral-900 dark:to-neutral-950">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white">
              My Journey in Technology
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-300">
              From the foundational logic of code to the strategic vision of product leadership
            </p>
            <div className="prose prose-lg dark:prose-invert mx-auto text-left">
              <p className="lead">
                My career has been a journey of converting ideas into running products at scale. As a Technical
                Product Manager who still codes, I combine software engineering expertise with product vision to
                build scalable systems that achieve product-market fit. From perfect academic records to 10K RPS
                architectures, from backend engineering to leading AI product development - I bring complete
                ownership from concept to production.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
              Career Timeline
            </h2>
            <div className="space-y-8">
              {timeline.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="relative pl-8 md:pl-12">
                    {/* Timeline line */}
                    {index !== timeline.length - 1 && (
                      <div className="absolute left-[19px] md:left-[27px] top-12 bottom-0 w-0.5 bg-neutral-200 dark:bg-neutral-800" />
                    )}

                    {/* Timeline dot */}
                    <div className={`absolute left-0 md:left-2 top-1 w-10 h-10 rounded-full flex items-center justify-center ${
                      item.color === 'primary'
                        ? 'bg-primary-100 dark:bg-primary-900/30'
                        : 'bg-accent-100 dark:bg-accent-900/30'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        item.color === 'primary'
                          ? 'text-primary-600 dark:text-primary-400'
                          : 'text-accent-600 dark:text-accent-400'
                      }`} />
                    </div>

                    <div className="glass rounded-2xl p-6 md:p-8">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white">
                            {item.role}
                          </h3>
                          <p className="text-lg text-primary-600 dark:text-primary-400">{item.company}</p>
                        </div>
                        <span className="text-sm md:text-base font-medium text-neutral-500 dark:text-neutral-400 mt-2 md:mt-0">
                          {item.year}
                        </span>
                      </div>
                      <p className="text-neutral-600 dark:text-neutral-300">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="section bg-neutral-50 dark:bg-neutral-900/50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
            Key Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="glass rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <Icon className="w-12 h-12 text-primary-600 dark:text-primary-400 mb-4" />
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
              Philosophy on Product & Engineering
            </h2>
            <div className="space-y-8">
              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-4">
                  Complete Ownership: From Code to Product
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  I believe in the &quot;zero to 100&quot; philosophy - complete ownership of the entire product lifecycle.
                  As a Technical Product Manager who still codes, I write production Golang, manage CI/CD pipelines,
                  self-manage Kubernetes deployments, monitor with Prometheus and Grafana, lead cross-functional teams,
                  and make strategic decisions based on KPIs, OKRs, and A/B tests. This engineering background enables
                  effective technical communication and builds teams that truly understand and own their systems.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-accent-600 dark:text-accent-400 mb-4">
                  Technical Excellence in AI & Systems
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  Deep optimization and performance are fundamental to both AI systems and traditional infrastructure.
                  From architecting multi-agent AI workflows with RAG and prompt engineering to migrating Python to Go
                  for 10,000 RPS scalability - technical excellence drives business success. AI observability, LLM
                  evaluation, benchmarking, and traditional system profiling ensure every decision is backed by metrics
                  and continuous improvement.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-4">
                  Knowledge Sharing
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  With several years of teaching experience and community organizing (Ferdowsi LUG), I&apos;ve learned
                  that the best engineers are also great teachers. Developing documentation systems, mentoring teams,
                  and contributing to open-source creates a culture of learning that elevates everyone.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Interests */}
      <section className="section bg-neutral-50 dark:bg-neutral-900/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-neutral-900 dark:text-white">
              Beyond Technology
            </h2>
            <div className="prose prose-lg dark:prose-invert mx-auto">
              <p>
                When I&apos;m not architecting systems or leading teams, I&apos;m an <strong>avid sports enthusiast</strong> who
                believes in staying active and maintaining balance. I&apos;ve spent years <strong>organizing the Ferdowsi
                Linux User Group</strong> and actively volunteering in university and Linux associations, giving back
                to the community that helped shape my career.
              </p>
              <p>
                My passion for <strong>robotics</strong> (where I won multiple awards) continues to inspire my approach
                to systems thinking, and my teaching experience has sharpened my communication and storytelling skills -
                essential for product leadership.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
