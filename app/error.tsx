'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console in development
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-bold text-primary-600">
              Oops!
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
              Something went wrong
            </h2>
            <p className="text-lg text-neutral-600">
              We apologize for the inconvenience. An unexpected error has occurred.
            </p>
          </div>

          {process.env.NODE_ENV === 'development' && error.message && (
            <div className="glass rounded-xl p-6 text-left">
              <h3 className="font-semibold text-neutral-900 mb-2">
                Error Details:
              </h3>
              <code className="text-sm text-red-600 break-all">
                {error.message}
              </code>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={reset}
              className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors shadow-lg"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-neutral-900 font-semibold rounded-xl border-2 border-neutral-300 hover:border-primary-500 transition-colors"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
