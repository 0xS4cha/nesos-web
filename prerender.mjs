// Writes the page in both languages, so that it reads before the script runs, and in search engines.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { render } from "./.ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
mkdirSync("dist/fr", { recursive: true });
for (const lang of ["en", "fr"]) {
  const { app, title, description, alternate } = render(lang);
  const text = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
  const head = [
    `<meta name="description" content="${text(description)}">`,
    `<meta property="og:title" content="${text(title)}">`,
    `<meta property="og:description" content="${text(description)}">`,
    `<meta property="og:type" content="website">`,
    `<link rel="alternate" hreflang="${lang === "en" ? "fr" : "en"}" href="${alternate}">`,
  ].join("\n");
  // Functions, as the page may hold "$&", which a replacement string would expand.
  const html = template.replace('<html lang="en">', `<html lang="${lang}">`).replace(/<title>.*<\/title>/, () => `<title>${text(title)}</title>`)
    .replace("<!--head-->", () => head).replace("<!--app-->", () => app);
  writeFileSync(lang === "en" ? "dist/index.html" : "dist/fr/index.html", html);
}
console.log("Wrote dist/index.html and dist/fr/index.html");
