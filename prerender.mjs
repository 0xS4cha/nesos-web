// Writes every page in both languages, so that it reads before the script runs, and in search engines.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { pages, robots, sitemap } from "./.ssr/entry-server.js";

const base = process.env.SITE_BASE ?? "/";
const font = readdirSync("dist/assets").find((name) => name.startsWith("figtree-latin-wght"));
const template = readFileSync("dist/index.html", "utf8")
  .replace("</title>", `</title>\n<link rel="preload" href="${base}assets/${font}" as="font" type="font/woff2" crossorigin>`);
// The files of a page load with the first script, not after it.
const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
rmSync("dist/.vite", { recursive: true });
const filesOf = (source, found = new Set()) => {
  if (!found.has(source)) { found.add(source); manifest[source].imports?.forEach((next) => filesOf(next, found)); }
  return found;
};
const first = filesOf("index.html");
const preloads = (view) => [...filesOf(`src/components/${view}.tsx`)].filter((source) => !first.has(source))
  .map((source) => `<link rel="modulepreload" crossorigin href="${base}${manifest[source].file}">`).join("\n");

for (const { path, lang, view, head, app } of pages) {
  // Functions, as the page may hold "$&", which a replacement string would expand.
  const html = template.replace('<html lang="en">', `<html lang="${lang}">`).replace(/<title>.*<\/title>/, "")
    .replace("<!--head-->", () => `${head}\n${preloads(view)}`).replace('<div id="root"><!--app-->', () => `<div id="root" data-page="${path}">${app}`);
  mkdirSync(`dist/${path}`, { recursive: true });
  writeFileSync(`dist/${path}index.html`, html);
  // For the addresses that do not exist: the script then shows the closest page, which search engines must not list.
  if (path === "") writeFileSync("dist/404.html", html.replace(/<link rel="canonical".*>\n/, "").replace(/<link rel="alternate".*>\n/g, "").replace('content="max-image-preview:large"', 'content="noindex"'));
}
writeFileSync("dist/sitemap.xml", sitemap);
writeFileSync("dist/robots.txt", robots);
console.log(`Wrote ${pages.length} pages`);
