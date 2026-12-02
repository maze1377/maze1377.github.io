# Blog articles

Edit `lib/data/blog.ts` to change the index and article pages. The static export writes an HTML page for each post at `/blog/<id>/index.html`. Existing IDs are public links.

## Dates and sources

Give each post a title, an excerpt, tags and content. Use `publishedAt` for the site's publication date or its agreed editorial date. The December 2026 series follows the existing Monday and Thursday schedule. For a piece adapted from a published article, keep `originalPostDate` and `externalLink` so readers can see when and where it first appeared. Avoid assigning the build date to older writing.

## Article format

`app/blog/article-body.tsx` renders paragraphs, second-level headings, bullets, fenced code, inline code, HTTPS links, internal blog links and tables. The article page supplies the title as its single first-level heading.

Give every article a teaching figure. Write the caption and table together in one block, with a blank line before and after it.

```text
Figure: Which experiment group does the service choose?
| Bucket | Example rule |
| --- | --- |
| 20 through 29 | Test version |
| All other buckets | Usual version |
```

The renderer supplies the figure caption, column headers and row headers. Longer tables can scroll on a phone. Keep examples clearly identified and attach measured results to the service that produced them.

## Check the export

Run `npm run lint` and `npm run build`. Serve `out/` with `python3 -m http.server --directory out` to check article links, figures and navigation. The blog index, canonical URLs, sharing tags, BlogPosting data and sitemap are generated from the same post records.
