import type { BlogPost } from './data/blog';
import { canonicalUrl } from './metadata';
import type { Person, WithContext, WebSite, BlogPosting } from 'schema-dts';
import { SITE_CONFIG } from './constants';

export function getPersonSchema(): WithContext<Person> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_CONFIG.url}/#person`,
    name: SITE_CONFIG.name,
    givenName: 'Mahdi',
    familyName: 'Akbari Zarkesh',
    alternateName: 'Mahdi Akbari',
    url: SITE_CONFIG.url,
    image: `${SITE_CONFIG.url}/images/profile.jpg`,
    jobTitle: [...SITE_CONFIG.roleTitles],
    hasOccupation: { '@type': 'Occupation', name: 'Software engineer' },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Sharif University of Technology',
        sameAs: 'https://en.wikipedia.org/wiki/Sharif_University_of_Technology',
        description: 'Master\'s Degree in Computer Engineering',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Ferdowsi University of Mashhad',
        sameAs: 'https://en.wikipedia.org/wiki/Ferdowsi_University_of_Mashhad',
        description: 'Bachelor\'s Degree in Computer Engineering (ranked first of 200)',
      },
    ],
    description: SITE_CONFIG.description,
    knowsAbout: [
      'Technical Leadership',
      'Code Review',
      'Go',
      'Python',
      'Distributed Systems',
      'Service Consolidation',
      'A/B Testing',
      'Payment and Wallet Reliability',
      'PostgreSQL',
      'Redis',
      'Kafka',
      'Kubernetes',
      'Prometheus',
      'Grafana',
      'AI Agents',
      'Retrieval-Augmented Generation',
      'Prompt and Context Engineering',
      'Agent Evals',
      'LangGraph',
      'Claude Agent SDK',
      'CI/CD',
    ],
    knowsLanguage: [
      {
        '@type': 'Language',
        name: 'English',
        alternateName: 'en',
      },
      {
        '@type': 'Language',
        name: 'Persian',
        alternateName: 'fa',
      },
    ],
    award: 'Ranked first of 200 in Computer Engineering at Ferdowsi University of Mashhad',
    sameAs: [
      'https://www.linkedin.com/in/mahdiakbarizarkesh/',
      'https://github.com/maze1377',
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IR',
    },
    email: SITE_CONFIG.email,
  };
}

export function getWebSiteSchema(): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.url}/#website`,
    url: SITE_CONFIG.url,
    name: `${SITE_CONFIG.name} - ${SITE_CONFIG.title}`,
    description: SITE_CONFIG.description,
    inLanguage: 'en-US',
    author: {
      '@id': `${SITE_CONFIG.url}/#person`,
    },
  };
}

export function getBlogPostingSchema(post: BlogPost): WithContext<BlogPosting> {
  const url = canonicalUrl(`/blog/${post.id}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': url + '#article',
    url,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt ?? post.originalPostDate,
    author: { '@id': canonicalUrl('/') + '#person', '@type': 'Person', name: SITE_CONFIG.name, url: canonicalUrl('/about') },
    image: new URL('/images/og-image.jpg', SITE_CONFIG.url).href,
    inLanguage: 'en',
    ...(post.externalLink && { isBasedOn: post.externalLink }),
  };
}
