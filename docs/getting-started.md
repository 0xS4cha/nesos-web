# Getting started

You need Node.js 22.12 or later.

```sh
git clone https://github.com/0xS4cha/nesos-web.git
cd nesos-web
npm install
npm run dev
```

The site opens at http://localhost:5173, in the language of your browser. The menu bar changes it.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | serves the site and reloads it as you edit |
| `npm run check` | checks the types |
| `npm run build` | checks the types, then writes the site to `dist/` |
| `npm run preview` | serves `dist/`, at http://localhost:4173 |
| `npm run widgets` | copies the current list of widgets from GitHub to `src/widgets.json` |
| `npm run releases` | copies the versions of Nesos from GitHub to `src/releases.json` |
| `npm run share` | takes the sharing pictures of the widgets that changed, with Chrome. Run it after a build, then build again |
| `npm run stats` | adds the public numbers of Nesos for today (stars, downloads, update checks) to `stats.json` |

To open the site on a phone in the same network, run `npm run dev -- --host` and use the address it prints.

## Changing a text

Every text is in `src/strings.ts`, as `[English, French]`. Components read them with `t("key")` from `useLang()`. In French, a no-break space is added before `:`, `!`, `?` and similar signs by `src/lib/translate.ts`, so type a normal one.

## Updating the widgets

The gallery is a copy of [nesos-widgets](https://github.com/0xS4cha/nesos-widgets), with the sample data of each widget. A GitHub Action, `.github/workflows/widgets.yml`, updates it every morning when something changed. To update it at once, start **Update the widgets and versions** in the **Actions** tab, or run `npm run widgets` and commit `src/widgets.json`. Don't edit that file by hand.

The same action copies the versions of [Nesos](https://github.com/0xS4cha/nesos) to `src/releases.json`: the download buttons use the first one, and the page of new versions shows them all. The release script of Nesos starts the action, so a new version shows within minutes.

Widgets name their icons after SF Symbols. `src/components/WidgetFace.tsx` maps each name to an icon of `lucide-react`. An unknown name shows curly braces: add it to the map.

## Before you open a pull request

`npm run build` must pass. Then check in `npm run preview`:

- the page you changed, in English and French
- a phone width (390 px) and a desktop width (1440 px), without sideways scrolling
- the browser's back button
- the page with **Reduce motion** turned on, in the Accessibility settings of macOS
- the browser console, which should stay empty
