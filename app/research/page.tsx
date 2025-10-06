import type { Metadata } from 'next';
import { AcademicCapIcon, ArrowTopRightOnSquareIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

export const metadata: Metadata = {
  title: 'Research & Publications | Mehdi Akbari Zarkesh',
  description: 'Published academic research in Blockchain & Healthcare, Fog Computing, and Workflow Scheduling. Papers published in Springer and other prestigious journals.',
  openGraph: {
    title: 'Research & Publications - Mehdi Akbari Zarkesh',
    description: 'Published academic research in Blockchain, Healthcare, Fog Computing, and distributed systems.',
  },
};

interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  doi?: string;
  url?: string;
  abstract: string;
  keywords: string[];
  citations?: string;
}

const publications: Publication[] = [
  {
    id: 'fog-computing',
    title: 'Energy-aware workflow scheduling in fog computing using a hybrid chaotic algorithm',
    authors: 'Mohammadzadeh, A., Akbari Zarkesh, M., Haji Shahmohamd, P. et al.',
    venue: 'The Journal of Supercomputing (Springer)',
    year: '2023',
    doi: '10.1007/s11227-023-05330-z',
    url: 'https://link.springer.com/article/10.1007/s11227-023-05330-z',
    abstract: 'This paper proposes a hybrid discrete optimization method called HDSOS-GOA using Dynamic Voltage and Frequency Scaling (DVFS) for scientific workflow scheduling in fog computing environments. The method combines Symbiotic Organisms Search (SOS) and Grasshopper Optimization Algorithm (GOA) with learning automata to reduce energy usage and makespan while improving performance compared to PSO and GWO algorithms.',
    keywords: ['Fog Computing', 'Workflow Scheduling', 'Energy Optimization', 'IoT Applications', 'Hybrid Algorithm'],
    citations: 'Cited in multiple publications (2024-2025) including Computing, Cluster Computing, and Software: Practice and Experience journals',
  },
  {
    id: 'faas-workflow',
    title: 'An assignment mechanism for workflow scheduling in Function as a Service edge environment',
    authors: 'Akbari Zarkesh, M. et al.',
    venue: 'Future Generation Computer Systems (FGCS)',
    year: '2023',
    abstract: 'This research presents a novel assignment mechanism for efficient workflow scheduling in Function as a Service (FaaS) edge computing environments. The proposed approach addresses the challenges of resource allocation, task scheduling, and performance optimization in serverless edge computing architectures.',
    keywords: ['FaaS', 'Edge Computing', 'Workflow Scheduling', 'Serverless', 'Resource Allocation'],
  },
  {
    id: 'blockchain-healthcare',
    title: 'Blockchain Applications in Healthcare Systems',
    authors: 'Akbari Zarkesh, M. et al.',
    venue: 'Academic Journal (Master&apos;s Thesis Research)',
    year: '2022',
    abstract: 'This research explores the intersection of Blockchain technology and Healthcare systems, investigating how distributed ledger technology can enhance data security, patient privacy, interoperability, and trust in healthcare data management. The study presents practical implementations and analyzes the challenges and opportunities of blockchain adoption in healthcare.',
    keywords: ['Blockchain', 'Healthcare', 'Data Security', 'Privacy', 'Distributed Systems'],
  },
];

const researchAreas = [
  {
    id: 'blockchain',
    title: 'Blockchain & Healthcare',
    description: 'Investigating distributed ledger technology applications in healthcare systems for enhanced security and privacy.',
    icon: AcademicCapIcon,
  },
  {
    id: 'fog-edge',
    title: 'Fog & Edge Computing',
    description: 'Optimizing resource allocation and workflow scheduling in distributed edge computing environments.',
    icon: DocumentTextIcon,
  },
  {
    id: 'workflow',
    title: 'Workflow Optimization',
    description: 'Energy-efficient scheduling algorithms and performance optimization in distributed systems.',
    icon: AcademicCapIcon,
  },
  {
    id: 'kubernetes',
    title: 'Kubernetes & Scalability',
    description: 'Node autoscaling and application-level fault tolerance strategies for container orchestration.',
    icon: DocumentTextIcon,
  },
];

export default function ResearchPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white dark:from-neutral-900 dark:to-neutral-950">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white">
              Research & Publications
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-300">
              Bridging academic research with real-world engineering impact
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="px-4 py-2 glass rounded-lg">
                <span className="font-bold text-primary-600 dark:text-primary-400">3</span>
                <span className="ml-2 text-neutral-600 dark:text-neutral-400">Published Papers</span>
              </div>
              <div className="px-4 py-2 glass rounded-lg">
                <span className="font-bold text-primary-600 dark:text-primary-400">Springer</span>
                <span className="ml-2 text-neutral-600 dark:text-neutral-400">Journal Publication</span>
              </div>
              <div className="px-4 py-2 glass rounded-lg">
                <span className="font-bold text-primary-600 dark:text-primary-400">2024-2025</span>
                <span className="ml-2 text-neutral-600 dark:text-neutral-400">Citations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="section">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
            Research Focus Areas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {researchAreas.map((area) => {
              const Icon = area.icon;
              return (
                <div key={area.id} className="glass rounded-2xl p-6 text-center">
                  <Icon className="w-12 h-12 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                    {area.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="section bg-neutral-50 dark:bg-neutral-900/50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
            Published Papers
          </h2>
          <div className="max-w-5xl mx-auto space-y-8">
            {publications.map((paper) => (
              <article key={paper.id} className="glass rounded-3xl p-8 md:p-10">
                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-4">
                  {paper.title}
                </h3>

                {/* Meta Information */}
                <div className="space-y-2 mb-6 text-sm md:text-base">
                  <p className="text-neutral-600 dark:text-neutral-400">
                    <span className="font-semibold">Authors:</span> {paper.authors}
                  </p>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    <span className="font-semibold">Published in:</span> {paper.venue} ({paper.year})
                  </p>
                  {paper.doi && (
                    <p className="text-neutral-600 dark:text-neutral-400">
                      <span className="font-semibold">DOI:</span> {paper.doi}
                    </p>
                  )}
                </div>

                {/* Abstract */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-neutral-900 dark:text-white mb-3">
                    Abstract
                  </h4>
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {paper.abstract}
                  </p>
                </div>

                {/* Keywords */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-2">
                    Keywords
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {paper.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="px-3 py-1 text-sm font-medium rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Citations */}
                {paper.citations && (
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-2">
                      Citations & Impact
                    </h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {paper.citations}
                    </p>
                  </div>
                )}

                {/* Link */}
                {paper.url && (
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
                  >
                    Read Full Paper
                    <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Background */}
      <section className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
              Academic Background
            </h2>
            <div className="space-y-8">
              <div className="glass rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <AcademicCapIcon className="w-8 h-8 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
                      Master&apos;s Degree in Computer Engineering
                    </h3>
                    <p className="text-lg text-primary-600 dark:text-primary-400">
                      Sharif University of Technology
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 text-neutral-600 dark:text-neutral-300 ml-12">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-400" />
                    Ranked <strong>1st out of 200 students</strong>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-400" />
                    Master&apos;s Thesis: Blockchain and Health Care
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-400" />
                    Research: Kubernetes Scalability & Fault Tolerance (Grade: A)
                  </li>
                </ul>
              </div>

              <div className="glass rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-4">
                  <AcademicCapIcon className="w-8 h-8 text-accent-600 dark:text-accent-400 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
                      Bachelor&apos;s Degree in Computer Engineering
                    </h3>
                    <p className="text-lg text-accent-600 dark:text-accent-400">
                      Top of Class
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 text-neutral-600 dark:text-neutral-300 ml-12">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-600 dark:bg-accent-400" />
                    <strong>Perfect GPA: 20/20</strong>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-600 dark:bg-accent-400" />
                    Graduated as <strong>top entrant in cohort</strong>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-600 dark:bg-accent-400" />
                    <strong>2-year membership</strong> in Iran&apos;s National Elite Foundation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-600 dark:bg-accent-400" />
                    Multiple awards in robotics competitions
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
