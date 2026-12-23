# Contributing

Thanks for your interest in the Nesos website. Bug reports, ideas and pull requests are welcome.

By taking part you agree to follow the [code of conduct](CODE_OF_CONDUCT.md).

This repository is only about the website. For the app, go to [nesos](https://github.com/0xS4cha/nesos). To add or fix a widget, go to [nesos-widgets](https://github.com/0xS4cha/nesos-widgets).

## Reporting a bug or suggesting an idea

Open an issue with the templates provided. For a bug, say what you did, what you expected and what happened, with your browser and the width of the window.

Security issues are the exception: report them privately, as described in [SECURITY.md](SECURITY.md).

## Making a change

1. For anything larger than a small fix, open an issue first so we can agree on the approach.
2. Set up the project with [Getting started](docs/getting-started.md).
3. Make your change on a branch.
4. Run `npm run build`. It checks the types, builds the site and writes every page. There is no automated test suite, so also check by hand what [Getting started](docs/getting-started.md#before-you-open-a-pull-request) lists.
5. Open a pull request that explains what changes and why.

## Conventions

- Every text goes in `src/strings.ts`, in English and French, except short labels that are the same in both.
- Sizes and colours come from the theme in `src/index.css` when it has them.
- Icons come from `lucide-react`. SF Symbols may only be used in apps for Apple's systems.
- Motion respects `prefers-reduced-motion`: without motion, the result shows at once.
- Names, songs and files in the demos are made up. Don't use real people or private data.
- Comments explain why, not what the code does.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org): `feat: …`, `fix: …`, `docs: …`.

## License

By contributing, you agree that your contributions are licensed under the [GNU General Public License v3.0](LICENSE).
