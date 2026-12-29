import { RESUME_PDF_PATH, SITE_CONFIG } from '@/lib/constants';
import { BLOG_POSTS } from '@/lib/data/blog';
import { caseStudiesByIds } from '@/lib/data/case-studies';
import { canonicalUrl } from '@/lib/metadata';

export const dynamic = 'force-static';

const featuredArticleIds = new Set([
  'unifying-production-ai-agent',
  'rag-that-cites-sources',
  'agent-memory-that-survives',
  'growing-a-team-and-reviewing-code',
  'cafe-bazaar-update-service-at-10000-rps',
  'bazaar-update-service-challenges',
]);

const featuredCaseStudies = caseStudiesByIds([
  'engineering-team',
  'oktai-agent-platform',
  'rps-architecture',
  'experiment-assignment',
]);

export function GET() {
  const articles = BLOG_POSTS.filter(({ id }) => featuredArticleIds.has(id));
  const content = [
    `# ${SITE_CONFIG.name}`,
    '',
    `> ${SITE_CONFIG.title}. ${SITE_CONFIG.description}`,
    '',
    SITE_CONFIG.summary,
    '',
    '## Profile and work',
    '',
    `- [About and experience](${canonicalUrl('/about')}): Roles, dates, team leadership and education.`,
    `- [Resume (PDF)](${new URL(RESUME_PDF_PATH, SITE_CONFIG.url).href}): Engineering Manager and Hands-on Tech Lead resume with career history, outcomes, and education.`,
    `- [Engineering case studies](${canonicalUrl('/portfolio')}): Architecture decisions and measured results from Alien Intellect and Cafe Bazaar.`,
    `- [Research, talks and teaching](${canonicalUrl('/research')}): Academic publications with DOI links, talks, teaching, education and certifications.`,
    `- [Contact](${canonicalUrl('/contact')}): Ways to get in touch about engineering roles.`,
    '',
    '## Selected case studies',
    '',
    ...featuredCaseStudies.map(({ id, title, company, results }) =>
      `- [${title}](${canonicalUrl('/portfolio')}#${id}): ${company}. ${results.join(' ')}`),
    '',
    '## Engineering articles',
    '',
    ...articles.map((post) => `- [${post.title}](${canonicalUrl(`/blog/${post.id}`)}): ${post.excerpt}`),
    `- [All engineering articles](${canonicalUrl('/blog')})`,
    '',
    `- [Sitemap](${new URL('/sitemap.xml', SITE_CONFIG.url).href})`,
    '',
  ].join('\n');

  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
