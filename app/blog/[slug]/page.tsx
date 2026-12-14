import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/constants';
import { BLOG_POSTS, estimatedReadTime } from '@/lib/data/blog';
import { getBlogPostingSchema } from '@/lib/schema';
import { pageMetadata, serializeStructuredData } from '@/lib/metadata';
import { caseStudyForArticle } from '@/lib/data/case-studies';
import { talkForArticle } from '@/lib/data/talks';
import { ArticleBody } from '../article-body';
import { PostDate } from '../post-date';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map(({ id }) => ({ slug: id }));
}

async function getPost(params: ArticlePageProps['params']) {
  const { slug } = await params;
  const post = BLOG_POSTS.find(({ id }) => id === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const post = await getPost(params);
  return pageMetadata(`/blog/${post.id}`, post.title, post.excerpt, 'article', {
    publishedTime: post.publishedAt ?? post.originalPostDate,
    tags: post.tags,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const post = await getPost(params);
  const caseStudy = caseStudyForArticle(post.id);
  const talk = talkForArticle(post.id);

  return (
    <div className="section container-custom">
      <article className="mx-auto max-w-3xl">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(getBlogPostingSchema(post)) }} />
        <Link prefetch={false} href="/blog" className="font-medium text-primary-700 hover:underline">
          All articles
        </Link>
        <header className="mb-8 mt-6 border-b border-neutral-200 pb-6">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600">
            <span>{SITE_CONFIG.name}</span>
            <span>{estimatedReadTime(post.content)}</span>
            {post.publishedAt && <PostDate date={post.publishedAt} />}
            {post.originalPostDate && <PostDate date={post.originalPostDate} original />}
          </div>
        </header>
        <ArticleBody content={post.content} />
        {post.externalLink && (
          <p className="mt-8 border-t border-neutral-200 pt-6">
            <a href={post.externalLink} className="font-medium text-primary-700 underline underline-offset-4">
              Original post on LinkedIn
            </a>
          </p>
        )}
        {(caseStudy || talk) && (
          <nav aria-label="Related pages" className="mt-6 space-y-2 text-sm">
            {caseStudy && (
              <p>
                <span className="font-semibold text-neutral-900">Case study:</span>{' '}
                <Link prefetch={false} href={`/portfolio/#${caseStudy.id}`} className="font-medium text-primary-700 underline underline-offset-4">
                  {caseStudy.title}
                </Link>
              </p>
            )}
            {talk && (
              <p>
                <span className="font-semibold text-neutral-900">More talks and teaching:</span>{' '}
                <Link prefetch={false} href="/research/#talks" className="font-medium text-primary-700 underline underline-offset-4">
                  Research page
                </Link>
              </p>
            )}
          </nav>
        )}
      </article>
    </div>
  );
}
