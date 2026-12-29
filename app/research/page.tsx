import Link from 'next/link';
import { AcademicCapIcon, ArrowTopRightOnSquareIcon, TicketIcon, TrophyIcon } from '@heroicons/react/24/outline';
import { pageMetadata } from '@/lib/metadata';
import { TALKS, talkCaseStudy } from '@/lib/data/talks';

const title = 'Research, talks and teaching | Mahdi Akbari Zarkesh';
const description = 'My three publications cover blockchain for healthcare data and energy-aware scheduling in fog computing. I also spoke at the Sharif University Job Fair and at Software Freedom Day, and taught Django and Go at Quera.';
export const metadata = pageMetadata('/research', title, description);

const pageLinks = [
  { href: '#publications', label: 'Published papers' },
  { href: '#talks', label: 'Talks and teaching' },
  { href: '#education', label: 'Education and honors' },
  { href: '#certifications', label: 'Certifications' },
];

const publications = [
  {
    doi: '10.24200/sci.2025.66018.9798',
    url: 'https://doi.org/10.24200/sci.2025.66018.9798',
    linkLabel: 'Publisher page',
    title: 'Blockchain-Based IoT Framework with In-Depth Security Analysis and Performance Benchmarks for Real-World Healthcare Fog Applications',
    contribution: 'Second author',
    venue: 'Scientia Iranica, Transactions D',
    year: '2025',
    summary: 'We tested EdgeLinker on a healthcare fog-computing testbed and analyzed attacks on its blockchain and device communications.',
    keywords: ['Blockchain', 'Healthcare IoT', 'Security'],
  },
  {
    doi: '10.1109/CPSAT64082.2024.10745419',
    url: 'https://arxiv.org/abs/2408.15838',
    linkLabel: 'Read the preprint on arXiv',
    title: 'EdgeLinker: Practical Blockchain-Based Framework for Healthcare Fog Applications to Enhance Security in Edge-IoT Data Communications',
    contribution: 'First author',
    venue: 'IEEE CPSAT',
    year: '2024',
    summary: 'We introduced EdgeLinker to protect healthcare data exchanged between edge devices and fog nodes.',
    keywords: ['Blockchain', 'Healthcare IoT', 'Edge computing'],
  },
  {
    doi: '10.1007/s11227-023-05330-z',
    url: 'https://link.springer.com/article/10.1007/s11227-023-05330-z',
    linkLabel: 'Publisher page',
    title: 'Energy-Aware Workflow Scheduling in Fog Computing Using a Hybrid Chaotic Algorithm',
    contribution: 'Second author',
    venue: 'The Journal of Supercomputing (Springer)',
    year: '2023',
    summary: 'We studied how a scheduling algorithm can reduce energy use when assigning a workflow to fog computing resources.',
    keywords: ['Fog computing', 'Workflow scheduling', 'Energy use'],
  },
] as const;

/** Same list as "Certifications & languages" on the resume. */
const certifications = [
  { name: 'Google Cloud', detail: 'Fundamentals, Foundation, Core Services, Scaling and Automation' },
  { name: 'Product Management', detail: 'Bozhan' },
  { name: 'Teamwork Skills', detail: 'University of Colorado Boulder' },
  { name: 'Ethical Hacking', detail: 'Maktabkhooneh' },
  { name: 'English', detail: 'Professional working proficiency' },
  { name: 'Persian', detail: 'Native' },
] as const;

/** Things outside my two main roles. Each sentence comes from an article on this site or from the About page. */
const otherWork = [
  {
    id: 'linux-user-group',
    text: 'I helped organize the Ferdowsi Linux User Group.',
    href: '/blog/software-freedom-day-mashhad/',
    linkLabel: 'The talk I gave there',
  },
  {
    id: 'earlier-teaching',
    text: 'Before Quera, I taught in schools, vocational classes and private lessons.',
    href: '/blog/teaching-golang-python-bootcamps/',
    linkLabel: 'How I teach now',
  },
  {
    id: 'startups',
    text: 'I founded three fintech startups and advised early-stage startups part-time from April 2023 to July 2025.',
    href: '/about/#experience',
    linkLabel: 'About page',
  },
] as const;

export default function ResearchPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">
              Research, talks and teaching
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600">
              I published on blockchain for healthcare data and on energy-aware scheduling in fog computing.
              I also give talks and teach Django and Go.
            </p>
            <nav aria-label="On this page">
              <ul className="flex flex-wrap justify-start gap-x-5 gap-y-1 text-left text-base font-medium leading-6 text-primary-700 sm:justify-center sm:text-center">
                {pageLinks.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} className="inline-block py-2 underline decoration-primary-300 underline-offset-4">{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section id="publications" className="section bg-neutral-50 scroll-mt-24">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
            Published papers
          </h2>
          <div className="max-w-5xl mx-auto space-y-8">
            {publications.map((paper) => (
              <article key={paper.doi} className="glass rounded-3xl p-8 md:p-10">
                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4">
                  {paper.title}
                </h3>

                {/* Meta Information */}
                <div className="space-y-2 mb-6 text-sm md:text-base">
                  <p className="text-neutral-600">
                    {paper.venue} ({paper.year}) · {paper.contribution}
                  </p>
                  <p className="text-neutral-600">
                    <a href={`https://doi.org/${paper.doi}`} className="text-primary-700 underline underline-offset-4">
                      DOI {paper.doi}
                    </a>
                  </p>
                </div>

                <p className="mb-6 text-neutral-600 leading-relaxed">
                  {paper.summary}
                </p>

                {/* Keywords */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-neutral-900 mb-2">
                    Keywords
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {paper.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="px-3 py-1 text-sm font-medium rounded-lg bg-primary-100 text-primary-700"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${paper.linkLabel} · ${paper.title}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
                >
                  {paper.linkLabel}
                  <ArrowTopRightOnSquareIcon className="w-5 h-5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Talks and teaching */}
      <section id="talks" className="section scroll-mt-24">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
            Talks and teaching
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {TALKS.map((talk) => {
              const Icon = talk.icon;
              const study = talkCaseStudy(talk);
              return (
                <article key={talk.id} className="glass rounded-3xl p-6 md:p-8 flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-12 h-12 rounded-2xl bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-medium text-neutral-500">
                      {talk.when ? `${talk.kind} · ${talk.when}` : talk.kind}
                    </p>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {talk.title}
                  </h3>
                  <p className="text-primary-700 font-medium mb-3">{talk.event}</p>
                  <p className="mb-6 flex-1 text-neutral-600 leading-relaxed">{talk.summary}</p>
                  <div className="space-y-2 text-sm font-medium">
                    <Link prefetch={false} href={`/blog/${talk.articleId}/`} className="block text-primary-700 underline underline-offset-4">
                      Read the write-up
                    </Link>
                    {study && (
                      <Link prefetch={false} href={`/portfolio/#${study.id}`} className="block text-primary-700 underline underline-offset-4">
                        The case study behind the talk
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <h3 className="text-2xl font-bold text-center mt-16 mb-8 text-neutral-900">
            Other things I have done
          </h3>
          <ul className="max-w-4xl mx-auto space-y-4">
            {otherWork.map((item) => (
              <li key={item.id} className="glass rounded-2xl p-5 md:p-6 text-neutral-600">
                {item.text}{' '}
                <Link prefetch={false} href={item.href} className="text-primary-700 underline underline-offset-4">
                  {item.linkLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section bg-neutral-50 scroll-mt-24">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
              Education and honors
            </h2>
            <div className="space-y-8">
              <div className="glass rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <AcademicCapIcon className="w-8 h-8 text-primary-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-1">
                      M.Sc. in Computer Engineering
                    </h3>
                    <p className="text-lg text-primary-800">
                      Sharif University of Technology · 2021 to 2023
                    </p>
                  </div>
                </div>
                <p className="text-neutral-600 ml-12">
                  My master&apos;s thesis was <cite>Improving Security and Integrity of Healthcare Data Using Blockchain</cite>.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <AcademicCapIcon className="w-8 h-8 text-primary-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-1">
                      B.Sc. in Computer Engineering
                    </h3>
                    <p className="text-lg text-primary-800">
                      Ferdowsi University of Mashhad · 2017 to 2021
                    </p>
                  </div>
                </div>
                <p className="text-neutral-600 ml-12">
                  <strong>Ranked 1st of 200</strong> in my graduating class.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <TrophyIcon className="w-8 h-8 text-primary-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-1">
                      National Elite Foundation
                    </h3>
                    <p className="text-lg text-primary-800">Member · 2018 to 2020</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="section scroll-mt-24">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
            Certifications and languages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {certifications.map(({ name, detail }) => (
              <div key={name} className="glass rounded-2xl p-5 flex items-start gap-3">
                <TicketIcon className="w-6 h-6 text-primary-600 mt-1 flex-shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-neutral-900">{name}</h3>
                  <p className="text-sm text-neutral-600">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
