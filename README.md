# Mahdi Akbari Zarkesh’s portfolio

The [public website](https://mahdiakbarizarkesh.ir/) contains my engineering case studies, articles, research, talks and resume. It uses Next.js, React, TypeScript and Tailwind CSS and is served as a static export by GitHub Pages.

## Develop and verify

Use Node.js 24 and Python 3.

```sh
npm ci
npm run dev
```

Open [the development server](http://localhost:3000/). To verify the production output before pushing:

```sh
npm run lint
npm run build
python3 scripts/check-export.py
npm start
```

The production preview runs at [127.0.0.1:3000](http://127.0.0.1:3000/). The contact form opens an email draft through the visitor’s mail app.

## Update the site

- Profile and contact details live in `lib/constants.ts`. When replacing the homepage portrait, update `public/images/profile.webp` and regenerate the 480, 680 and 800 pixel AVIF versions beside it.
- Case studies live in `lib/data/case-studies.ts`. The [content guide](docs/CONTENT_GUIDE.md) explains how they connect to the homepage, roles and articles.
- Articles live in `lib/data/blog.ts`. Follow the [blog guide](docs/BLOG_GUIDE.md) and keep existing article URLs stable.
- The [deployment guide](DEPLOYMENT.md) covers GitHub Pages and the public URL checks. See [browser checks](BROWSER_COMPATIBILITY.md) for what to verify in the preview.

The site template is available under the MIT License.
