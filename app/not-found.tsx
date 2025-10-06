import Link from 'next/link';
import { NAVIGATION_ITEMS } from '@/lib/constants';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-8xl md:text-9xl font-bold text-primary-600 dark:text-primary-400">
              404
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
              Page Not Found
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-300">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
          </div>

          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors shadow-lg"
            >
              Go to Homepage
            </Link>

            <div className="pt-8">
              <p className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 mb-4">
                Quick Links:
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {NAVIGATION_ITEMS.filter((item) => item.id !== 'home').map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="px-4 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
