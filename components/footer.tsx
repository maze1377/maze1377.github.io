import Link from 'next/link';
import { NAVIGATION_ITEMS, SOCIAL_LINKS, SITE_CONFIG } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 text-sm text-neutral-700">
      <div className="container-custom grid gap-6 py-10 md:grid-cols-3">
        <div>
          <p className="font-semibold text-neutral-900">{SITE_CONFIG.name}</p>
          <p className="mt-1">{SITE_CONFIG.location}</p>
          <a className="mt-2 inline-block text-primary-700 hover:underline" href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {NAVIGATION_ITEMS.filter(({ id }) => id !== 'home').map(({ id, href, name }) => (
              <li key={id}><Link href={href} prefetch={false} className="inline-block py-2 hover:underline">{name}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-start gap-4 md:justify-end">
          {SOCIAL_LINKS.map(({ id, name, href }) => (
            <a key={id} href={href} className="inline-block py-2 text-primary-700 hover:underline">{name}</a>
          ))}
          <Link href="/privacy" prefetch={false} className="inline-block py-2 hover:underline">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
