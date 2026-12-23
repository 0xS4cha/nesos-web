// Writes every page in both languages, so that it reads before the script runs, and in search engines.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pages } from "./.ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const text = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const { path, lang, title, description, other, app } of pages) {
  const head = [
    `<meta name="description" content="${text(description)}">`,
    `<meta property="og:title" content="${text(title)}">`,
    `<meta property="og:description" content="${text(description)}">`,
    `<meta property="og:type" content="website">`,
    `<link rel="alternate" hreflang="${lang === "en" ? "fr" : "en"}" href="${other}">`,
  ].join("\n");
  // Functions, as the page may hold "$&", which a replacement string would expand.
  const html = template.replace('<html lang="en">', `<html lang="${lang}">`).replace(/<title>.*<\/title>/, () => `<title>${text(title)}</title>`)
    .replace("<!--head-->", () => head).replace('<div id="root"><!--app-->', () => `<div id="root" data-page="${path}">${app}`);
  mkdirSync(`dist/${path}`, { recursive: true });
  writeFileSync(`dist/${path}index.html`, html);
  // For the addresses that do not exist: the script then shows the closest page.
  if (path === "") writeFileSync("dist/404.html", html);
}
console.log(`Wrote ${pages.length} pages`);
