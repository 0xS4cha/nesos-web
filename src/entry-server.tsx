import { renderToString } from "react-dom/server";
import { App } from "./App";
import { CompanionCard, ShareCard } from "./components/ShareCard";
import { pathOf, routes, SiteProvider, type Place } from "./lib/router";
import { widgets } from "./lib/catalogue";
import { loadAll } from "./lib/pages";
import { headTags } from "./seo";

export { robots, sitemap } from "./seo";

await loadAll();
/** The file of each page, which prerender.mjs announces to the browser. */
const viewFiles = { home: "HomePage", download: "DownloadPage", changelog: "Changelog", privacy: "PrivacyPage", companion: "CompanionPage", widgets: "HubPage", guide: "GuidePage", widget: "WidgetPage" };
const places: Place[] = routes.flatMap((route) => [{ lang: "en", route }, { lang: "fr", route }] as const);
export const pages = places.map((place) => ({ path: pathOf(place), lang: place.lang, view: viewFiles[place.route.page], head: headTags(place), app: renderToString(<App place={place} />) }));

/** What share.mjs takes pictures of. */
export const cards = [...(["en", "fr"] as const).map((lang) => ({
  name: `companion-${lang}`, lang, html: renderToString(<SiteProvider initial={{ lang, route: { page: "companion" } }}><CompanionCard /></SiteProvider>),
})), ...widgets.flatMap((widget) => (["en", "fr"] as const).map((lang) => ({
  name: `${widget.id}-${lang}`, lang, html: renderToString(<SiteProvider initial={{ lang, route: { page: "widget", id: widget.id } }}><ShareCard widget={widget} /></SiteProvider>),
})))];
