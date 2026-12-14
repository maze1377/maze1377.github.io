# Deploy to GitHub Pages

The [live site](https://mahdiakbarizarkesh.ir/) is a Next.js static export served by GitHub Pages. The [deployment workflow](.github/workflows/deploy.yml) builds and uploads `out/` on every push to `main`. A manual run is available from the Actions tab.

## Build and preview

Use Node.js 24 to match CI. Python 3 serves the exported files locally.

```sh
npm ci
npm run lint
npm run build
python3 scripts/check-export.py
npm start
```

Open [the local preview](http://127.0.0.1:3000/). The contact form opens a draft in the visitor’s configured email app. No server or form provider receives the input.

## Publish

```sh
git push origin main
```

Check the [Pages workflow](https://github.com/maze1377/maze1377.github.io/actions/workflows/deploy.yml), then open the live homepage, a blog post, the PDF, and `sitemap.xml`. An unknown path should return HTTP 404. Verify that sitemap URLs serve HTTP 200 without redirects.

## Hosting settings

In **Settings → Pages**, use **GitHub Actions** as the source, set the custom domain to `mahdiakbarizarkesh.ir`, and check **Enforce HTTPS**. The build copies `public/CNAME` and `public/.nojekyll` into the export. GitHub’s [custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) covers the DNS records.

The site has directory routes such as `/about/` and `/blog/`. GitHub Pages redirects slashless forms. Use the final HTTPS URLs in links, metadata and the sitemap. Files such as `/robots.txt` and `/Mahdi-Akbari-Zarkesh-Resume.pdf` keep their extensions and have no trailing slash. The build uses the production URL from `NEXT_PUBLIC_SITE_URL`, with the same production URL as its default in `lib/constants.ts`.

## Browser caching and search crawlers

Cloudflare controls the live browser cache lifetime. A cache rule can set the Browser TTL to one year for the fingerprinted assets matching `http.host eq "mahdiakbarizarkesh.ir" and starts_with(http.request.uri.path, "/_next/static/")`. Keep that rule scoped to fingerprinted files so HTML and files at fixed URLs can still update promptly. [Cloudflare Browser Cache TTL](https://developers.cloudflare.com/cache/how-to/edge-browser-cache-ttl/)

The export check tests the simple path rules in `robots.txt` for Googlebot and OAI-SearchBot on the sitemap and its public URLs. Cloudflare’s bot and security rules also need to allow the [published OAI-SearchBot IP ranges](https://openai.com/searchbot.json). `llms.txt` provides a short guide to source pages. The HTML pages and sitemap remain the main discovery paths. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)
