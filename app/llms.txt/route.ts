import { RESUME_PDF_PATH, SITE_CONFIG } from '@/lib/constants';
import { BLOG_POSTS } from '@/lib/data/blog';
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

export function GET() {
  const articles = BLOG_POSTS.filter(({ id }) => featuredArticleIds.has(id));
  const content = [
    `# ${SITE_CONFIG.name}`,
    '',
    '> Engineering manager and hands-on tech lead with 7+ years in software engineering, building AI agents and distributed backend systems in Python and Go.',
    '',
    '## Profile and work',
    '',
    `- [About and experience](${canonicalUrl('/about')}): Roles, dates, team leadership and education.`,
    `- [Resume (PDF)](${new URL(RESUME_PDF_PATH, SITE_CONFIG.url).href}): Engineering Manager and Hands-on Tech Lead resume with career history, outcomes, and education.`,
    `- [Engineering case studies](${canonicalUrl('/portfolio')}): Architecture decisions and measured results from Alien Intellect and Cafe Bazaar.`,
    `- [Research, talks and teaching](${canonicalUrl('/research')}): Academic publications with DOI links, talks, teaching, education and certifications.`,
    `- [Contact](${canonicalUrl('/contact')}): Ways to get in touch about engineering roles.`,
    '',
    '## Engineering articles',
    '',
    ...articles.map((post) => `- [${post.title}](${canonicalUrl(`/blog/${post.id}`)}): ${post.excerpt}`),
    `- [All engineering articles](${canonicalUrl('/blog')})`,
    '',
  ].join('\n');

  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
