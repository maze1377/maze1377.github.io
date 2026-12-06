import { AcademicCapIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import { pageMetadata } from '@/lib/metadata';

const title = 'Research and publications | Mahdi Akbari Zarkesh';
const description = 'My three publications cover blockchain for healthcare data and energy-aware scheduling in fog computing.';
export const metadata = pageMetadata('/research', title, description);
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

export default function ResearchPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">
              Research and publications
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600">
              I studied how to protect healthcare data and reduce energy use in fog computing.
            </p>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="section bg-neutral-50">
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

      {/* Education */}
      <section id="education" className="section scroll-mt-24">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">
              Education
            </h2>
            <div className="space-y-8">
              <div className="glass rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <AcademicCapIcon className="w-8 h-8 text-primary-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-1">
                      M.Sc. in Computer Engineering
                    </h3>
                    <p className="text-lg text-primary-600">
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
                  <AcademicCapIcon className="w-8 h-8 text-accent-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-1">
                      B.Sc. in Computer Engineering
                    </h3>
                    <p className="text-lg text-accent-600">
                      Ferdowsi University of Mashhad · 2017 to 2021
                    </p>
                  </div>
                </div>
                <p className="text-neutral-600 ml-12">
                  <strong>Ranked 1st of 200</strong> in my graduating class.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
