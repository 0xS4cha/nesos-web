import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { strings, type Pair } from "../strings";

export type Lang = "en" | "fr";
const base = import.meta.env.BASE_URL;

export const hrefOf = (lang: Lang) => (lang === "fr" ? `${base}fr/` : base);
export const langOfPage = (): Lang => (location.pathname.startsWith(`${base}fr`) ? "fr" : "en");

export function translate(pair: Pair, lang: Lang) {
  if (lang === "en") return pair[0];
  // French puts a no-break space before these signs, so that they never start a line.
  return pair[1].replace(/ ([?!;])/g, "\u202f$1").replace(/ ([:%])/g, "\u00a0$1");
}

type Text = keyof typeof strings;
const Context = createContext<{ lang: Lang; setLang: (lang: Lang) => void } | null>(null);

export function LangProvider({ initial, children }: { initial: Lang; children: ReactNode }) {
  const [lang, show] = useState(initial);
  // The page changes language in place: the reader keeps their spot.
  const setLang = useCallback((next: Lang) => {
    history.pushState(null, "", hrefOf(next));
    show(next);
  }, []);
  useEffect(() => {
    const back = () => show(langOfPage());
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translate(strings.title, lang);
  }, [lang]);
  return <Context value={useMemo(() => ({ lang, setLang }), [lang, setLang])}>{children}</Context>;
}

export function useLang() {
  const context = useContext(Context);
  if (!context) throw new Error("useLang needs a LangProvider");
  const { lang, setLang } = context;
  const say = useCallback((pair: Pair) => translate(pair, lang), [lang]);
  const t = useCallback((key: Text) => translate(strings[key], lang), [lang]);
  return { lang, setLang, say, t };
}
