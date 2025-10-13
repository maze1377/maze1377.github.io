import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy | Data Protection & Security',
  description:
    'Privacy policy outlining how Mahdi Akbari Zarkesh collects, uses, and protects personal information shared through this website.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/privacy`,
  },
  openGraph: {
    type: 'website',
    title: 'Privacy Policy - Mahdi Akbari Zarkesh',
    description:
      'Learn how personal information submitted through this website is collected, stored, and protected, and the rights you have over your data.',
    url: `${SITE_CONFIG.url}/privacy`,
  },
};

const sections = [
  {
    id: 'introduction',
    title: 'Introduction',
    content: [
      'This Privacy Policy explains how personal information submitted through this website is collected, used, and protected. By using this website, you agree to the practices described here. This policy was last updated on October 6, 2024.',
    ],
  },
  {
    id: 'information-collected',
    title: 'Information Collected',
    content: [
      'When you submit the contact form, the following information may be collected:',
    ],
    list: [
      'Name (required)',
      'Email address (required)',
      'Company or organization (optional)',
      'Project details, goals, and timeline (optional)',
      'Message content (required)',
    ],
  },
  {
    id: 'how-information-used',
    title: 'How Information Is Used',
    content: [
      'Information provided through the contact form is used to respond to inquiries, schedule follow-up conversations, and prepare proposals. Personal information is never sold or shared with third parties for marketing purposes.',
    ],
  },
  {
    id: 'data-storage',
    title: 'Data Storage & Security',
    content: [
      'Submitted form data is stored in secure email inboxes and project management tools used to manage active engagements. Reasonable technical and organizational measures are implemented to prevent unauthorized access.',
      'Only the project owner and trusted collaborators under confidentiality agreements can access this information. Data is retained only as long as necessary to provide services or comply with legal obligations.',
    ],
  },
  {
    id: 'third-party-services',
    title: 'Third-Party Services',
    content: [
      'This website may use analytics tools (such as Google Analytics) to understand aggregate visitor behavior. Analytics data is anonymized and does not include personal information submitted through forms.',
      'If third-party form services or communication tools are used, they adhere to industry security standards. Links to third-party sites from this website are provided for convenience, and each service maintains its own privacy policy.',
    ],
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    content: [
      'You have the right to access, update, or delete your personal information at any time. To make a request, contact Mahdi Akbari Zarkesh via the email address listed below. Requests will be processed within a reasonable timeframe.',
    ],
  },
  {
    id: 'children',
    title: 'Children’s Privacy',
    content: [
      'This website is not intended for children under the age of 13, and no information is knowingly collected from minors. If a parent or guardian believes that a child has provided personal information, please get in touch so it can be removed promptly.',
    ],
  },
  {
    id: 'policy-updates',
    title: 'Policy Updates',
    content: [
      'This Privacy Policy may be updated periodically to reflect new regulations, services, or security practices. The “Last Updated” date at the top of this page will change when revisions occur. Continued use of the site after changes constitutes acceptance of the updated policy.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    content: [
      'For privacy inquiries, data requests, or questions about this policy, contact:',
      'Email: m_akbarizarkesh@yahoo.com',
      'Location: Iran • Open to Remote Work',
    ],
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen">
      <section className="section bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900">Privacy Policy</h1>
            <p className="text-lg md:text-xl text-neutral-600">
              Transparency about how personal information submitted through this website is collected, used, and protected.
            </p>
            <div className="text-sm text-neutral-500">
              Last Updated: October 6, 2024
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-10">
            {sections.map((section) => (
              <section key={section.id} className="glass rounded-3xl p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4">
                  {section.title}
                </h2>
                <div className="space-y-4 text-neutral-600">
                  {section.content.map((paragraph, index) => (
                    <p key={index} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}

                  {'list' in section && section.list && (
                    <ul className="list-disc list-inside space-y-2 text-neutral-600">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
