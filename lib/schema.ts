import type { BlogPost } from './data/blog';
import { canonicalUrl } from './metadata';
import type { Person, ProfilePage, WithContext, WebSite, BlogPosting } from 'schema-dts';
import { CONTACT_LINKS, PROFILE_IMAGE_PATH, RESUME_PDF_PATH, SITE_CONFIG, SOCIAL_LINKS } from './constants';

const personId = canonicalUrl('/') + '#person';
const websiteId = canonicalUrl('/') + '#website';
const authorUrl = canonicalUrl('/about');

export function getPersonSchema(): WithContext<Person> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: SITE_CONFIG.name,
    givenName: 'Mahdi',
    familyName: 'Akbari Zarkesh',
    alternateName: SITE_CONFIG.shortName,
    url: authorUrl,
    image: new URL(PROFILE_IMAGE_PATH, SITE_CONFIG.url).href,
    jobTitle: [...SITE_CONFIG.roleTitles],
    hasOccupation: { '@type': 'Occupation', name: 'Engineering manager and technical lead' },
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
    description: SITE_CONFIG.summary,
    disambiguatingDescription: SITE_CONFIG.description,
    homeLocation: { '@type': 'Place', name: 'Tehran, Iran' },
    subjectOf: {
      '@type': 'DigitalDocument',
      name: 'Mahdi Akbari Zarkesh resume',
      encodingFormat: 'application/pdf',
      url: new URL(RESUME_PDF_PATH, SITE_CONFIG.url).href,
    },
    knowsAbout: [
      'Engineering Management',
      'Technical Leadership',
      'Code Review',
      'Go',
      'Python',
      'Distributed Systems',
      'Domain-Driven Design',
      'A/B Testing',
      'Payment and Wallet Platforms',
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
    sameAs: [...SOCIAL_LINKS.map(({ href }) => href), CONTACT_LINKS.telegram.channel.url],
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
    '@id': websiteId,
    url: canonicalUrl('/'),
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.shortName,
    description: SITE_CONFIG.description,
    inLanguage: 'en-US',
    author: { '@id': personId },
  };
}

export function getProfilePageSchema(name: string, description: string): WithContext<ProfilePage> {
  const url = authorUrl;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': url + '#profile',
    url,
    name,
    description,
    mainEntity: { '@id': personId, '@type': 'Person', name: SITE_CONFIG.name },
    isPartOf: { '@id': websiteId },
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
    author: { '@id': personId, '@type': 'Person', name: SITE_CONFIG.name, url: authorUrl },
    isPartOf: { '@id': websiteId },
    inLanguage: 'en',
    ...(post.externalLink && { isBasedOn: post.externalLink }),
  };
}
