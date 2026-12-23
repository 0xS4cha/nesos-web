import { useRef } from "react";
import { gsap, MOVES, useGSAP } from "../lib/gsap";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { DownloadLink } from "./ui";

export function Hero() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  useScene(section, "player");
  useGSAP(() => {
    // The title scrolls faster than the page and goes under the island.
    gsap.matchMedia().add(MOVES, () => {
      gsap.to("h1", { yPercent: -45, ease: "none", scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true } });
    });
  }, { scope: section });
  return (
    <section ref={section} id="top" className="grid min-h-svh content-end items-end gap-x-12 gap-y-8 px-edge pt-76 pb-edge md:grid-cols-[1fr_auto] md:content-stretch md:grid-rows-[1fr_auto] md:pt-[calc(clamp(14px,1.25vw,20px)*14+2.5rem)]">
      <h1 className="text-giant max-md:text-[min(15.5vw,6rem)] md:col-span-2">{t("heroTitle")}</h1>
      <p className="max-w-[41ch] text-lead text-pretty">{t("heroText")}</p>
      <div className="md:text-right"><DownloadLink /><p className="mt-2.5 text-base text-soft">{t("needs")}</p></div>
    </section>
  );
}
