import Image from 'next/image';
import { pageMetadata } from '@/lib/metadata';
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { SITE_CONFIG } from '@/lib/constants';
import { HIGHLIGHTS, SKILL_CATEGORIES } from '@/lib/data/homepage';

export const metadata = pageMetadata('/', `${SITE_CONFIG.name} | ${SITE_CONFIG.title}`, SITE_CONFIG.description, 'profile');

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="section bg-gradient-to-b from-neutral-50 to-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">{SITE_CONFIG.name}</h1>
              <p className="text-2xl md:text-3xl font-semibold gradient-text">{SITE_CONFIG.title}</p>
              <p className="text-lg md:text-xl text-neutral-600 max-w-2xl">
                I grew the OKTAI engineering team from 2 to 11 at Alien Intellect. I wrote its agent memory,
                document retrieval with citations, and evaluation tests. At Cafe Bazaar,
                I designed an update service that handled 10,000+ requests per second at peak.
              </p>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-green-50 border border-green-200">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" aria-hidden="true" />
                <span className="text-sm font-medium text-green-700">Open to remote work from Tehran</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link prefetch={false} href="/portfolio" className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 shadow-lg shadow-primary-600/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 min-h-[52px]">
                  Read case studies <ArrowRightIcon className="w-5 h-5 ml-2" aria-hidden="true" />
                </Link>
                <Link prefetch={false} href="/contact" className="inline-flex items-center justify-center px-6 py-3 bg-white text-neutral-900 font-medium rounded-xl border-2 border-neutral-300 hover:border-primary-500 hover:bg-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 min-h-[48px]">
                  Contact me
                </Link>
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-xs aspect-square glass rounded-3xl overflow-hidden">
                <Image src="/images/profile.webp" alt="Mahdi Akbari Zarkesh" width={640} height={640} priority sizes="(max-width: 1024px) 80vw, 320px" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm bg-white" aria-labelledby="selected-work-title">
        <div className="container-custom">
          <h2 id="selected-work-title" className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900">Selected work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {HIGHLIGHTS.map((item) => (
              <article key={item.id} className="glass rounded-2xl p-6 text-center">
                <item.icon className="w-10 h-10 mx-auto mb-3 text-primary-600" aria-hidden="true" />
                <p className="text-4xl font-bold text-primary-600 mb-3">{item.metric}</p>
                <h3 className="text-sm font-semibold text-neutral-900 mb-1">{item.label}</h3>
                <p className="text-sm text-neutral-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-neutral-50" aria-labelledby="skills-title">
        <div className="container-custom">
          <h2 id="skills-title" className="text-4xl md:text-5xl font-bold mb-12 text-neutral-900 text-center">Engineering experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((category) => (
              <section key={category.id} className="glass rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary-600">{category.category}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill) => <li key={skill} className="flex items-start gap-2 text-neutral-700"><span aria-hidden="true" className="text-accent-500">✓</span>{skill}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="writing-title">
        <div className="container-custom">
          <h2 id="writing-title" className="text-3xl md:text-4xl font-bold text-center mb-10 text-neutral-900">Engineering writing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link prefetch={false} href="/blog/one-ab-test-standard-across-services/" className="glass rounded-2xl p-8 hover:border-primary-600">
              <h3 className="text-xl font-bold text-primary-700">One A/B test standard across services</h3>
              <p className="mt-3 text-neutral-700">How several teams used the same hashing library to keep a user in the same experiment group.</p>
            </Link>
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold">More engineering notes</h3>
              <div className="mt-3 flex flex-wrap gap-4 text-primary-700 underline underline-offset-4">
                <Link prefetch={false} href="/blog">Browse the blog</Link>
                <a href="https://t.me/mahdi_akbari_zarkesh">Telegram channel</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-primary-800 text-white">
        <div className="px-4 text-center max-w-3xl mx-auto space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">Looking for a Tech Lead?</h2>
          <p className="text-xl opacity-90 leading-relaxed">I build backend systems and AI products with teams. I&apos;m also open to senior Go backend roles.</p>
          <Link prefetch={false} href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-neutral-100 min-h-[52px]">Contact me</Link>
        </div>
      </section>
    </div>
  );
}
