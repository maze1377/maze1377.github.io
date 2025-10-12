import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* Enable static export for GitHub Pages */
  output: 'export',

  /* Disable trailing slashes for canonical URLs */
  trailingSlash: false,

  /* Image optimization configuration - unoptimized for static export */
  images: {
    unoptimized: true, // Required for static export
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  /* Note: redirects() and headers() are not supported in static export mode */
  /* These will need to be handled by your hosting provider or CDN */
  /* For GitHub Pages, you may need to implement client-side redirects */
  /* or use a _headers file if using a CDN like Cloudflare */
};

export default nextConfig;
