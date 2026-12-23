# Deployment

`npm run build` writes a static site to `dist/`. Any host that serves files works.

| Variable | Default | Meaning |
|---|---|---|
| `SITE_BASE` | `/` | folder the site is served from, with a slash at both ends |

For a site in a folder, such as a GitHub Pages project:

```sh
SITE_BASE=/nesos-web/ npm run build
```

What the host needs to do:

- serve `index.html` for an address that ends with `/`
- send `404.html` for an address that doesn't exist. The script then shows the closest page: the gallery for an unknown widget, the home page otherwise

The files in `dist/assets/` have a hash in their name and can be cached for a long time. The HTML files should not be.

The site has no analytics and loads nothing from other servers. The fonts are part of the build.
