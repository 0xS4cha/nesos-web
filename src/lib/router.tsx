import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode, type RefObject } from "react";
import { flushSync } from "react-dom";
import { strings } from "../strings";
import { ScrollTrigger } from "./gsap";
import { translate, type Lang } from "./translate";
import names from "../widgets.json?names";
import { guides, isGuide, type GuideId } from "../guide-names";
import { load } from "./pages";

export type Route = { page: "home" } | { page: "download" } | { page: "changelog" } | { page: "companion" } | { page: "privacy" } | { page: "widgets" } | { page: "widget"; id: string } | { page: "guide"; id: GuideId };
export type Place = { lang: Lang; route: Route };

const base = import.meta.env.BASE_URL;
export const nameOf = (id: string) => names.find((widget) => widget.id === id)?.name;
export const routes: Route[] = [{ page: "home" }, { page: "download" }, { page: "changelog" }, { page: "privacy" }, { page: "companion" }, { page: "widgets" }, ...guides.map(({ id }) => ({ page: "guide", id }) as const), ...names.map(({ id }) => ({ page: "widget", id }) as const)];

/** Where a page is written for search engines and shared links, without the folder the site is in. French has its own copy. */
export function pathOf({ lang, route }: Place) {
  const page = route.page === "home" ? "" : route.page === "widget" ? `widgets/${route.id}/` : route.page === "guide" ? `${route.id}/` : `${route.page}/`;
  return (lang === "fr" ? "fr/" : "") + page;
}
export const copyOf = (place: Place) => base + pathOf(place);
/** The address that visitors see: the same in both languages. */
export const hrefOf = (route: Route) => copyOf({ lang: "en", route });

/** Keeps the language chosen by the visitor, which the first script of index.html reads. */
export function remember(lang: Lang) {
  // Storage can be refused, as in some private windows: the choice then lasts as long as the page.
  try { localStorage.setItem("lang", lang); } catch { /* nothing to keep */ }
}

export function placeOf(pathname: string): Place {
  const parts = pathname.slice(base.length).split("/").filter(Boolean);
  const lang = parts[0] === "fr" ? "fr" : "en";
  const [section, id] = lang === "fr" ? parts.slice(1) : parts;
  if (section === "download" || section === "changelog" || section === "companion" || section === "privacy") return { lang, route: { page: section } };
  if (section && isGuide(section)) return { lang, route: { page: "guide", id: section } };
  if (section !== "widgets") return { lang, route: { page: "home" } };
  return { lang, route: id && nameOf(id) ? { page: "widget", id } : { page: "widgets" } };
}

const titles = { home: strings.title, download: strings.downloadPageTitle, changelog: strings.changelogPageTitle, privacy: strings.privacyPageTitle, companion: strings.companionPageTitle, widgets: strings.hubPageTitle, widget: strings.widgetPageTitle };
export function titleOf({ lang, route }: Place) {
  if (route.page === "guide") return translate(guides.find(({ id }) => id === route.id)!.title, lang);
  return translate(titles[route.page], lang).replace("{name}", () => (route.page === "widget" ? translate(nameOf(route.id)!, lang) : ""));
}

/** Plays a transition and calls `swap` when the page can change. "pour" covers the screen, "swallow" moves the clicked tile into the island, "cut" fades. */
export type Passage = (swap: () => void, kind: "pour" | "swallow" | "cut", from?: DOMRect) => void;

type Site = Place & {
  setLang: (lang: Lang) => void;
  go: (route: Route, options?: { hash?: string; from?: DOMRect }) => void;
  passage: RefObject<Passage | null>;
};
const Context = createContext<Site | null>(null);

export function useSite() {
  const site = useContext(Context);
  if (!site) throw new Error("useSite needs a SiteProvider");
  return site;
}

const land = (y: number, hash?: string) => {
  ScrollTrigger.refresh();
  const target = hash ? document.getElementById(hash) : null;
  if (target) target.scrollIntoView({ behavior: "instant" });
  else scrollTo({ top: y, behavior: "instant" });
  ScrollTrigger.update();
};

export function SiteProvider({ initial, children }: { initial: Place; children: ReactNode }) {
  const [place, setPlace] = useState(initial);
  const passage = useRef<Passage | null>(null), now = useRef(place);
  now.current = place;

  const setLang = useCallback((lang: Lang) => {
    remember(lang);
    // The page is the same, so the scroll position stays.
    setPlace((current) => ({ ...current, lang }));
  }, []);

  const go = useCallback<Site["go"]>(async (route, { hash, from } = {}) => {
    // Offline, or after the site changed, the file of the page can be missing: the browser then opens the page itself.
    try { await load(route.page); } catch { return location.assign(hrefOf(route) + (hash ? `#${hash}` : "")); }
    const { route: here } = now.current;
    const swap = () => {
      const { lang } = now.current;
      history.replaceState({ y: scrollY }, "");
      history.pushState({ y: 0 }, "", hrefOf(route) + (hash ? `#${hash}` : ""));
      flushSync(() => setPlace({ lang, route }));
      land(0, hash);
      document.getElementById("main")?.focus({ preventScroll: true });
    };
    const kind = from ? "swallow" : (here.page === "home") !== (route.page === "home") ? "pour" : "cut";
    if (passage.current) passage.current(swap, kind, from);
    else swap();
  }, []);

  useEffect(() => {
    history.scrollRestoration = "manual";
    if (history.state?.y) land(history.state.y);
    else if (location.hash) land(0, location.hash.slice(1));
    const keep = () => history.replaceState({ y: scrollY }, "");
    const back = async (event: PopStateEvent) => {
      const { route } = placeOf(location.pathname);
      try { await load(route.page); } catch { return location.reload(); }
      // Another step back or forward came in the meantime.
      if (hrefOf(placeOf(location.pathname).route) !== hrefOf(route)) return;
      const isSamePage = hrefOf(route) === hrefOf(now.current.route);
      flushSync(() => setPlace(({ lang }) => ({ lang, route })));
      if (!isSamePage || location.hash) land(event.state?.y ?? 0, event.state ? undefined : location.hash.slice(1));
    };
    addEventListener("scrollend", keep);
    addEventListener("popstate", back);
    return () => { removeEventListener("scrollend", keep); removeEventListener("popstate", back); };
  }, []);

  useEffect(() => {
    document.documentElement.lang = place.lang;
    document.title = titleOf(place);
  }, [place]);

  const value = useMemo(() => ({ ...place, setLang, go, passage }), [place, setLang, go]);
  return <Context value={value}>{children}</Context>;
}

type GoProps = ComponentProps<"a"> & { to: Route; hash?: string; /** Selector, inside the link, of the element that flies into the island. */ swallows?: string };

/** A link to another page of the site. */
export function Go({ to, hash, swallows, onClick, onPointerEnter, onFocus, ...props }: GoProps) {
  const { route, go } = useSite();
  const isHere = to.page === route.page && (!("id" in to) || to.id === (route as { id: string }).id);
  const prepare = () => { load(to.page).catch(() => {}); };
  return (
    <a
      onPointerEnter={(event) => { onPointerEnter?.(event); prepare(); }} onFocus={(event) => { onFocus?.(event); prepare(); }}
      href={isHere && hash ? `#${hash}` : hrefOf(to) + (hash ? `#${hash}` : "")} aria-current={isHere && !hash ? "page" : undefined}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || (isHere && hash)) return;
        event.preventDefault();
        if (isHere) scrollTo({ top: 0 });
        else go(to, { hash, from: swallows ? event.currentTarget.querySelector(swallows)?.getBoundingClientRect() : undefined });
      }}
      {...props}
    />
  );
}
