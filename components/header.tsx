'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { NAVIGATION_ITEMS } from '@/lib/constants';

export function Header() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const menu = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  function links(menu: boolean) {
    const item = menu
      ? 'block rounded-lg px-3 py-3 text-base font-medium hover:bg-neutral-100'
      : 'block rounded-lg px-3 py-2 text-sm font-medium hover:bg-neutral-100';
    return NAVIGATION_ITEMS.map(({ id, name, href }) => {
      const current = pathname === href;
      const active = current || (href !== '/' && pathname.startsWith(href + '/'));
      return (
        <li key={id}>
          <Link href={href} prefetch={false} onClick={closeMenu}
            aria-current={current ? 'page' : active ? 'location' : undefined}
            className={`${item} ${active ? 'bg-primary-50 text-primary-800' : 'text-neutral-700'}`}>
            {name}
          </Link>
        </li>
      );
    });
  }

  return (
    <header className="sticky top-0 z-50 border-b-2 border-primary-600 bg-[#FFFCF8]">
      <nav className="container-custom flex h-16 items-center justify-between" aria-label="Main navigation">
        <Link href="/" prefetch={false} onClick={closeMenu} className="text-xl font-bold text-primary-800">Mahdi Akbari</Link>
        <ul className="hidden items-center gap-1 md:flex">{links(false)}</ul>
        <details ref={menu} className="relative md:hidden" onKeyDown={(event) => {
          if (event.key === 'Escape' && menu.current?.open) {
            closeMenu();
            menu.current.querySelector('summary')?.focus();
          }
        }}>
          <summary className="cursor-pointer rounded-lg px-3 py-3 text-sm font-semibold text-primary-800">Menu</summary>
          <ul className="absolute right-0 mt-1 w-56 rounded-lg border border-neutral-200 bg-white p-2 shadow-lg">{links(true)}</ul>
        </details>
      </nav>
    </header>
  );
}
