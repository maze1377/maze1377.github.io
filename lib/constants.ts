/**
 * Shared constants for the application
 */

const roleTitles = ['Engineering Manager', 'Technical Lead'] as const;

export const RESUME_PDF_PATH = '/Mahdi-Akbari-Zarkesh-Resume.pdf';

export const SITE_CONFIG = {
  name: 'Mahdi Akbari Zarkesh',
  roleTitles,
  title: `${roleTitles[0]} | Hands-on Tech Lead | Distributed Systems & AI`,
  description: "Engineering manager and hands-on tech lead with 7+ years in software engineering. I design systems for scale and still write the code, in Go and Python, for AI agent platforms and high-traffic backend services.",
  email: 'm_akbarizarkesh@yahoo.com',
  location: 'Tehran, Iran · Remote',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://mahdiakbarizarkesh.ir',
} as const;

export const NAVIGATION_ITEMS = [
  { id: 'home', name: 'Home', href: '/' },
  { id: 'about', name: 'About', href: '/about' },
  { id: 'portfolio', name: 'Portfolio', href: '/portfolio' },
  { id: 'blog', name: 'Blog', href: '/blog' },
  { id: 'research', name: 'Research', href: '/research' },
  { id: 'services', name: 'Services', href: '/services' },
  { id: 'contact', name: 'Contact', href: '/contact' },
] as const;

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mahdiakbarizarkesh/',
  },
  {
    id: 'github',
    name: 'GitHub',
    href: 'https://github.com/maze1377',
  },
] as const;

export const CONTACT_LINKS = {
  telegram: {
    channel: {
      username: '@mahdi_akbari_zarkesh',
      url: 'https://t.me/mahdi_akbari_zarkesh',
    },
    personal: {
      username: '@M_A_Z_1377',
      url: 'https://t.me/M_A_Z_1377',
    },
  },
  linkedin: 'https://www.linkedin.com/in/mahdiakbarizarkesh/',
} as const;
