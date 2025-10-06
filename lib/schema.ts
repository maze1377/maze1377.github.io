import type { Person, WithContext, ProfilePage, WebSite } from 'schema-dts';
import { SITE_CONFIG } from './constants';

export function getPersonSchema(): WithContext<Person> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_CONFIG.url}/#person`,
    name: SITE_CONFIG.name,
    givenName: 'Mehdi',
    familyName: 'Akbari Zarkesh',
    alternateName: 'Mahdi Akbari',
    url: SITE_CONFIG.url,
    image: `${SITE_CONFIG.url}/images/profile.jpg`,
    jobTitle: 'AI Product Manager & System Architect',
    worksFor: {
      '@type': 'Organization',
      name: 'Ctex Co. (Co-Planet)',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Sharif University of Technology',
      sameAs: 'https://en.wikipedia.org/wiki/Sharif_University_of_Technology',
    },
    description:
      'AI-focused Technical Product Manager building multi-agent systems at Co-Planet. Expert in modern AI product stack, Golang, Kubernetes, and distributed systems. Led 0→1 MVP development with AI model integration. 7 years experience, 10K RPS architectures, worked on products with 51M+ users at Cafe Bazaar. Perfect GPA (20/20), ranked 1st out of 200 at Sharif University.',
    knowsAbout: [
      'AI Product Management',
      'Multi-Agent Systems',
      'Prompt Engineering',
      'RAG (Retrieval Augmented Generation)',
      'Vector Databases',
      'LLM Evaluation',
      'AI Observability',
      '0→1 Product Development',
      'Cross-Functional Team Leadership',
      'Scrum & Agile Methodologies',
      'KPI & OKR Development',
      'Technical Product Management',
      'System Architecture',
      'Software Engineering',
      'Golang Programming',
      'Kubernetes',
      'Microservices Architecture',
      'Distributed Systems',
      'Cloud Computing',
    ],
    sameAs: [
      'https://www.linkedin.com/in/mahdiakbarizarkesh/',
      'https://github.com/maze1377',
      'https://x.com/akbarithm',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tehran',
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
    description:
      'Personal website of Mehdi Akbari Zarkesh, AI Product Manager and System Architect specializing in multi-agent systems, AI product stack, and scalable distributed systems',
    inLanguage: 'en-US',
    author: {
      '@id': `${SITE_CONFIG.url}/#person`,
    },
  };
}

export function getProfilePageSchema(): WithContext<ProfilePage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_CONFIG.url}/#profilepage`,
    mainEntity: {
      '@id': `${SITE_CONFIG.url}/#person`,
    },
    dateCreated: '2025-10-06',
    dateModified: new Date().toISOString().split('T')[0],
    inLanguage: 'en-US',
  };
}
