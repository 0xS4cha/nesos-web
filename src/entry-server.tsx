import { renderToString } from "react-dom/server";
import { App } from "./App";
import { ShareCard } from "./components/ShareCard";
import { pathOf, routes, SiteProvider, type Place } from "./lib/router";
import { widgets } from "./lib/widgets";
import { headTags } from "./seo";

export { robots, sitemap } from "./seo";

const places: Place[] = routes.flatMap((route) => [{ lang: "en", route }, { lang: "fr", route }] as const);
export const pages = places.map((place) => ({ path: pathOf(place), lang: place.lang, head: headTags(place), app: renderToString(<App place={place} />) }));

/** What share.mjs takes pictures of. */
export const cards = widgets.flatMap((widget) => (["en", "fr"] as const).map((lang) => ({
  name: `${widget.id}-${lang}`, lang, html: renderToString(<SiteProvider initial={{ lang, route: { page: "widget", id: widget.id } }}><ShareCard widget={widget} /></SiteProvider>),
})));
