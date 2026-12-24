import { useRef } from "react";
import { gsap, MOVES, useGSAP } from "../lib/gsap";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { Go } from "../lib/router";
import band from "../widgets.json?band";
import { button, Title } from "./ui";
import { WidgetTile } from "./WidgetTile";

/** Widgets that slide by as the page scrolls. The row also scrolls by hand. */
export function WidgetBand() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null), row = useRef<HTMLDivElement>(null);
  useScene(section, "idle");
  useGSAP(() => {
    gsap.matchMedia().add(MOVES, () => {
      gsap.to(row.current, {
        scrollLeft: () => Math.min(1500, row.current!.scrollWidth - row.current!.clientWidth), ease: "none",
        scrollTrigger: { trigger: row.current, start: "top 85%", end: "bottom 10%", scrub: 0.5, invalidateOnRefresh: true },
      });
    });
  });
  return (
    <section ref={section} id="widgets" className="pt-section">
      <div className="two-columns items-end px-edge"><Title>{t("bandTitle")}</Title><p className="max-w-[38ch] text-lead">{t("bandText")}</p></div>
      <div ref={row} className="mt-10 flex gap-6 overflow-x-auto px-edge py-2 [scrollbar-width:none] md:mt-16">
        {band.map((widget) => <WidgetTile key={widget.id} widget={widget} className="w-[min(26rem,82vw)] shrink-0" />)}
      </div>
      <div className="mt-10 px-edge"><Go to={{ page: "widgets" }} data-hub className={`${button} bg-black text-white hover:bg-neutral-700`}>{t("bandLink")}</Go></div>
    </section>
  );
}
