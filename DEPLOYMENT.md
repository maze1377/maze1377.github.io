# Deployment Guide - GitHub Pages

This document provides comprehensive instructions for deploying your Next.js 15 portfolio website to GitHub Pages with your custom domain.

## Table of Contents
- [Overview](#overview)
- [Important Limitations](#important-limitations)
- [Prerequisites](#prerequisites)
- [GitHub Repository Setup](#github-repository-setup)
- [DNS Configuration](#dns-configuration)
- [Local Testing](#local-testing)
- [Deployment Process](#deployment-process)
- [Troubleshooting](#troubleshooting)
- [Features Affected by Static Export](#features-affected-by-static-export)

## Overview

Your website is configured for static export deployment to GitHub Pages at:
- **Repository**: https://github.com/maze1377/maze1377.github.io
- **Custom Domain**: https://mahdiakbarizarkesh.ir/
- **Deployment Method**: GitHub Actions (automated on push to main branch)

## Important Limitations

### Static Export Restrictions

Because GitHub Pages only supports static hosting, the following Next.js features are **NOT** available:

1. **Server Actions** - Your contact form uses Server Actions which will NOT work in static export
2. **API Routes** - No `/app/api/*` routes will function
3. **Dynamic Server-Side Rendering (SSR)** - No `getServerSideProps`
4. **Incremental Static Regeneration (ISR)** - No on-demand revalidation
5. **Custom Headers** - The security headers in `next.config.ts` are removed for static export
6. **Redirects** - Server-side redirects don't work (need client-side or CDN redirects)
7. **Middleware** - Edge middleware is not supported
8. **Image Optimization** - Next.js Image optimization API is disabled (`unoptimized: true`)

### Contact Form Warning

**CRITICAL**: Your contact form at `/app/contact/actions.ts` uses Server Actions (`'use server'`), which will NOT work with static export. You have several options:

#### Option 1: Client-Side Form Service (Recommended)
Replace the Server Action with a client-side form service:
- **Formspree** (https://formspree.io/) - Simple email forwarding
- **Netlify Forms** (requires moving to Netlify)
- **Web3Forms** (https://web3forms.com/) - Free email API
- **EmailJS** (https://www.emailjs.com/) - Client-side email service

#### Option 2: External API
Create a separate backend API (on Vercel, Railway, etc.) and call it from your form

#### Option 3: Deploy to Vercel
Deploy to Vercel instead of GitHub Pages to keep Server Actions working

## Prerequisites

Before deploying, ensure you have:

1. Git installed and repository initialized
2. GitHub account with access to `maze1377/maze1377.github.io`
3. Domain `mahdiakbarizarkesh.ir` with access to DNS settings
4. Node.js 20+ and npm installed

## GitHub Repository Setup

### Step 1: Enable GitHub Pages

1. Go to your repository: https://github.com/maze1377/maze1377.github.io
2. Navigate to **Settings** > **Pages**
3. Under **Source**, select:
   - Source: **GitHub Actions** (not "Deploy from a branch")
4. Click **Save**

### Step 2: Configure Repository Settings

1. In **Settings** > **Actions** > **General**:
   - Enable "Allow all actions and reusable workflows"
   - Under **Workflow permissions**, select:
     - "Read and write permissions"
     - Check "Allow GitHub Actions to create and approve pull requests"
2. Click **Save**

### Step 3: Add Environment Variables (if needed)

If your build requires environment variables:

1. Go to **Settings** > **Secrets and variables** > **Actions**
2. Add any required secrets (Note: `NEXT_PUBLIC_*` vars are included in the workflow)

## DNS Configuration

Configure your domain DNS to point to GitHub Pages:

### Option 1: Using A Records (Recommended)

Add these A records for `mahdiakbarizarkesh.ir`:

```
Type: A    Name: @    Value: 185.199.108.153
Type: A    Name: @    Value: 185.199.109.153
Type: A    Name: @    Value: 185.199.110.153
Type: A    Name: @    Value: 185.199.111.153
```

### Option 2: Using CNAME Record

For `www` subdomain:

```
Type: CNAME    Name: www    Value: maze1377.github.io
```

### Verify DNS Configuration

After DNS changes (may take 24-48 hours):

```bash
# Check A records
dig mahdiakbarizarkesh.ir +noall +answer

# Check CNAME
dig www.mahdiakbarizarkesh.ir +noall +answer
```

### Enable HTTPS in GitHub Pages

1. Go to **Settings** > **Pages**
2. Under **Custom domain**, enter: `mahdiakbarizarkesh.ir`
3. Click **Save**
4. Wait for DNS check to complete (may take a few minutes)
5. Check **Enforce HTTPS** once available

## Local Testing

Before deploying, test the static export locally:

### Step 1: Build the Static Site

```bash
cd /Users/mahdi/bazaar/personal/landing-page
npm run build
```

This will create the static export in the `out/` directory.

### Step 2: Serve Locally

#### Option A: Using Docker

```bash
# Build the Docker image
docker build -t nextjs-portfolio .

# Run the container
docker run -p 3000:3000 nextjs-portfolio

# Visit http://localhost:3000
```

#### Option B: Using a Static Server

```bash
# Install serve globally
npm install -g serve

# Serve the out directory
serve -s out -l 3000

# Visit http://localhost:3000
```

### Step 3: Test All Pages

Verify these pages work correctly:
- [x] Home: http://localhost:3000/
- [x] About: http://localhost:3000/about
- [x] Portfolio: http://localhost:3000/portfolio
- [x] Research: http://localhost:3000/research
- [x] Services: http://localhost:3000/services
- [x] Contact: http://localhost:3000/contact
- [x] Blog: http://localhost:3000/blog
- [x] Privacy: http://localhost:3000/privacy

**Note**: Contact form will NOT work locally or on GitHub Pages due to Server Actions.

## Deployment Process

### Automatic Deployment (Recommended)

Every push to the `main` branch automatically triggers deployment:

```bash
# Commit your changes
git add .
git commit -m "Deploy to GitHub Pages"

# Push to main branch
git push origin main
```

### Monitor Deployment

1. Go to **Actions** tab in your GitHub repository
2. Watch the "Deploy to GitHub Pages" workflow
3. Deployment typically takes 2-5 minutes
4. Once complete, visit https://mahdiakbarizarkesh.ir/

### Manual Deployment

Trigger deployment manually from GitHub Actions:

1. Go to **Actions** tab
2. Select "Deploy to GitHub Pages" workflow
3. Click **Run workflow** > **Run workflow**

## Troubleshooting

### Build Fails

```bash
# Check build locally first
npm run build

# Common issues:
# 1. TypeScript errors - fix all type errors
# 2. Missing dependencies - run npm install
# 3. Environment variables - check .env.local
```

### 404 Errors on GitHub Pages

- Ensure `trailingSlash: false` in `next.config.ts`
- Verify all links use proper paths (no trailing slashes)
- Check that `.nojekyll` file exists in `out/` directory

### Custom Domain Not Working

1. Verify DNS propagation: https://dnschecker.org/
2. Check CNAME file exists: `out/CNAME` with `mahdiakbarizarkesh.ir`
3. Re-add custom domain in GitHub Pages settings
4. Wait for DNS verification (can take 24-48 hours)

### Images Not Loading

- Ensure `images.unoptimized: true` in `next.config.ts`
- Use relative paths for images in `/public` directory
- Check image file names (case-sensitive on GitHub Pages)

### Contact Form Not Submitting

**Expected**: Contact form will not work because it uses Server Actions. See [Contact Form Warning](#contact-form-warning) for solutions.

### Build Size Too Large

GitHub Pages has a 1GB limit per site. Optimize if needed:

```bash
# Check build size
du -sh out/

# Optimize images
# Minify assets
# Remove unused dependencies
```

## Features Affected by Static Export

### What Works

- All static pages and routes
- Client-side navigation
- Client-side React hooks (useState, useEffect, etc.)
- Static image assets
- CSS and styling
- Client-side data fetching (fetch, axios in useEffect)
- Dynamic imports and code splitting
- Environment variables (NEXT_PUBLIC_*)

### What Doesn't Work

- Server Actions (`'use server'`)
- API Routes (`/app/api/*`)
- Server Components with dynamic data
- Image optimization API
- Custom headers (security headers)
- Server-side redirects
- Middleware
- Incremental Static Regeneration

### Workarounds

1. **Forms**: Use client-side form services (Formspree, Web3Forms)
2. **API Calls**: Call external APIs from client-side
3. **Headers**: Use Cloudflare Pages or CDN for header management
4. **Authentication**: Use client-side auth (Auth0, Clerk, Supabase)
5. **Dynamic Content**: Fetch data client-side or at build time

## Next Steps

1. **Fix Contact Form**: Implement one of the solutions in [Contact Form Warning](#contact-form-warning)
2. **Add Analytics**: Integrate Google Analytics or Plausible
3. **Monitor Performance**: Use Lighthouse and PageSpeed Insights
4. **Set Up CDN**: Consider Cloudflare for caching and security headers
5. **Implement SEO**: Verify robots.txt, sitemap.xml, and meta tags

## Additional Resources

- [Next.js Static Exports](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Custom Domain Setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [GitHub Actions for Pages](https://github.com/actions/deploy-pages)

## Support

For issues or questions:
- GitHub Issues: https://github.com/maze1377/maze1377.github.io/issues
- Next.js Discord: https://discord.gg/nextjs
- GitHub Pages Support: https://support.github.com/

---

Last Updated: 2025-10-07
