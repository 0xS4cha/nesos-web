import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ScrollTrigger } from "../lib/gsap";
import { useLang } from "../lib/i18n";
import { useIsland, useScene, useWidgetScene } from "../lib/island";
import { widgetOf, widgets } from "../lib/catalogue";
import { read, tell, type WidgetContent } from "../lib/widgets";
import type { strings } from "../strings";
import { button, Title } from "./ui";
import { WidgetTile } from "./WidgetTile";

const HUB = "https://github.com/0xS4cha/nesos-widgets";
const TOUR = ["weather", "todo", "github", "world-clocks", "crypto", "docker"];

export function HubPage() {
  return <><Opening /><Gallery /><Trust /><Playground /><Share /></>;
}

function Opening() {
  const { t, lang, say } = useLang();
  const section = useRef<HTMLElement>(null);
  const [turn, setTurn] = useState(0);
  const widget = widgetOf(TOUR[turn % TOUR.length])!;
  const scene = useMemo(() => {
    const sample = widget.examples[lang === "en" ? 0 : 1];
    return { key: widget.id, content: widget.id === "world-clocks" ? tell(sample, lang) : sample };
  }, [widget, lang]);
  const isActive = useWidgetScene(section, scene);

  // Shows each widget once, then stops, so that nothing keeps moving next to the text.
  useEffect(() => {
    if (!isActive || turn >= TOUR.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = setTimeout(() => {
      const isPointed = document.querySelector("[data-island]:hover, [data-island]:focus-within");
      if (!isPointed && !document.hidden) setTurn(turn + 1);
    }, 3200);
    return () => clearTimeout(next);
  }, [isActive, turn]);

  return (
    <section ref={section} className="grid min-h-svh content-end gap-8 px-edge pt-[calc(clamp(14px,1.25vw,20px)*17+2.5rem)] pb-edge">
      <h1 className="max-w-[12ch] text-[clamp(2.9rem,min(8.6vw,15svh),10rem)] leading-[0.96] tracking-[-0.032em]">{t("hubTitle")}</h1>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <p className="max-w-[44ch] text-lead">{t("hubText").replace("{count}", String(widgets.length))}</p>
        <div className="flex flex-wrap gap-3">
          <a href="#gallery" className={`${button} bg-black text-white hover:bg-neutral-700`}>{t("hubBrowse")}</a>
          <a href="#write" className={`${button} bg-pale hover:bg-neutral-300`}>{t("hubWrite")}</a>
        </div>
      </div>
      <p className="text-base text-soft">{t("hubSample").replace("{name}", say(widget.name))}</p>
    </section>
  );
}

function Gallery() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  const [category, setCategory] = useState("All");
  useScene(section, "idle");
  const categories = ["All", ...new Set(widgets.map((widget) => widget.category))];
  const shown = widgets.filter((widget) => category === "All" || widget.category === category);
  useEffect(() => {
    const settled = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => clearTimeout(settled);
  }, [category]);
  return (
    <section ref={section} id="gallery" className="px-edge pt-section">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <Title>{t("galleryTitle")}</Title>
        <div role="group" aria-label={t("galleryFilter")} className="flex flex-wrap gap-1.5">
          {categories.map((name) => (
            <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)} className="relative min-h-11 rounded-full px-4 font-medium transition-colors hover:bg-pale aria-pressed:text-white">
              {name === category && <motion.i layoutId="category" className="absolute inset-0 rounded-full bg-black" transition={{ type: "spring", visualDuration: 0.35, bounce: 0.2 }} />}
              <span className="relative">{name in CATEGORIES ? t(CATEGORIES[name as keyof typeof CATEGORIES]) : name}</span>
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:mt-14 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((widget) => (
            <motion.li key={widget.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ type: "spring", visualDuration: 0.4, bounce: 0.12 }}>
              <WidgetTile widget={widget} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p className="mt-8 text-base text-soft">{t("galleryNote")}</p>
    </section>
  );
}
const CATEGORIES = { All: "All", Everyday: "Everyday", Developer: "Developer", System: "System", Home: "Home", Media: "Media", Other: "Other" } as const satisfies Record<string, keyof typeof strings>;

function Trust() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  useScene(section, "idle");
  return (
    <section ref={section} className="px-edge pt-section">
      <Title>{t("trustTitle")}</Title>
      <dl className="mt-10 grid gap-10 md:mt-16">
        {([["trust1", "trust1text"], ["trust2", "trust2text"], ["trust3", "trust3text"]] as const).map(([name, text]) => (
          <div key={name} className="two-columns gap-y-2"><dt className="text-[clamp(1.5rem,2.8vw,3rem)] leading-[1.15] font-medium">{t(name)}</dt><dd className="max-w-[42ch]">{t(text)}</dd></div>
        ))}
      </dl>
      <p className="mt-12 max-w-[60ch] font-semibold">{t("trustNote")}</p>
    </section>
  );
}

/** Starting points, in English and French. */
const STARTS: { id: string; name: keyof typeof strings; content: [WidgetContent, WidgetContent] }[] = [
  { id: "value", name: "writeValue", content: [{ title: "Coffee", icon: "cup.and.saucer.fill", color: "orange", value: 3, caption: "cups today" }, { title: "Café", icon: "cup.and.saucer.fill", color: "orange", value: 3, caption: "tasses aujourd'hui" }] },
  { id: "chart", name: "writeChart", content: [{ title: "Steps", icon: "heart.fill", color: "pink", value: "8,240", caption: "today", chart: [4100, 6200, 5300, 7900, 6400, 9100, 8240] }, { title: "Pas", icon: "heart.fill", color: "pink", value: "8 240", caption: "aujourd'hui", chart: [4100, 6200, 5300, 7900, 6400, 9100, 8240] }] },
  { id: "rows", name: "writeRows", content: [{ title: "Plants to water", icon: "leaf.fill", color: "green", rows: [{ label: "Basil", value: "today", color: "orange" }, { label: "Monstera", value: "Friday" }, { label: "Cactus", value: "in 3 weeks" }] }, { title: "Plantes à arroser", icon: "leaf.fill", color: "green", rows: [{ label: "Basilic", value: "aujourd'hui", color: "orange" }, { label: "Monstera", value: "vendredi" }, { label: "Cactus", value: "dans 3 semaines" }] }] },
  { id: "gauge", name: "writeGauge", content: [{ title: "Reading", icon: "book", color: "cyan", value: "62 %", caption: "of the book", progress: 0.62 }, { title: "Lecture", icon: "book", color: "cyan", value: "62 %", caption: "du livre", progress: 0.62 }] },
];
const print = (content: WidgetContent) => JSON.stringify(content, null, 2).replace(/\[\s+([\d,\s]+?)\s+\]/g, (_, list: string) => `[${list.replace(/\s+/g, " ")}]`).replace(/\{\s+("label"[^}]*?)\s+\}/g, (_, row: string) => `{ ${row.replace(/\s*\n\s*/g, " ")} }`);

function Playground() {
  const { t, lang } = useLang();
  const section = useRef<HTMLElement>(null), editor = useRef<HTMLDivElement>(null);
  const side = lang === "en" ? 0 : 1;
  const [start, setStart] = useState(STARTS[1]), [typed, setTyped] = useState<string | null>(null);
  const source = typed ?? print(start.content[side]);
  const result = useMemo(() => read(source), [source]);
  const [last, setLast] = useState<WidgetContent>(start.content[side]);
  useEffect(() => { if ("content" in result) setLast(result.content); }, [result]);
  const scene = useMemo(() => ({ key: `write-${start.id}`, content: last }), [start, last]);
  useScene(section, "idle");
  useWidgetScene(editor, scene);
  return (
    <>
    <section ref={section} id="write" className="px-edge pt-section">
      <div className="two-columns items-end"><Title>{t("writeTitle")}</Title><p className="max-w-[38ch] text-lead">{t("writeText")}</p></div>
    </section>
    {/* The island opens in the space left above the editor. */}
    <div ref={editor} className="px-edge pt-[calc(clamp(14px,1.25vw,20px)*15+1rem)]">
      <div className="grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="order-2 lg:order-1">
          <label htmlFor="source" className="mb-2 block font-semibold">{t("writeLabel")}</label>
          <textarea id="source" value={source} onChange={(event) => setTyped(event.target.value)} spellCheck={false} autoCapitalize="off" autoComplete="off" rows={11} aria-invalid={"error" in result} aria-describedby="verdict"
            className="block w-full resize-y rounded-3xl bg-black p-5 font-mono text-[max(1rem,min(1.25vw,1.2rem))] leading-relaxed text-white md:p-8" />
          <p id="verdict" role="status" className={`mt-3 min-h-[1.5em] text-base ${"error" in result ? "text-[#b3261e]" : "text-soft"}`}>{"error" in result ? `${t("writeBad")} ${result.error}` : t("writeGood")}</p>
          <a href="https://github.com/0xS4cha/nesos/blob/main/docs/widgets.md#keys" className="mt-3 inline-block underline underline-offset-4 hover:no-underline">{t("writeKeys")}</a>
        </div>
        <fieldset className="order-1 lg:order-2 lg:w-52">
          <legend className="mb-2 font-semibold">{t("writeStart")}</legend>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {STARTS.map((item) => (
              <button key={item.id} type="button" aria-pressed={item === start && typed === null} onClick={() => { setStart(item); setTyped(null); }} data-start={item.id}
                className="min-h-11 rounded-full bg-pale px-5 text-left font-medium transition hover:bg-neutral-300 active:scale-97 aria-pressed:bg-black aria-pressed:text-white">{t(item.name)}</button>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
    </>
  );
}

function Share() {
  const { t } = useLang();
  const { setScene } = useIsland();
  const section = useRef<HTMLElement>(null);
  useScene(section, "idle", () => setScene("idle"));
  return (
    <section ref={section} id="share" className="two-columns-reverse items-start gap-y-12 px-edge py-section">
      <div className="md:sticky md:top-24">
        <Title className="text-[clamp(2.25rem,4vw,4.25rem)] leading-[1.02] tracking-[-0.022em]">{t("shareTitle")}</Title>
        <a href={`${HUB}#propose-one`} className={`${button} mt-8 bg-black text-white hover:bg-neutral-700`}>{t("shareLink")}</a>
      </div>
      <ol className="grid list-decimal gap-10 pl-[1.6em] text-[clamp(1.4rem,2vw,2.1rem)] marker:font-semibold">
        {([["share1", "share1text"], ["share2", "share2text"], ["share3", "share3text"]] as const).map(([name, text]) => (
          <li key={name} className="pl-[0.3em]"><h3 className="leading-tight font-semibold">{t(name)}</h3><p className="mt-2 max-w-[56ch] text-lg">{t(text)}</p></li>
        ))}
      </ol>
    </section>
  );
}
