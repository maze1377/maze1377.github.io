import type { Metadata } from 'next';
import { SITE_CONFIG, CONTACT_LINKS } from '@/lib/constants';
import { BLOG_POSTS } from '@/lib/data/blog';
import { ArrowTopRightOnSquareIcon, ClockIcon, TagIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog | AI Product Management & System Architecture Insights',
  description: 'Practical insights on building AI products, scaling distributed systems, and leading engineering teams. Learn from real-world experience architecting 10K+ RPS systems and scaling to 51M+ users.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/blog`,
  },
  openGraph: {
    type: 'website',
    title: 'Blog & Insights - AI Product Management & Architecture',
    description: 'Practical guides on AI integration, system scalability, and product leadership. Real lessons from building multi-agent systems and scaling products.',
    url: `${SITE_CONFIG.url}/blog`,
  },
};

export default function BlogPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="section-sm bg-gradient-to-b from-primary-50/30 to-white/50">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">
              Blog & Articles
            </h1>
            <p className="mt-6 text-xl text-neutral-600">
              Technical insights on AI systems, product management, scalable architectures, and lessons learned from working on products with 51M+ users at Cafe Bazaar.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="glass rounded-2xl p-6 hover:shadow-xl transition-all group flex flex-col"
              >
                {/* Platform Badge */}
                {post.platform && (
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary-100 text-primary-700">
                      {post.platform}
                    </span>
                    <div className="flex items-center gap-1 text-sm text-neutral-500">
                      <ClockIcon className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                )}

                {/* Title */}
                <h2 className="text-2xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="text-neutral-600 mb-4 flex-grow">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-lg bg-neutral-100 text-neutral-600"
                    >
                      <TagIcon className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                  <time className="text-sm text-neutral-500">
                    {new Date(post.publishedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>

                  {post.externalLink ? (
                    <a
                      href={post.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      Read on {post.platform}
                      <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      href={`/blog/${post.id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      Read more →
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {BLOG_POSTS.length === 0 && (
            <div className="max-w-2xl mx-auto">
              <div className="glass rounded-2xl p-8 md:p-12 text-center">
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                  More Content Coming Soon
                </h3>
                <p className="text-lg text-neutral-600 mb-8">
                  In the meantime, check out these resources:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={CONTACT_LINKS.telegram.channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-4 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.248-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.142.121.1.155.232.171.326.016.095.038.312.022.481z"/>
                    </svg>
                    Telegram Channel
                  </a>
                  <Link
                    href="/research"
                    className="flex items-center justify-center gap-2 px-6 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Research Papers
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA (Optional) */}
      <section className="section-sm bg-gradient-to-b from-primary-50/30 to-white/50">
        <div className="container-custom">
          <div className="glass rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              Stay Updated
            </h2>
            <p className="text-lg text-neutral-600 mb-6">
              Follow me on{' '}
              <a
                href={CONTACT_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 font-semibold hover:underline"
              >
                LinkedIn
              </a>
              {' '}for more articles on AI systems, product management, and scalable architectures.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={CONTACT_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors shadow-lg"
              >
                Follow on LinkedIn
                <ArrowTopRightOnSquareIcon className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
