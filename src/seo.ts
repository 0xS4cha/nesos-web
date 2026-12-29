import { REPO } from "./components/ui";
import { latest } from "./lib/download";
import { copyOf, routes, titleOf, type Place } from "./lib/router";
import { translate, type Lang } from "./lib/translate";
import { codeOf, widgetOf, widgets } from "./lib/catalogue";
import { checkedOn, contents } from "./guides";
import share from "./share.json";
import { faq, strings } from "./strings";

/** Where the site is online. Search engines need full addresses. */
const origin = (process.env.SITE_URL ?? "https://nesos.sacha-dev.me").replace(/\/+$/, "");
const file = (name: string) => `${origin}${import.meta.env.BASE_URL}${name}`;
const urlOf = (place: Place) => origin + copyOf(place);
const text = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

function headOf(place: Place) {
  const { lang, route } = place, title = titleOf(place);
  if (route.page === "widget") return { title, description: `${translate(widgetOf(route.id)!.description, lang)} ${translate(strings.widgetPageText, lang)}` };
  if (route.page === "guide") return { title, description: translate(contents[route.id].description, lang) };
  const texts = { home: strings.description, download: strings.downloadPageText, changelog: strings.changelogPageText, privacy: strings.privacyPageText, companion: strings.companionPageText, widgets: strings.hubText };
  return { title, description: translate(texts[route.page], lang).replace("{count}", String(widgets.length)) };
}

const app = { "@id": `${origin}/#app` }, author = { "@type": "Person", name: "0xS4cha", url: "https://github.com/0xS4cha" };

/** What the page is about, in the schema.org vocabulary. Everything in it is also on the page. */
function dataOf(place: Place) {
  const { lang, route } = place;
  const { title, description } = headOf(place), url = urlOf(place);
  const page = { "@type": "WebPage", "@id": url, url, name: title, description, inLanguage: lang, isPartOf: { "@id": `${origin}/#site` } };
  const site = { "@type": "WebSite", "@id": `${origin}/#site`, url: file(""), name: "Nesos", inLanguage: ["en", "fr"] };
  if (route.page === "home") {
    return [site, { ...page, mainEntity: app }, {
      "@type": "SoftwareApplication", ...app, name: "Nesos", description, url, applicationCategory: "UtilitiesApplication",
      operatingSystem: "macOS 14", processorRequirements: "Apple silicon or Intel", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      downloadUrl: latest.dmg, softwareVersion: latest.version, sameAs: REPO, license: "https://www.gnu.org/licenses/gpl-3.0.html", image: file("icon.png"), screenshot: file(`share-home-${lang}.png`), author,
    }, {
      "@type": "FAQPage", inLanguage: lang,
      mainEntity: faq.map(({ question, answer }) => ({
        "@type": "Question", name: translate(question, lang),
        acceptedAnswer: { "@type": "Answer", text: translate(answer, lang).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>').replaceAll("`", "") },
      })),
    }];
  }
  if (route.page === "download" || route.page === "changelog" || route.page === "privacy" || route.page === "companion") return [site, { ...page, about: app }];
  if (route.page === "guide") {
    return [site, { ...page, about: app }, {
      "@type": "Article", headline: translate(contents[route.id].heading, lang), description, inLanguage: lang, mainEntityOfPage: { "@id": url },
      image: file(imageOf(place).name), dateModified: checkedOn, author,
    }];
  }
  const path: [string, Place][] = [["Nesos", { lang, route: { page: "home" } }], [translate(strings.navWidgets, lang), { lang, route: { page: "widgets" } }]];
  if (route.page === "widget") path.push([translate(widgetOf(route.id)!.name, lang), place]);
  const trail = { "@type": "BreadcrumbList", itemListElement: path.map(([name, to], index) => ({ "@type": "ListItem", position: index + 1, name, item: urlOf(to) })) };
  if (route.page === "widgets") return [site, { ...page, "@type": "CollectionPage" }, trail];
  return [site, page, trail, {
    "@type": "SoftwareSourceCode", name: path[2][0], description, url, codeRepository: codeOf(route.id), programmingLanguage: "Shell",
    author: { "@type": "Person", name: widgetOf(route.id)!.author, url: `https://github.com/${widgetOf(route.id)!.author}` },
  }];
}

const languages = (place: Place) => [["en", urlOf({ ...place, lang: "en" })], ["fr", urlOf({ ...place, lang: "fr" })], ["x-default", urlOf({ ...place, lang: "en" })]] as const;

/** A widget has its own picture, once share.mjs took it. Its version makes chats fetch it again after a change. */
function imageOf({ lang, route }: Place) {
  const own = route.page === "widget" ? (share as Record<string, string>)[`${route.id}-${lang}`] : undefined;
  if (route.page === "widget" && own) return { name: `share/${route.id}-${lang}.png?v=${own}`, alt: translate(strings.shareWidgetAlt, lang).replace("{name}", translate(widgetOf(route.id)!.name, lang)) };
  const card = (share as Record<string, string>)[`companion-${lang}`];
  if (route.page === "companion" && card) return { name: `share/companion-${lang}.png?v=${card}`, alt: translate(strings.shareCompanionAlt, lang) };
  const isWidget = route.page === "widgets" || route.page === "widget";
  return { name: `share-${isWidget ? "widgets" : "home"}-${lang}.png`, alt: translate(isWidget ? strings.shareWidgetsAlt : strings.shareHomeAlt, lang) };
}

export function headTags(place: Place) {
  const { lang } = place;
  const { title, description } = headOf(place);
  const image = imageOf(place);
  const locale = (of: Lang) => (of === "en" ? "en_US" : "fr_FR");
  const meta = (kind: "name" | "property", name: string, content: string) => `<meta ${kind}="${name}" content="${text(content)}">`;
  return [
    `<title>${text(title)}</title>`,
    meta("name", "description", description),
    meta("name", "robots", "max-image-preview:large"),
    `<link rel="canonical" href="${urlOf(place)}">`,
    ...languages(place).map(([code, url]) => `<link rel="alternate" hreflang="${code}" href="${url}">`),
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", "Nesos"),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:url", urlOf(place)),
    meta("property", "og:locale", locale(lang)),
    meta("property", "og:locale:alternate", locale(lang === "en" ? "fr" : "en")),
    meta("property", "og:image", file(image.name)),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", image.alt),
    meta("name", "twitter:card", "summary_large_image"),
    // "<" could close the script element.
    `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": dataOf(place) }).replaceAll("<", "\\u003c")}</script>`,
  ].join("\n");
}

export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes.flatMap((route) => (["en", "fr"] as const).map((lang) => {
    const place = { lang, route };
    const others = languages(place).map(([code, url]) => `<xhtml:link rel="alternate" hreflang="${code}" href="${url}"/>`).join("");
    const changed = route.page === "guide" ? `<lastmod>${checkedOn}</lastmod>` : "";
    return `<url><loc>${urlOf(place)}</loc>${changed}${others}</url>`;
  })).join("\n")}
</urlset>
`;
export const robots = `User-agent: *\nAllow: /\n\nSitemap: ${file("sitemap.xml")}\n`;
