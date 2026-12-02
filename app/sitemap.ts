import type { MetadataRoute } from 'next';
import { NAVIGATION_ITEMS } from '@/lib/constants';
import { BLOG_POSTS } from '@/lib/data/blog';
import { canonicalUrl } from '@/lib/metadata';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...NAVIGATION_ITEMS.map(({ href }) => href), '/privacy',
    ...BLOG_POSTS.map(({ id }) => `/blog/${id}`)];
  return paths.map((path) => ({ url: canonicalUrl(path) }));
}
