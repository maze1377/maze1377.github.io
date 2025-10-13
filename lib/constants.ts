/**
 * Shared constants for the application
 */

export const SITE_CONFIG = {
  name: 'Mahdi Akbari Zarkesh',
  title: 'AI Technical Product Manager | Solutions Architect',
  email: 'm_akbarizarkesh@yahoo.com',
  location: 'Iran • Open to Remote Work',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://mahdiakbari.dev',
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

export const ANIMATION_CONSTANTS = {
  DURATION: {
    FAST: 0.2,
    NORMAL: 0.5,
    SLOW: 1.0,
  },
  OFFSET: {
    SMALL: 10,
    MEDIUM: 20,
    LARGE: 40,
  },
} as const;
