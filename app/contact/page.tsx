import { EnvelopeIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline';
import { SITE_CONFIG, SOCIAL_LINKS, CONTACT_LINKS } from '@/lib/constants';
import { pageMetadata } from '@/lib/metadata';
import { ContactForm } from './sections/contact-form';

const title = 'Contact Mahdi Akbari Zarkesh';
const description = 'Get in touch about engineering manager and technical lead roles in AI or backend engineering, senior Go roles or short architecture reviews.';
export const metadata = pageMetadata('/contact', title, description);
const contactMethods = [
  {
    id: 'email',
    icon: EnvelopeIcon,
    title: 'Email',
    value: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}`,
  },
  {
    id: 'location',
    icon: MapPinIcon,
    title: 'Location',
    value: SITE_CONFIG.location,
    href: null,
  },
  {
    id: 'telegram',
    icon: PhoneIcon,
    title: 'Telegram',
    value: CONTACT_LINKS.telegram.personal.username,
    href: CONTACT_LINKS.telegram.personal.url,
  },
] as const;

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900">
              Contact me
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600">
              Hiring an engineering manager or technical lead for a backend or AI team? Send me the role and tell me what
              you&apos;re building. I&apos;m also open to senior Go roles and short reviews.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              const content = (
                <div className="glass rounded-2xl p-6 text-center h-full hover:shadow-lg transition-shadow">
                  <Icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">
                    {method.title}
                  </h3>
                  <p className="text-neutral-600">
                    {method.value}
                  </p>
                </div>
              );

              return method.href ? (
                <a key={method.id} href={method.href} target={method.href.startsWith('http') ? '_blank' : undefined} rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                  {content}
                </a>
              ) : (
                <div key={method.id}>{content}</div>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="max-w-3xl mx-auto">
            <div className="glass rounded-3xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-neutral-900 mb-2">
                Write to me
              </h2>
              <p className="text-neutral-600 mb-8">
                Share a link to the role or describe the work you have in mind.
              </p>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-neutral-900">
              Find me online
            </h2>
            <div className="flex justify-center gap-6">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 glass rounded-xl hover:shadow-lg transition-all font-medium text-neutral-700 hover:text-primary-600"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
