import { renderToString } from "react-dom/server";
import { App } from "./App";
import { headOf, hrefOf, pathOf, routes, type Place } from "./lib/router";

const places: Place[] = routes.flatMap((route) => [{ lang: "en", route }, { lang: "fr", route }] as const);

export const pages = places.map((place) => ({
  path: pathOf(place), lang: place.lang, ...headOf(place),
  other: hrefOf({ ...place, lang: place.lang === "en" ? "fr" : "en" }),
  app: renderToString(<App place={place} />),
}));
