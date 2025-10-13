import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { getPersonSchema, getWebSiteSchema, getProfilePageSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Mahdi Akbari Zarkesh | AI Technical Product Manager Who Codes',
  description:
    'Transform ideas into scalable AI products. Technical Product Manager with hands-on Python & cloud services expertise. Architected 10K+ RPS systems, scaled products to 51M+ users. Expert in multi-agent systems, 0→1 ventures, and team building. +7 years delivering results.',
  keywords: [
    'AI Technical Product Manager',
    'Technical Product Manager',
    'Multi-Agent Systems',
    'AI Product Stack',
    'System Architect',
    'Python Developer',
    'Backend Engineer',
    'Distributed Systems Expert',
    'Microservices Architecture',
    'Golang Developer',
    'Cloud Infrastructure Engineer',
    'Product Leadership',
    'AI Integration',
    '0 to 1 Product',
    'Growth Stage Startups',
    'High Performance Systems',
    'Scalability Consultant',
  ],
  authors: [{ name: 'Mahdi Akbari Zarkesh' }],
  creator: 'Mahdi Akbari Zarkesh',
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    siteName: 'Mahdi Akbari Zarkesh',
    title: 'Mahdi Akbari Zarkesh | AI Technical Product Manager Who Codes',
    description:
      'Scale your product with an AI Technical Product Manager who codes. Proven results: 10K+ RPS systems, 51M+ users, 0→1 product-market fit. Expert in multi-agent AI, Python/cloud services, and building high-performing teams. +7 years delivering hands-on solutions.',
    images: [
      {
        url: `${SITE_CONFIG.url}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Mahdi Akbari Zarkesh - Technical Product Manager & System Architect',
        type: 'image/jpeg',
      },
    ],
    firstName: 'Mahdi',
    lastName: 'Akbari Zarkesh',
    username: 'maz1377',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@akbarithm',
    creator: '@akbarithm',
    title: 'Mahdi Akbari Zarkesh | Technical Product Manager Who Codes',
    description:
      'Transform ideas into scalable AI products. Technical PM with hands-on Python & cloud services expertise. 10K+ RPS systems, 51M+ users, proven 0→1 product-market fit. +7 years delivering results.',
    images: [`${SITE_CONFIG.url}/images/twitter-card.jpg`],
  },
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = getPersonSchema();
  const websiteSchema = getWebSiteSchema();
  const profileSchema = getProfilePageSchema();

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
        />
      </head>
      <body className={`${inter.className} ${inter.variable}`}>
        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-primary-600 focus:text-white focus:rounded-xl focus:shadow-xl focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-primary-500"
        >
          Skip to main content
        </a>

        <div className="flex flex-col min-h-screen">
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
