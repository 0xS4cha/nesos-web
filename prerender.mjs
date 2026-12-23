// Writes every page in both languages, so that it reads before the script runs, and in search engines.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { pages, robots, sitemap } from "./.ssr/entry-server.js";

const base = process.env.SITE_BASE ?? "/";
const font = readdirSync("dist/assets").find((name) => name.startsWith("figtree-latin-wght"));
const template = readFileSync("dist/index.html", "utf8")
  .replace("</title>", `</title>\n<link rel="preload" href="${base}assets/${font}" as="font" type="font/woff2" crossorigin>`);
for (const { path, lang, head, app } of pages) {
  // Functions, as the page may hold "$&", which a replacement string would expand.
  const html = template.replace('<html lang="en">', `<html lang="${lang}">`).replace(/<title>.*<\/title>/, "")
    .replace("<!--head-->", () => head).replace('<div id="root"><!--app-->', () => `<div id="root" data-page="${path}">${app}`);
  mkdirSync(`dist/${path}`, { recursive: true });
  writeFileSync(`dist/${path}index.html`, html);
  // For the addresses that do not exist: the script then shows the closest page, which search engines must not list.
  if (path === "") writeFileSync("dist/404.html", html.replace(/<link rel="canonical".*>\n/, "").replace(/<link rel="alternate".*>\n/g, "").replace('content="max-image-preview:large"', 'content="noindex"'));
}
writeFileSync("dist/sitemap.xml", sitemap);
writeFileSync("dist/robots.txt", robots);
console.log(`Wrote ${pages.length} pages`);
