# nesos-web

The web page of [Nesos](https://github.com/0xS4cha/nesos), a live island in your Mac's notch. In English and French.

```sh
npm install
npm run dev       # http://localhost:5173, French at /fr/
npm run build     # checks the types, then writes dist/
npm run preview   # serves dist/
```

React, TypeScript, Tailwind CSS, [Motion](https://motion.dev) and [GSAP](https://gsap.com), built with Vite.
Both languages are written as plain HTML at build time, so the page reads without JavaScript.

| Path | Content |
|---|---|
| `src/strings.ts` | every text, as `[English, French]` |
| `src/components/Island.tsx` | the island at the top and each of its scenes |
| `src/components/Story.tsx` | the demo that follows the scroll |
| `src/lib/companion.ts` | the companion's shape, computed as the app does |
| `src/components/HubPage.tsx` | the widgets page: gallery, playground, how to share |
| `src/components/Passage.tsx` | the transitions between pages |
| `src/widgets.json` | a copy of the [widgets](https://github.com/0xS4cha/nesos-widgets) and their sample data: `npm run widgets` updates it |
| `prerender.mjs` | writes every page in both languages to `dist/` |

`npm run build` expects the page at the root of a domain. For a folder, name it: `SITE_BASE=/nesos-web/ npm run build`.

## License

GPL-3.0, like Nesos. GSAP comes from npm under [its own license](https://gsap.com/standard-license), and Figtree under the SIL Open Font License.
