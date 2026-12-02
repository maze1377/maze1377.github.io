import { pageMetadata } from '@/lib/metadata';
import Link from 'next/link';
import { BLOG_POSTS, estimatedReadTime } from '@/lib/data/blog';
import { PostDate } from './post-date';

const description = 'Notes from building backend services at Cafe Bazaar and leading the OKTAI engineering team at Alien Intellect.';

export const metadata = pageMetadata('/blog', 'Engineering blog | Mahdi Akbari Zarkesh', description);

export default function BlogPage() {
  return (
    <div className="flex flex-col">
      <section className="section-sm bg-gradient-to-b from-primary-50/30 to-white/50">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-neutral-900 md:text-5xl">Blog</h1>
            <p className="mt-4 text-xl text-neutral-600">{description}</p>
          </div>
        </div>
      </section>
      <section className="section" aria-label="Articles">
        <div className="container-custom grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="glass rounded-2xl p-6">
              <div className="flex flex-wrap gap-x-3 text-sm text-neutral-600">
                {post.publishedAt && <PostDate date={post.publishedAt} />}
                {post.originalPostDate && <PostDate date={post.originalPostDate} original />}
                <span>{estimatedReadTime(post.content)}</span>
              </div>
              <h2 className="mb-3 mt-2 text-xl font-semibold text-neutral-900">
                <Link prefetch={false} href={`/blog/${post.id}`} className="hover:text-primary-700 hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="text-neutral-700">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
