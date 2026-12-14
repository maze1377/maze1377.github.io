import type { Metadata } from 'next';
import { SITE_CONFIG } from './constants';

export function serializeStructuredData(value: object) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function canonicalUrl(path: string) {
  return new URL(path.endsWith('/') ? path : path + '/', SITE_CONFIG.url).href;
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  type: 'website' | 'profile' | 'article' = 'website',
  article?: { publishedTime: string; tags: readonly string[] },
): Metadata {
  const url = canonicalUrl(path);
  const alt = `${SITE_CONFIG.name} · ${SITE_CONFIG.title}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      ...(article && { publishedTime: article.publishedTime, authors: [canonicalUrl('/about')], tags: [...article.tags] }),
      title,
      description,
      url,
      siteName: SITE_CONFIG.name,
      locale: 'en_US',
      images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, type: 'image/jpeg', alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: '/images/twitter-card.jpg', width: 1200, height: 600, alt }],
    },
  };
}
