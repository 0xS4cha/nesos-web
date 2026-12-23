// npm run widgets: copies the catalogue of github.com/0xS4cha/nesos-widgets, with its sample data, to src/widgets.json.
import { writeFileSync } from "node:fs";

const source = "https://raw.githubusercontent.com/0xS4cha/nesos-widgets/main/";
const get = async (path) => {
  const response = await fetch(source + path);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.text();
};
const text = (value) => (typeof value === "string" ? [value, value] : [value.en, value.fr ?? value.en]);

const { widgets } = JSON.parse(await get("index.json"));
const catalogue = await Promise.all(widgets.map(async (widget) => {
  const folder = `widgets/${widget.id}/`;
  const [script, en, fr] = await Promise.all([get(`${folder}${widget.id}.sh`), get(`${folder}example.json`), get(`${folder}example.fr.json`).catch(() => null)]);
  const french = widget.translations?.fr ?? {};
  return {
    id: widget.id, author: widget.author, category: widget.category, requires: widget.requires, contacts: widget.contacts,
    name: [widget.name, french.name ?? widget.name], description: [widget.description, french.description ?? widget.description],
    options: (widget.options ?? []).map(({ type, title }) => ({ type, title: text(title) })),
    lines: script.trimEnd().split("\n").length, examples: [JSON.parse(en), JSON.parse(fr ?? en)],
  };
}));
writeFileSync(new URL("src/widgets.json", import.meta.url), JSON.stringify(catalogue, null, 1) + "\n");
console.log(`Wrote ${catalogue.length} widgets`);
