import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/** The widgets of the home page, in this order. */
const BAND = ["weather", "docker", "todo", "github", "crypto", "world-clocks", "discord", "services"];

// Written by sync-widgets.mjs and sync-releases.mjs.
type List = Record<string, any>[];
const parts: Record<string, (all: List) => unknown> = {
  "widgets.json?names": (all) => all.map(({ id, name }) => ({ id, name })),
  "widgets.json?band": (all) => BAND.map((id) => all.find((widget) => widget.id === id)).filter(Boolean),
  "releases.json?latest": ([{ version, dmg, size }]) => ({ version, dmg, size }),
};

/** `import names from "../widgets.json?names"`: a part of a long list, for the pages that do not show all of it. */
const listParts: Plugin = {
  name: "list-parts",
  enforce: "pre",
  load(id) {
    const part = parts[id.slice(id.lastIndexOf("/") + 1)];
    if (!part) return;
    const file = id.slice(0, id.indexOf("?"));
    this.addWatchFile(file);
    return { code: `export default ${JSON.stringify(part(JSON.parse(readFileSync(file, "utf8"))))};`, moduleType: "js" };
  },
};

// SITE_BASE is the folder the page is served from, such as /nesos/ on GitHub Pages.
export default defineConfig({
  base: process.env.SITE_BASE ?? "/",
  plugins: [listParts, react(), tailwindcss()],
  build: {
    // prerender.mjs reads it to know the files of each page.
    manifest: true,
    // These change less often than the site: a returning visitor keeps them.
    rolldownOptions: { output: { codeSplitting: { groups: [
      { name: "react", test: /node_modules\/(react|react-dom|scheduler)\// },
      { name: "gsap", test: /node_modules\/(@gsap\/react|gsap)\// },
    ] } } },
  },
});
