import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode, type RefObject } from "react";
import { flushSync } from "react-dom";
import { strings } from "../strings";
import { ScrollTrigger } from "./gsap";
import { translate, type Lang } from "./translate";
import { widgetOf, widgets } from "./widgets";

export type Route = { page: "home" } | { page: "download" } | { page: "changelog" } | { page: "privacy" } | { page: "widgets" } | { page: "widget"; id: string };
export type Place = { lang: Lang; route: Route };

const base = import.meta.env.BASE_URL;
export const routes: Route[] = [{ page: "home" }, { page: "download" }, { page: "changelog" }, { page: "privacy" }, { page: "widgets" }, ...widgets.map(({ id }) => ({ page: "widget", id }) as const)];

/** The address of a page, without the folder the site is in. */
export function pathOf({ lang, route }: Place) {
  const page = route.page === "home" ? "" : route.page === "widget" ? `widgets/${route.id}/` : `${route.page}/`;
  return (lang === "fr" ? "fr/" : "") + page;
}
export const hrefOf = (place: Place) => base + pathOf(place);

export function placeOf(pathname: string): Place {
  const parts = pathname.slice(base.length).split("/").filter(Boolean);
  const lang = parts[0] === "fr" ? "fr" : "en";
  const [section, id] = lang === "fr" ? parts.slice(1) : parts;
  if (section === "download" || section === "changelog" || section === "privacy") return { lang, route: { page: section } };
  if (section !== "widgets") return { lang, route: { page: "home" } };
  return { lang, route: id && widgetOf(id) ? { page: "widget", id } : { page: "widgets" } };
}

export function headOf({ lang, route }: Place) {
  if (route.page === "home") return { title: translate(strings.title, lang), description: translate(strings.description, lang) };
  if (route.page === "download") return { title: translate(strings.downloadPageTitle, lang), description: translate(strings.downloadPageText, lang) };
  if (route.page === "changelog") return { title: translate(strings.changelogPageTitle, lang), description: translate(strings.changelogPageText, lang) };
  if (route.page === "privacy") return { title: translate(strings.privacyPageTitle, lang), description: translate(strings.privacyPageText, lang) };
  if (route.page === "widgets") return { title: translate(strings.hubPageTitle, lang), description: translate(strings.hubText, lang).replace("{count}", String(widgets.length)) };
  const widget = widgetOf(route.id)!;
  return { title: translate(strings.widgetPageTitle, lang).replace("{name}", translate(widget.name, lang)), description: `${translate(widget.description, lang)} ${translate(strings.widgetPageText, lang)}` };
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
    history.pushState({ y: scrollY }, "", hrefOf({ ...now.current, lang }));
    // The page is the same, so the scroll position stays.
    setPlace((current) => ({ ...current, lang }));
  }, []);

  const go = useCallback<Site["go"]>((route, { hash, from } = {}) => {
    const { route: here } = now.current;
    const swap = () => {
      const { lang } = now.current;
      history.replaceState({ y: scrollY }, "");
      history.pushState({ y: 0 }, "", hrefOf({ lang, route }) + (hash ? `#${hash}` : ""));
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
    const back = (event: PopStateEvent) => {
      const next = placeOf(location.pathname);
      const isSamePage = pathOf({ ...next, lang: "en" }) === pathOf({ ...now.current, lang: "en" });
      flushSync(() => setPlace(next));
      if (!isSamePage || location.hash) land(event.state?.y ?? 0, event.state ? undefined : location.hash.slice(1));
    };
    addEventListener("scrollend", keep);
    addEventListener("popstate", back);
    return () => { removeEventListener("scrollend", keep); removeEventListener("popstate", back); };
  }, []);

  useEffect(() => {
    document.documentElement.lang = place.lang;
    document.title = headOf(place).title;
  }, [place]);

  const value = useMemo(() => ({ ...place, setLang, go, passage }), [place, setLang, go]);
  return <Context value={value}>{children}</Context>;
}

type GoProps = ComponentProps<"a"> & { to: Route; hash?: string; /** Selector, inside the link, of the element that flies into the island. */ swallows?: string };

/** A link to another page of the site. */
export function Go({ to, hash, swallows, onClick, ...props }: GoProps) {
  const { lang, route, go } = useSite();
  const isHere = to.page === route.page && (to.page !== "widget" || to.id === (route as { id: string }).id);
  return (
    <a
      href={isHere && hash ? `#${hash}` : hrefOf({ lang, route: to }) + (hash ? `#${hash}` : "")} aria-current={isHere && !hash ? "page" : undefined}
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
