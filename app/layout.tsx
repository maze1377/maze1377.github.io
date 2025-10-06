import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from 'next-themes';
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
  title: 'Mehdi Akbari Zarkesh | AI Product Manager & System Architect',
  description:
    'AI-focused Technical Product Manager at Co-Planet building multi-agent systems. Expert in Golang, Kubernetes, AI product stack. 0→1 ventures & growth-stage startups. 7 years experience, 10K RPS systems.',
  keywords: [
    'AI Product Manager',
    'Multi-Agent Systems',
    'Technical Product Manager',
    'AI Product Stack',
    'System Architect',
    'Backend Engineer',
    'Distributed Systems Expert',
    'Microservices Architecture',
    'Golang Developer',
    'Kubernetes Engineer',
    'Product Leadership',
    'AI Integration',
    '0 to 1 Product',
    'Growth Stage Startups',
    'High Performance Systems',
    'Scalability Consultant',
  ],
  authors: [{ name: 'Mehdi Akbari Zarkesh' }],
  creator: 'Mehdi Akbari Zarkesh',
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    siteName: 'Mehdi Akbari Zarkesh',
    title: 'Mehdi Akbari Zarkesh | Technical Product Manager & System Architect',
    description:
      'Technical Product Manager & Backend Engineer. Expert in Golang, Kubernetes, microservices. 7 years experience, 10K RPS systems. Worked on products with 51M+ users at Cafe Bazaar.',
    images: [
      {
        url: `${SITE_CONFIG.url}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Mehdi Akbari Zarkesh - Technical Product Manager & System Architect',
        type: 'image/jpeg',
      },
    ],
    firstName: 'Mehdi',
    lastName: 'Akbari Zarkesh',
    username: 'maz1377',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@akbarithm',
    creator: '@akbarithm',
    title: 'Mehdi Akbari Zarkesh | Technical Product Manager & System Architect',
    description:
      'Expert Technical Product Manager & Backend Engineer. Specializing in Golang, Kubernetes, distributed systems. 7 years experience building 10K RPS systems. Worked on products with 51M+ users.',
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
    <html lang="en" suppressHydrationWarning>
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
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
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
        </ThemeProvider>
      </body>
    </html>
  );
}
