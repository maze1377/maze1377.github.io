import type { Metadata } from 'next';
import { AcademicCapIcon, BriefcaseIcon, LightBulbIcon, RocketLaunchIcon, TrophyIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Mahdi | Technical Product Manager Who Codes Python & Cloud',
  description: 'From Backend Engineer to AI Technical Product Manager. #1 at Ferdowsi, top rank at Sharif. Architected 10K+ RPS systems, scaled products to 51M+ users at Cafe Bazaar. Complete ownership philosophy: hands-on coding + strategic product vision.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
  openGraph: {
    type: 'profile',
    title: 'About Mahdi Akbari Zarkesh - Product Manager Who Codes',
    description: 'Technical Product Manager combining hands-on engineering with strategic product vision. Top 1% academic excellence, 10K+ RPS systems, 51M+ users. Real results, not just theory.',
    url: `${SITE_CONFIG.url}/about`,
  },
};

const timeline = [
  {
    id: 'tpm',
    year: '2024 - Present',
    role: 'Technical Product Manager, AI',
    company: 'alienintellect.ai',
    description: 'Leading multi-agent AI system development from concept to closed beta. Managing cross-functional teams (engineering, design, product) using Scrum and Agile. Building MVP with integrated AI models for creative content generation. KPI and OKR-driven product management.',
    icon: RocketLaunchIcon,
    color: 'primary',
  },
  {
    id: 'senior',
    year: '2022 - 2024',
    role: 'Senior Software Engineer',
    company: 'Cafe Bazaar',
    description: 'Led cross-functional teams through Python to Go migration, designed 10K+ RPS architecture, developed documentation system, and consolidated microservices. Hands-on coding with team mentorship and technical leadership.',
    icon: BriefcaseIcon,
    color: 'accent',
  },
  {
    id: 'engineer',
    year: '2019 - 2022',
    role: 'Software Engineer',
    company: 'Cafe Bazaar',
    description: 'Complete ownership of systems. Worked on products scaled to 51M+ users at Cafe Bazaar. Managed CI/CD, Kubernetes deployments, and Prometheus monitoring with hands-on infrastructure work.',
    icon: BriefcaseIcon,
    color: 'accent',
  },
  {
    id: 'consultant',
    year: '2022 - 2025',
    role: 'Business Consultant',
    company: 'Independent',
    description: 'Strategic consulting for businesses at the intersection of technology and growth. Help companies develop scalable systems, establish robust processes, and make sound architectural decisions.',
    icon: LightBulbIcon,
    color: 'primary',
  },
  {
    id: 'cloud',
    year: '2018 - 2019',
    role: 'Cloud Developer',
    company: 'Abre Ferdowsi',
    description: 'Gained hands-on experience with cloud infrastructure, early cloud adoption strategies, and distributed systems fundamentals.',
    icon: BriefcaseIcon,
    color: 'accent',
  },
] as const;

const achievements = [
  {
    id: 'ferdowsi',
    icon: AcademicCapIcon,
    title: 'Rank #1 at Ferdowsi University',
    description: 'Ranked first out of 200 students in Computer Engineering (20/20 GPA)',
  },
  {
    id: 'sharif',
    icon: TrophyIcon,
    title: 'Top Rank at Sharif University',
    description: "Master's degree with top distinction at Iran's #1 technical university",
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
    title: '10K+ RPS Architecture',
    description: 'Architected and scaled distributed systems handling 10,000+ requests per second',
  },
  {
    id: 'users',
    icon: UserGroupIcon,
    title: '51M+ User Platform',
    description: 'Worked on products scaled to 51+ million users at Cafe Bazaar',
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
      <section className="section bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">
              My Journey in Technology
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600">
              From the foundational logic of code to the strategic vision of product leadership
            </p>
            <div className="prose prose-lg mx-auto text-left">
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
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
              Career Timeline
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

      {/* Key Achievements */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
            Key Achievements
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

      {/* Philosophy */}
      <section className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
              Philosophy on Product & Engineering
            </h2>
            <div className="space-y-8">
              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-primary-600 mb-4">
                  Complete Ownership: From Code to Product
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  I believe in the &quot;zero to 100&quot; philosophy - complete ownership of the entire product lifecycle.
                  As a Technical Product Manager who still codes, I write production Python (with some Golang), manage CI/CD pipelines,
                  self-manage Kubernetes deployments, monitor with Prometheus and Grafana, lead cross-functional teams,
                  and make strategic decisions based on KPIs, OKRs, and A/B tests. This engineering background enables
                  effective technical communication and builds teams that truly understand and own their systems.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-accent-600 mb-4">
                  Technical Excellence in AI & Systems
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  Deep optimization and performance are fundamental to both AI systems and traditional infrastructure.
                  From architecting multi-agent AI workflows with RAG and prompt engineering to migrating Python to Go
                  for 10,000 RPS scalability - technical excellence drives business success. AI observability, LLM
                  evaluation, benchmarking, and traditional system profiling ensure every decision is backed by metrics
                  and continuous improvement.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-primary-600 mb-4">
                  Knowledge Sharing
                </h3>
                <p className="text-neutral-600 leading-relaxed">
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
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-neutral-900">
              Beyond Technology
            </h2>
            <div className="prose prose-lg mx-auto">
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
