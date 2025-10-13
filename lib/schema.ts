import type { Person, WithContext, ProfilePage, WebSite, BreadcrumbList, Organization } from 'schema-dts';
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
    image: `${SITE_CONFIG.url}/images/profile.png`,
    jobTitle: 'AI Technical Product Manager | Solutions Architect',
    worksFor: {
      '@type': 'Organization',
      name: 'alienintellect.ai',
    },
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
        description: 'Bachelor\'s Degree in Computer Engineering (Ranked #1)',
      },
    ],
    description:
      'AI Technical Product Manager who codes production Python with a proven track record of scaling products to over 51 million users. Currently building advanced multi-agent systems at alienintellect.ai. Hands-on technical leader with expertise in architecting high-throughput (10K+ RPS) systems with Python and cloud services, consistently delivering robust products for both growth-stage startups and 0→1 ventures. Ranked #1 at Ferdowsi University, top distinction at Sharif University, National Elite Foundation member.',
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
      'Solutions Architecture',
      'Software Engineering',
      'Python Programming',
      'Golang Programming',
      'Kubernetes',
      'Microservices Architecture',
      'Distributed Systems',
      'Cloud Computing',
      'Docker',
      'CI/CD',
      'System Design',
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
    award: [
      'Ranked #1 at Ferdowsi University of Mashhad - Computer Engineering',
      'Top Distinction at Sharif University of Technology',
      'National Elite Foundation Member (2018-2020)',
      '3 Published Research Papers in Springer and IEEE Journals',
    ],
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
    description:
      'Personal website of Mahdi Akbari Zarkesh, AI Technical Product Manager who codes and Solutions Architect with proven track record scaling products to 51M+ users, building multi-agent systems, and architecting high-throughput distributed systems with Python and cloud services',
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

export function getBreadcrumbListSchema(items: Array<{ name: string; url: string }>): WithContext<BreadcrumbList> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getOrganizationSchema(): WithContext<Organization> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'alienintellect.ai',
    url: 'https://alienintellect.ai',
    employee: {
      '@id': `${SITE_CONFIG.url}/#person`,
    },
    description: 'AI-powered creative platform building multi-agent systems for content generation',
  };
}
