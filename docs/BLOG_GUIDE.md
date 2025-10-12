# Blog & Articles Guide

This guide explains how to manage the blog section of your portfolio website.

## Overview

The blog section (`/blog`) displays technical articles and insights. It supports both internal blog posts and links to external content (LinkedIn, Medium, etc.).

## File Structure

```
├── app/blog/
│   └── page.tsx              # Blog listing page
├── lib/data/
│   └── blog.ts               # Blog post data and types
```

## Adding Blog Posts

### 1. Edit the Blog Data File

Open `lib/data/blog.ts` and add your post to the `BLOG_POSTS` array:

```typescript
export const BLOG_POSTS: readonly BlogPost[] = [
  {
    id: 'scalability-challenges-llm-systems',
    title: 'چالش‌های مقیاس‌پذیری سیستم‌های مبتنی بر LLM',
    excerpt: 'تجربیات واقعی از توسعه سیستم‌های چند-عاملی مبتنی بر هوش مصنوعی...',
    content: `# Full Article Content in Markdown\n\n...`,
    publishedAt: '2024-12-30',
    readTime: '3 min read',
    tags: ['AI', 'LLM', 'Scalability'],
    externalLink: 'https://linkedin.com/...',  // Optional
    platform: 'LinkedIn',  // Optional
  },
  // Add your new post here
];
```

### 2. Blog Post Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique identifier (slug format) |
| `title` | string | Yes | Post title |
| `excerpt` | string | Yes | Short description (shown in card) |
| `content` | string | Yes | Full article content (Markdown supported) |
| `publishedAt` | string | Yes | Publication date (YYYY-MM-DD format) |
| `readTime` | string | Yes | Estimated read time (e.g., "5 min read") |
| `tags` | string[] | Yes | Array of tags (max 3 shown in grid) |
| `externalLink` | string | No | Link to external article (LinkedIn, Medium, etc.) |
| `platform` | string | No | Platform badge ('LinkedIn' \| 'Medium' \| 'Blog') |

### 3. External vs Internal Posts

**External Post** (links to LinkedIn/Medium):
```typescript
{
  id: 'my-linkedin-post',
  title: 'Building Scalable AI Systems',
  excerpt: 'Lessons learned from production...',
  content: `Brief summary with link to full article`,
  publishedAt: '2024-12-30',
  readTime: '4 min read',
  tags: ['AI', 'Systems'],
  externalLink: 'https://linkedin.com/posts/...',
  platform: 'LinkedIn',
}
```

**Internal Post** (full content on your site):
```typescript
{
  id: 'internal-article-slug',
  title: 'Deep Dive into Multi-Agent Systems',
  excerpt: 'Technical breakdown of...',
  content: `
# Full Article Here

## Section 1
Content...

## Section 2
More content...
  `,
  publishedAt: '2024-12-30',
  readTime: '10 min read',
  tags: ['AI', 'Architecture', 'Systems'],
  // No externalLink - will create /blog/internal-article-slug page
}
```

## Writing Blog Content

### Markdown Support

The `content` field supports Markdown formatting:

```typescript
content: `
# Heading 1

## Heading 2

### Heading 3

**Bold text** and *italic text*

- Bullet point 1
- Bullet point 2

1. Numbered list
2. Another item

\`\`\`javascript
// Code blocks
const example = "code";
\`\`\`

[Link text](https://example.com)

> Blockquote text
`,
```

### Bilingual Content

The blog supports both English and Persian content:

**Persian Post**:
```typescript
{
  title: 'چالش‌های مقیاس‌پذیری',
  excerpt: 'تجربیات واقعی از...',
  content: `# مقدمه\n\nمحتوای فارسی...`,
  tags: ['AI', 'مقیاس‌پذیری', 'سیستم‌های توزیع‌شده'],
}
```

**English Post**:
```typescript
{
  title: 'Scalability Challenges in LLM Systems',
  excerpt: 'Real-world experiences from...',
  content: `# Introduction\n\nEnglish content...`,
  tags: ['AI', 'Scalability', 'Distributed Systems'],
}
```

## SEO Optimization

The blog page is automatically SEO-optimized with:

- ✅ Proper meta tags (title, description)
- ✅ Canonical URL (`/blog`)
- ✅ OpenGraph tags for social sharing
- ✅ Sitemap inclusion (priority: 0.8, weekly updates)
- ✅ Structured data (can be enhanced with Article schema)

### Adding Article Schema (Optional)

To add structured data for individual posts, create `lib/schema-blog.ts`:

```typescript
export function getBlogPostSchema(post: BlogPost, baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Person',
      name: 'Mehdi Akbari Zarkesh',
      url: baseUrl,
    },
    keywords: post.tags.join(', '),
  };
}
```

## Blog Page Features

### Current Features

1. **Grid Layout**: Responsive 1→2→3 column grid
2. **Platform Badges**: Shows LinkedIn/Medium/Blog badge
3. **Read Time**: Displays estimated reading time
4. **Tags**: Shows up to 3 tags per post
5. **External Links**: Opens in new tab with proper rel attributes
6. **Hover Effects**: Smooth transitions on card hover
7. **Newsletter CTA**: Follow on LinkedIn section

### Planned Features

- [ ] Individual post pages (`/blog/[slug]`)
- [ ] Category filtering
- [ ] Search functionality
- [ ] RSS feed
- [ ] Related posts
- [ ] Comments (Disqus/Giscus integration)

## Best Practices

### Post ID (Slug)

Use kebab-case for IDs:
```
✅ scalability-challenges-llm-systems
✅ building-multi-agent-systems
✅ golang-performance-tips

❌ ScalabilityChallenges
❌ Building Multi Agent Systems
❌ golang_performance_tips
```

### Excerpts

Keep excerpts concise (50-150 characters):
```
✅ "Real-world experiences from building multi-agent AI systems in production."
❌ "In this article, I'm going to talk about the various challenges that I encountered while building multi-agent AI systems in a production environment, including scalability issues, cost optimization, and more..."
```

### Tags

Choose 3-5 relevant tags:
```
✅ ['AI', 'Scalability', 'Production', 'Multi-Agent Systems']
✅ ['Product Management', 'Leadership', 'Team Building']

❌ ['AI', 'ML', 'LLM', 'GPT', 'Claude', 'OpenAI', 'Anthropic', 'Systems', 'Architecture']
```

### Read Time

Estimate based on ~200 words per minute:
- 500 words = "3 min read"
- 1000 words = "5 min read"
- 2000 words = "10 min read"

## Adding Blog to Navigation

The blog is already added to the main navigation in `lib/constants.ts`:

```typescript
export const NAVIGATION_ITEMS = [
  { id: 'home', name: 'Home', href: '/' },
  { id: 'about', name: 'About', href: '/about' },
  { id: 'portfolio', name: 'Portfolio', href: '/portfolio' },
  { id: 'blog', name: 'Blog', href: '/blog' },  // ← Blog link
  // ...
] as const;
```

## Future Enhancements

### Individual Post Pages

To create individual post pages, add `app/blog/[slug]/page.tsx`:

```typescript
import { BLOG_POSTS } from '@/lib/data/blog';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.id }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.id === params.slug);
  if (!post) notFound();

  return (
    <article className="container-custom section">
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: marked(post.content) }} />
    </article>
  );
}
```

### RSS Feed

Create `app/blog/feed.xml/route.ts`:

```typescript
import { BLOG_POSTS } from '@/lib/data/blog';
import { SITE_CONFIG } from '@/lib/constants';

export async function GET() {
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0">
      <channel>
        <title>${SITE_CONFIG.name} - Blog</title>
        <link>${SITE_CONFIG.url}/blog</link>
        ${BLOG_POSTS.map(post => `
          <item>
            <title>${post.title}</title>
            <link>${SITE_CONFIG.url}/blog/${post.id}</link>
            <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
            <description>${post.excerpt}</description>
          </item>
        `).join('')}
      </channel>
    </rss>`;

  return new Response(rss, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
```

## Troubleshooting

### Blog Posts Not Showing

Check:
1. ✅ Posts are added to `BLOG_POSTS` array in `lib/data/blog.ts`
2. ✅ All required fields are present
3. ✅ `publishedAt` is in correct format (YYYY-MM-DD)
4. ✅ No TypeScript errors (`npm run build`)

### External Links Not Opening

Ensure:
1. ✅ `externalLink` includes full URL with `https://`
2. ✅ `platform` field is set ('LinkedIn' | 'Medium' | 'Blog')
3. ✅ Link includes `target="_blank"` and `rel="noopener noreferrer"`

### Styling Issues

The blog uses:
- Glassmorphism cards (`.glass` class)
- Light blue gradient theme
- Responsive grid (Tailwind CSS)

To customize, edit:
- `app/blog/page.tsx` - Layout and structure
- `app/globals.css` - Global styles
- `tailwind.config.ts` - Color palette

---

For more information, see:
- [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) - General content management
- [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) - Project overview
- [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) - Development practices
