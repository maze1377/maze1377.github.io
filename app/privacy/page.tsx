import { pageMetadata } from '@/lib/metadata';
import { SITE_CONFIG } from '@/lib/constants';

const title = 'Privacy | Mahdi Akbari Zarkesh';
const description = 'How the contact form prepares an email and how to ask about a message you sent.';
export const metadata = pageMetadata('/privacy', title, description);
const sections = [
  {
    id: 'contact-form',
    title: 'When you fill in the form',
    content: [
      'The form uses the name, email address and message you enter to prepare a draft in your email app. You can also include your company and choose a topic. The site does not submit the form to a server.',
    ],
  },
  {
    id: 'email',
    title: 'When you send an email',
    content: [
      'You can edit or discard the draft in your email app. If you send it, your email provider delivers the message to my inbox and I can reply to your inquiry.',
    ],
  },
  {
    id: 'privacy-questions',
    title: 'Questions about a message',
    content: [
      `Email me at ${SITE_CONFIG.email} if you have a question about information you sent or want to ask me to delete a message.`,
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
              The contact form opens a draft in your email app. You decide whether to send it.
            </p>
            <div className="text-sm text-neutral-600">
              Updated December 2, 2026
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl space-y-10">
            {sections.map((section) => (
              <section key={section.id} className="glass rounded-3xl p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4">
                  {section.title}
                </h2>
                <div className="max-w-prose space-y-4 text-lg leading-8 text-neutral-800">
                  {section.content.map((paragraph, index) => (
                    <p key={index} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
