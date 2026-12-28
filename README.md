# nesos-web

The website of [Nesos](https://github.com/0xS4cha/nesos), a live island in your Mac's notch.

<p align="center">
  <img src="docs/screenshots/home.png" alt="Home page: the island at the top plays a song" width="390">
  <img src="docs/screenshots/widgets.png" alt="Widgets page: the island shows the weather" width="390">
</p>

The top of each page is a menu bar with a notch, and the island in it shows what the section is about. You can press its buttons, as in the app. The site is in English and French.

| Page | Content |
|---|---|
| `/` | what Nesos does, how to install it, questions and answers |
| `/download/` | the steps to install, with pictures |
| `/changelog/` | what each version changed |
| `/privacy/` | what Nesos reads, sends and keeps |
| `/notchnook-alternative/` and three others | guides that answer one question each |
| `/companion/` | makes a companion from your name, to save or send |
| `/widgets/` | the [community widgets](https://github.com/0xS4cha/nesos-widgets), an editor to try your own, and how to share it |
| `/widgets/<id>/` | one widget: what it shows, the sites it contacts, the commands it needs |

<p align="center">
  <img src="docs/screenshots/gallery.png" alt="Gallery of widgets, with a filter by category" width="390">
  <img src="docs/screenshots/editor.png" alt="Editor: the island draws the JSON typed below it" width="390">
</p>

- **The island follows the scroll.** Each section picks what it shows, and it changes size to fit.
- **Pages change through the notch.** The island covers the screen, or takes in the widget you chose.
- **Reduced motion is respected.** The result then shows at once.
- **It reads without JavaScript.** Every page is written as HTML in both languages at build time.
- **No tracking.** The site loads nothing from other servers.

## Quick start

You need Node.js 22.12 or later.

```sh
npm install
npm run dev      # http://localhost:5173, French at /fr/
npm run build    # checks the types, then writes dist/
```

## Documentation

- [Getting started](docs/getting-started.md): commands, texts, updating the widgets
- [Architecture](docs/architecture.md): pages, island, transitions
- [Adding a scene](docs/adding-a-scene.md) to the island
- [Deployment](docs/deployment.md)

Built with [React](https://react.dev), TypeScript, [Tailwind CSS](https://tailwindcss.com), [Motion](https://motion.dev), [GSAP](https://gsap.com) and [Vite](https://vite.dev).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md). Report security issues privately, as described in [SECURITY.md](SECURITY.md).

## License

[GPL-3.0](LICENSE), like Nesos. GSAP comes from npm under [its own license](https://gsap.com/standard-license), and Figtree under the SIL Open Font License.
Nesos is not affiliated with Apple. The songs, people and files in the demos are made up.
