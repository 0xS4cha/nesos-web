# Deployment

`npm run build` writes a static site to `dist/`. Any host that serves files works.

| Variable | Default | Meaning |
|---|---|---|
| `SITE_URL` | `https://nesos.sacha-dev.me` | address of the site, used in the tags for search engines and in the sitemap |
| `SITE_BASE` | `/` | folder the site is served from, with a slash at both ends |

For a site in a folder, such as a GitHub Pages project:

```sh
SITE_URL=https://example.com SITE_BASE=/nesos-web/ npm run build
```

What the host needs to do:

- serve the site over HTTPS, and send a permanent redirect from any other address it has
- compress text files
- serve `index.html` for an address that ends with `/`
- send `404.html`, with the status 404, for an address that doesn't exist. The script then shows the closest page: the gallery for an unknown widget, the home page otherwise

The files in `dist/assets/` have a hash in their name and can be cached for a long time. The HTML files should not be.

The site has no analytics and loads nothing from other servers. The fonts are part of the build.

## Numbers

The daily action notes the public numbers of Nesos in `stats.json`, as totals. The site does not show them.

Every Nesos that runs reads the update feed when it opens, then once a day. The update checks of a day are therefore the most Macs that can be in use, not their exact number. Downloads include updates.

## Search engines

`src/seo.ts` writes what they read, for each page and in both languages: title, description, canonical address, link to the other language, sharing image and [schema.org](https://schema.org) data. The build also writes `sitemap.xml` and `robots.txt`. A new page in `routes` gets all of it. Its title and description come from `headOf` in `src/lib/router.tsx`.

To add a guide, add its name to `src/guide-names.ts` and its text to `src/guides.ts`. One of them compares Nesos with other apps: read their sites again from time to time, then change `checkedOn` and `guideChecked`.

Keep the schema.org data true to the page: no ratings or reviews that aren't shown.

The sharing images are 1200 × 630 pixels. Those of the widgets, in `public/share/`, are taken by `npm run share`, which the daily action also runs for new widgets. `src/share.json` remembers what each one shows. The four others, `public/share-*.png`, are made by hand.

Once the site is online:

1. Add it to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), and submit `https://nesos.sacha-dev.me/sitemap.xml`.
2. Check a page with the [Rich Results Test](https://search.google.com/test/rich-results).
