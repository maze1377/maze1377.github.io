import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Mehdi Akbari Zarkesh - Get in Touch',
  description: 'Get in touch for technical consulting, architecture review, team building, or startup advisory. Free consultation available.',
  openGraph: {
    title: 'Contact - Mehdi Akbari Zarkesh',
    description: 'Get in touch for technical consulting, architecture review, team building, or startup advisory.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
