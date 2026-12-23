import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { pages } from "../strings";
import { Title } from "./ui";

const images = import.meta.glob<string>("../assets/*.webp", { eager: true, query: "?url", import: "default" });
const imageOf = (id: string) => images[`../assets/${id}.webp`];

export function Features() {
  const { t, say } = useLang();
  const section = useRef<HTMLElement>(null), tabs = useRef<HTMLDivElement>(null);
  const [chosen, choose] = useState(0);
  useScene(section, "idle");
  const page = pages[chosen];

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    const to = event.key === "Home" ? 0 : event.key === "End" ? pages.length - 1 : step && (chosen + step + pages.length) % pages.length;
    if (to === undefined) return;
    event.preventDefault();
    choose(to);
    tabs.current?.querySelectorAll<HTMLElement>("[role=tab]")[to].focus();
  };

  return (
    <section ref={section} id="features" className="px-edge pt-section">
      <div className="two-columns items-end"><Title>{t("moreTitle")}</Title><p className="max-w-[38ch] text-lead">{t("moreText")}</p></div>
      <div className="two-columns-reverse mt-10 md:mt-20">
        <div ref={tabs} role="tablist" aria-orientation="vertical" aria-label={t("moreTabs")} onKeyDown={onKeyDown} className="flex flex-wrap content-start gap-x-5 md:flex-col md:items-start">
          {pages.map(({ id, name }, index) => (
            <button key={id} type="button" role="tab" id={`tab-${id}`} aria-controls="page" aria-selected={index === chosen} tabIndex={index === chosen ? 0 : -1} onClick={() => choose(index)}
              className="relative min-h-11 py-1 text-left text-[clamp(1.5rem,2.3vw,2.5rem)] leading-tight font-medium text-[#76767a] transition-colors hover:text-black aria-selected:text-black">
              {say(name)}
              {index === chosen && <motion.i layoutId="chosen" className="absolute inset-x-0 bottom-0.5 h-[0.08em] rounded-full bg-black" transition={{ type: "spring", visualDuration: 0.35, bounce: 0.2 }} />}
            </button>
          ))}
        </div>
        <div className="max-md:order-first">
          {/* The captures hang from the top edge, as the island does on a screen. */}
          <div id="page" role="tabpanel" aria-labelledby={`tab-${page.id}`} className="relative aspect-[960/455] overflow-hidden rounded-2xl bg-pale md:rounded-3xl">
            <AnimatePresence initial={false}>
              <motion.img key={page.id} src={imageOf(page.id)} width={960} height={page.height} alt={say(page.alt)} className="absolute top-0 left-[5%] h-auto w-[90%]"
                initial={{ y: "-105%" }} animate={{ y: 0, transition: { type: "spring", visualDuration: 0.5, bounce: 0.18, delay: 0.12 } }} exit={{ y: "-105%", transition: { duration: 0.2, ease: "easeIn" } }} />
            </AnimatePresence>
          </div>
          <p className="mt-4 text-base text-soft md:text-right">{t("moreNote")}</p>
        </div>
      </div>
    </section>
  );
}
