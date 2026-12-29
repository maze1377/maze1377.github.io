import Link from 'next/link';
import { Fragment } from 'react';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { pageMetadata } from '@/lib/metadata';
import { CASE_STUDIES, caseStudiesByIds, type CaseStudy, type SkillCategoryId } from '@/lib/data/case-studies';
import { SKILL_CATEGORIES } from '@/lib/data/homepage';

const title = 'Engineering case studies | Mahdi Akbari Zarkesh';
const description = 'I led the OKTAI agent platform and built production systems at Cafe Bazaar, including the app update service, a shared A/B testing system and a payment platform designed as a state machine.';
export const metadata = pageMetadata('/portfolio', title, description);

const skillLabels = new Map(SKILL_CATEGORIES.map(({ id, category }) => [id as SkillCategoryId, category]));

function commaList(items: readonly { key: string; label: string; href: string }[]) {
  return items.map((item, index) => (
    <Fragment key={item.key}>
      {index > 0 && ' · '}
      <Link prefetch={false} href={item.href} className="text-primary-700 underline underline-offset-4">{item.label}</Link>
    </Fragment>
  ));
}

function Connections({ study }: { study: CaseStudy }) {
  const related = caseStudiesByIds(study.related);
  const skills = study.skills.map((id) => ({ key: id, label: skillLabels.get(id) ?? id, href: `/#skills-${id}` }));
  return (
    <div className="space-y-2 text-sm text-neutral-600">
      <p>
        <span className="font-semibold text-neutral-900">Skills:</span> {commaList(skills)}
      </p>
      {related.length > 0 && (
        <p>
          <span className="font-semibold text-neutral-900">Related:</span>{' '}
          {commaList(related.map((item) => ({ key: item.id, label: item.shortTitle, href: `#${item.id}` })))}
        </p>
      )}
    </div>
  );
}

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
              Decisions I made on AI architecture, team building and backend design, with the results we measured.
            </p>
            <p className="text-neutral-600">
              <Link prefetch={false} href="/#skills-title" className="text-primary-700 underline underline-offset-4">See them by skill</Link>
              {' · '}
              <Link prefetch={false} href="/about/#experience" className="text-primary-700 underline underline-offset-4">See them by role</Link>
            </p>
            <nav aria-label="Case studies">
              <ul className="flex flex-wrap justify-start gap-x-5 gap-y-1 text-left text-base font-medium leading-6 text-primary-700 sm:justify-center sm:text-center">
                {CASE_STUDIES.map((study) => (
                  <li key={study.id}>
                    <a href={`#${study.id}`} className="inline-block py-2 underline decoration-primary-300 underline-offset-4">{study.title}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section">
        <div className="container-custom">
          <div className="space-y-16">
            {CASE_STUDIES.map((study, index) => {
              const Icon = study.icon;
              return (
                <div key={study.id} id={study.id} className="mx-auto max-w-3xl scroll-mt-24">
                  <div className="glass rounded-3xl p-5 sm:p-8 md:p-12">
                    {/* Header */}
                    <div className="mb-8 flex items-start gap-4 md:gap-6">
                      <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl md:h-16 md:w-16 md:rounded-2xl ${
                        study.color === 'primary' ? 'bg-primary-100' : 'bg-accent-100'
                      }`}>
                        <Icon className={`h-6 w-6 md:h-8 md:w-8 ${study.color === 'primary' ? 'text-primary-600' : 'text-accent-600'}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h2 className="mb-2 text-2xl font-bold text-neutral-900 md:text-3xl">
                          {study.title}
                        </h2>
                        <div className="flex flex-wrap gap-4 text-sm text-neutral-600 md:text-base">
                          <Link prefetch={false} href={`/about/#${study.companyId}`} className="font-medium text-primary-700 underline underline-offset-4">{study.company}</Link>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {study.challenge && (
                        <div>
                          <h3 className="mb-2 text-sm font-semibold text-primary-800">Problem</h3>
                          <p className="max-w-prose text-lg leading-8 text-neutral-800">{study.challenge}</p>
                        </div>
                      )}

                      <div>
                        <h3 className="mb-2 text-sm font-semibold text-primary-800">What I did</h3>
                        <p className="max-w-prose text-lg leading-8 text-neutral-800">{study.solution}</p>
                      </div>

                      {study.results.length > 0 && (
                        <div>
                          <h3 className="mb-2 text-sm font-semibold text-primary-800">Result</h3>
                          <ul className="space-y-2">
                            {study.results.map((result, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <span aria-hidden="true" className={`mt-3 h-2 w-2 flex-shrink-0 rounded-full ${
                                  study.color === 'primary' ? 'bg-primary-600' : 'bg-accent-600'
                                }`} />
                                <span className="text-lg leading-8 text-neutral-800">{result}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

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

                      <Connections study={study} />

                      {study.article && (
                        <div>
                          <Link prefetch={false} href={`/blog/${study.article}/`} className="inline-block font-medium text-primary-700 underline underline-offset-4">
                            Read the article<span className="sr-only"> about {study.title}</span>
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Divider */}
                  {index < CASE_STUDIES.length - 1 && (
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
              Get in touch about engineering manager and technical lead roles in AI or backend engineering.
            </p>
            <Link
              href="/contact"
              prefetch={false}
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
