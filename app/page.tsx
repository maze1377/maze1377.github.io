import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { pageMetadata } from '@/lib/metadata';
import { PROFILE_IMAGE_PATH, RESUME_PDF_PATH, SITE_CONFIG } from '@/lib/constants';
import { HIGHLIGHTS, SKILL_CATEGORIES } from '@/lib/data/homepage';
import { caseStudiesForSkill } from '@/lib/data/case-studies';

export const metadata = pageMetadata('/', `${SITE_CONFIG.name} | ${SITE_CONFIG.roleTitles[0]} & Hands-on Tech Lead`, SITE_CONFIG.description, 'profile');

const heroTitle = SITE_CONFIG.title.replace('Hands-on Tech Lead', 'Hands\u2011on\u00a0Tech\u00a0Lead');
const claimClass = 'font-medium text-primary-700 underline underline-offset-4';
const portraitSizes = '(min-width: 768px) 448px, (min-width: 640px) 384px, calc(100vw - 32px)';
const portraitSrcSet = [480, 680, 800]
  .map((width) => `/images/profile-${width}.avif ${width}w`)
  .join(', ');

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="section bg-gradient-to-b from-neutral-50 to-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">{SITE_CONFIG.name}</h1>
              <p className="text-2xl md:text-3xl font-semibold text-primary-800 text-balance">{heroTitle}</p>
              <p className="text-lg md:text-xl leading-relaxed text-neutral-800 max-w-2xl">
                I lead engineering teams and write code alongside them in Go and Python. At Alien Intellect,
                I grew engineering from <Link prefetch={false} href="/portfolio/#engineering-team" className={claimClass}>2 to 11</Link> and led an <Link prefetch={false} href="/portfolio/#oktai-agent-platform" className={claimClass}>AI agent platform to private beta</Link>. At Cafe Bazaar,
                I built an update service for 51 million users. It handled <Link prefetch={false} href="/portfolio/#rps-architecture" className={claimClass}>10,000+ requests per second at peak</Link>,
                with p99 latency under 70 ms and 99.9% uptime.
              </p>
              <div className="flex flex-col gap-4 pt-2 sm:flex-row">
                <Link prefetch={false} href="/portfolio" className="inline-flex min-h-14 w-full items-center justify-center rounded-xl bg-primary-600 px-8 font-semibold text-white shadow-lg shadow-primary-600/20 hover:bg-primary-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 sm:w-auto">
                  Read case studies <ArrowRightIcon className="ml-2 h-5 w-5" aria-hidden="true" />
                </Link>
                <a href={RESUME_PDF_PATH} className="inline-flex min-h-14 w-full items-center justify-center rounded-xl border-2 border-neutral-300 bg-white px-8 font-medium text-neutral-900 hover:border-primary-500 hover:bg-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 sm:w-auto">
                  Download resume (PDF)
                </a>
              </div>
            </div>
            <div className="relative mt-16 flex min-w-0 justify-center lg:mt-0 lg:justify-end">
              <div className="relative aspect-square w-72 max-w-full overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-primary-900/10 ring-2 ring-primary-200 sm:w-full sm:max-w-sm md:max-w-md">
                <picture className="block h-full">
                  <source type="image/avif" srcSet={portraitSrcSet} sizes={portraitSizes} />
                  <Image src={PROFILE_IMAGE_PATH} alt={SITE_CONFIG.name} width={800} height={800} loading="eager" fetchPriority="high" className="h-full w-full object-cover" />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm bg-white" aria-labelledby="selected-work-title">
        <div className="container-custom">
          <h2 id="selected-work-title" className="mb-8 text-center text-3xl font-bold text-neutral-900 md:mb-12 md:text-4xl">Selected work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {HIGHLIGHTS.map((item) => (
              <Link key={item.id} href={item.href} prefetch={false} className="glass rounded-2xl p-6 text-center hover:border-primary-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600">
                <item.icon className="w-10 h-10 mx-auto mb-3 text-primary-600" aria-hidden="true" />
                <p className="text-4xl font-bold text-primary-600 mb-3">{item.metric}</p>
                <h3 className="mb-1 text-base font-semibold text-neutral-900">{item.label}</h3>
                <p className="text-sm text-neutral-600">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-neutral-50" aria-labelledby="skills-title">
        <div className="container-custom">
          <h2 id="skills-title" className="mb-8 text-center text-3xl font-bold text-neutral-900 md:mb-12 md:text-4xl">Engineering experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((category) => {
              const evidence = caseStudiesForSkill(category.id as never);
              return (
                <section key={category.id} id={`skills-${category.id}`} className="glass rounded-2xl p-6 scroll-mt-24">
                  <h3 className="mb-4 text-xl font-semibold text-primary-800">{category.category}</h3>
                  <ul className="space-y-2">
                    {category.skills.map((skill) => <li key={skill} className="flex items-start gap-2 text-neutral-700"><span aria-hidden="true" className="text-accent-500">✓</span>{skill}</li>)}
                  </ul>
                  {evidence.length > 0 && (
                    <p className="mt-4 text-sm text-neutral-600">
                      <span className="font-semibold text-neutral-900">In practice:</span>{' '}
                      {evidence.map((study, index) => (
                        <Fragment key={study.id}>
                          {index > 0 && ' · '}
                          <Link prefetch={false} href={`/portfolio/#${study.id}`} className="text-primary-700 underline underline-offset-4">{study.shortTitle}</Link>
                        </Fragment>
                      ))}
                    </p>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="writing-title">
        <div className="container-custom">
          <h2 id="writing-title" className="text-3xl md:text-4xl font-bold text-center mb-10 text-neutral-900">Engineering writing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link prefetch={false} href="/blog/unifying-production-ai-agent/" className="glass rounded-2xl p-8 hover:border-primary-600">
              <h3 className="text-xl font-bold text-primary-800">From five agent contexts to one</h3>
              <p className="mt-3 text-neutral-700">Why I led the rewrite to a shared runtime and what it changed for users.</p>
            </Link>
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold">More engineering notes</h3>
              <div className="mt-3 flex flex-wrap gap-4 text-primary-700 underline underline-offset-4">
                <Link prefetch={false} href="/blog">Browse the blog</Link>
                <Link prefetch={false} href="/research/#talks">Talks and teaching</Link>
                <a href="https://t.me/mahdi_akbari_zarkesh">Telegram channel</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-primary-800 text-white">
        <div className="px-4 text-center max-w-3xl mx-auto space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">Looking for an engineering manager or tech lead?</h2>
          <p className="text-xl opacity-90 leading-relaxed">Tell me what your team is building and where you need help.</p>
          <Link prefetch={false} href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-neutral-100 min-h-[52px]">Contact me</Link>
        </div>
      </section>
    </div>
  );
}
