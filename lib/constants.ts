/**
 * Shared constants for the application
 */

export const SITE_CONFIG = {
  name: 'Mehdi Akbari Zarkesh',
  title: 'Technical Product Manager & System Architect',
  email: 'm_akbarizarkesh@yahoo.com',
  location: 'Tehran, Iran',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://mahdiakbarizarkesh.ir',
} as const;

export const NAVIGATION_ITEMS = [
  { id: 'home', name: 'Home', href: '/' },
  { id: 'about', name: 'About', href: '/about' },
  { id: 'portfolio', name: 'Portfolio', href: '/portfolio' },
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
  {
    id: 'twitter',
    name: 'Twitter',
    href: 'https://x.com/akbarithm',
  },
] as const;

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
