# Architecture

A static site: React renders each page to HTML at build time, then takes over in the browser. There is no server and no database.

```
src/strings.ts ─┐
src/widgets.json ┼─ App.tsx ─┬─ entry-server.tsx ─ prerender.mjs ─ dist/**/index.html
                 │           └─ main.tsx (browser)
nesos-widgets ───┘ npm run widgets
```

## Files

| Path | Content |
|---|---|
| `src/App.tsx`, `src/components/HomePage.tsx` | what every page has, and the parts of the home page |
| `src/strings.ts` | every text, as `[English, French]` |
| `src/index.css` | theme: sizes, colours, column layouts |
| `src/widgets.json` | copy of the widgets, written by `sync-widgets.mjs` |
| `src/releases.json` | copy of the versions and their notes, written by `sync-releases.mjs` |
| `src/lib/download.ts` | the latest version, and starting its download |
| `src/lib/router.tsx` | addresses, links, history and page titles |
| `src/lib/i18n.tsx`, `translate.ts` | language |
| `src/lib/island.tsx` | which scene the island shows |
| `src/lib/demo.ts` | state of the song, call, timer and download in the demos |
| `src/lib/pages.ts` | the file of each page, fetched when a link to it is pointed at |
| `src/lib/catalogue.ts` | every widget with its samples, for the widget pages |
| `src/lib/widgets.ts` | reading a widget's JSON, and its sample actions |
| `src/lib/companion.ts` | shape of the companion, computed like the app does |
| `src/components/Island.tsx` | the island and its scenes |
| `src/components/Passage.tsx` | transitions between pages |
| `src/components/HubPage.tsx`, `WidgetPage.tsx` | the widget pages |
| `src/components/DownloadPage.tsx`, `Changelog.tsx` | how to install, and what each version changed |
| `src/guide-names.ts`, `src/guides.ts` | the guides: their list, then their text |
| `src/components/GuidePage.tsx` | the page of a guide |
| `src/components/CompanionPage.tsx`, `src/lib/keepsake.ts` | the page that makes a companion, its link and its picture |
| `src/privacy.ts` | the facts of the privacy page. Change them with the code of Nesos |
| `src/components/ShareCard.tsx` | the sharing picture of a widget |
| `src/seo.ts` | tags for search engines and sharing, sitemap |
| `prerender.mjs` | writes the HTML files |
| `public/` | icons and sharing images, copied as they are |

## Pages

| Address | Page |
|---|---|
| `/` | home |
| `/download/` | the steps to install Nesos |
| `/changelog/` | every version |
| `/privacy/` | what Nesos reads, sends and keeps |
| `/notchnook-alternative/`, `/mac-without-notch/`, `/macbook-notch/`, `/claude-code-notch/` | guides: one question each, for people who search without knowing Nesos |
| `/companion/` | makes a companion from a name, to save or send. The name of a link is after `#`, so it never reaches the server |
| `/widgets/` | gallery, widget editor, how to share |
| `/widgets/<id>/` | one widget |

Addresses are the same in both languages. The first script of `index.html` picks the language: the visitor's last choice, kept in `localStorage`, or the one of the browser.

Each page also has a French copy under `/fr/`, for search engines, shared links and browsers without JavaScript. Opening one shows French, keeps that choice, and turns the address into the common one.

`routes` in `src/lib/router.tsx` lists them all, and `prerender.mjs` writes one file for each, in both languages. Links inside the site use the `Go` component.

A visitor only gets the script of the page they open. `vite.config.ts` also cuts the long lists: `widgets.json?names` holds the names, `widgets.json?band` the widgets of the home page and `releases.json?latest` the version to download. Import the whole lists only from the pages that show them. `prerender.mjs` announces the files of each page in its HTML, and `public/_headers` lets browsers keep them.

## The island

`Island` is fixed at the top of every page. Each section names the scene it wants with `useScene(ref, "timer")`, and the scene shows while the section is in the middle of the screen. `useWidgetScene` does the same with the content of a widget. A demo can take over with `hold(scene)`, as the scripts section of the home page does, until it calls `hold(null)`.

The island measures its content and animates to that size with Motion. Inside it, Tailwind's spacing unit is relative to the text size, so the scenes scale with the window.

Its look follows the app: the springs of `IslandAnimation`, and in `src/index.css` the whites of `IslandStyle.swift` (`ink-*`, `surface-*`) and the continuous corners, where the browser can draw them. In the island, `WidgetFace` is live: values roll, rows slide and the chart bends when the content changes.

## The day

`Story` is one day, from the first song to the film of the evening. `DAY` lists its moments: the hour, the colours of the sky and the scene of the island. The clock and the sun follow the scroll, the sky and the words change with the moment. With Reduce Motion, both only take the place of the current moment. When the download shows, the timer waits in a bubble beside the island, as in the app.

## Transitions

`Passage` draws them with GSAP. `go()` in the router picks one:

| Kind | When | What it does |
|---|---|---|
| `pour` | between the home page and the others | the island covers the screen, then returns to its size |
| `swallow` | from a tile to the page of its widget | the tile moves into the island |
| `cut` | other links | a short fade |

A click during a transition is ignored. The browser's back and forward buttons change the page at once and restore the scroll position. With reduced motion, every change is immediate.

## The loading screen

The first page of a visit opens from the black of the island, with the drawing of `pour`. A script in `index.html` adds `is-opening` to `<html>`, `src/index.css` shows the eyes at the first paint, and `Passage` plays the end once the page works. It shows once per tab (`opened` in `sessionStorage`), never with reduced motion, and leaves after 6 seconds if the script has not come. To see it again, open a new tab.

## The widget editor

`read()` in `src/lib/widgets.ts` parses what the visitor types. It keeps only the keys the island can show and drops values of the wrong type. The text is never run as code or sent anywhere.
