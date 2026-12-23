import { useCallback } from "react";
import { strings, type Pair } from "../strings";
import { useSite } from "./router";
import { translate } from "./translate";

type Text = keyof typeof strings;

export function useLang() {
  const { lang, setLang } = useSite();
  const say = useCallback((pair: Pair) => translate(pair, lang), [lang]);
  const t = useCallback((key: Text) => translate(strings[key], lang), [lang]);
  return { lang, setLang, say, t };
}
