import { renderToString } from "react-dom/server";
import { App } from "./App";
import { hrefOf, translate, type Lang } from "./lib/i18n";
import { strings } from "./strings";

export function render(lang: Lang) {
  return {
    app: renderToString(<App lang={lang} />),
    title: translate(strings.title, lang),
    description: translate(strings.description, lang),
    alternate: hrefOf(lang === "en" ? "fr" : "en"),
  };
}
