import { flushSync } from "react-dom";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";
import { load } from "./lib/pages";
import { hrefOf, pathOf, placeOf } from "./lib/router";

const root = document.getElementById("root")!, page = document.documentElement;
const asked = placeOf(location.pathname);
// The first script of index.html has already chosen the language.
const place = { ...asked, lang: page.lang === "fr" ? "fr" : "en" } as const;
// The address does not say the language: a link to the French copy becomes the common one.
if (asked.lang === "fr") history.replaceState(history.state, "", hrefOf(asked.route) + location.hash);
await load(place.route.page);
const app = <App place={place} />;
// The page can be written in the other language, and for an unknown address the server sends another one: neither can be hydrated.
if (root.dataset.page === pathOf(place)) hydrateRoot(root, app);
else flushSync(() => createRoot(root).render(app));
delete page.dataset.wait;
