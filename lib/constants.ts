/**
 * Shared constants for the application
 */

const roleTitles = ['Engineering Manager', 'Technical Lead'] as const;

export const RESUME_PDF_PATH = '/Mahdi-Akbari-Zarkesh-Resume.pdf';
export const PROFILE_IMAGE_PATH = '/images/profile.webp';

export const SITE_CONFIG = {
  name: 'Mahdi Akbari Zarkesh',
  shortName: 'Mahdi Akbari',
  roleTitles,
  title: `${roleTitles[0]} | Hands-on Tech Lead | Distributed Systems & AI`,
  description: 'Engineering manager and hands-on tech lead. Grew a team from 2 to 11, took OKTAI to private beta, and built a Go service at 10,000+ requests per second.',
  summary: 'Mahdi Akbari Zarkesh is an engineering manager and hands-on tech lead in Tehran. At Alien Intellect he grew engineering from 2 to 11 and led the OKTAI agent platform to private beta, including a one-month rewrite from five LangGraph contexts to one agent. At Cafe Bazaar he built the Go update service for a marketplace with 51 million users. The endpoint handled 10,000+ requests per second at peak, with p99 latency under 70 ms and 99.9% uptime. He wrote a shared hashing library so one experiment group stayed the same across services, and he merged services that depended on each other in business terms. Average memory use fell about 75% and average response time fell 80%, measured in Grafana and Metabase over the week before and the week after. He holds an M.Sc. in Computer Engineering from Sharif University of Technology and ranked first of 200 in his B.Sc. at Ferdowsi University of Mashhad.',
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
