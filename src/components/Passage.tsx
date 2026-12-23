import { useRef } from "react";
import { gsap, MOVES, useGSAP } from "../lib/gsap";
import { useSite, type Passage as Play } from "../lib/router";

/** Drawn in this order: the black of the island is on top, and starts last. */
const INKS = ["#faa652", "#f58fb8", "#5cadfc", "#000"];
type Ink = { width: number; height: number; drop: number };

/** Draws the transitions between pages. See `Passage` in lib/router.tsx for the kinds. */
export function Passage() {
  const { passage } = useSite();
  const svg = useRef<SVGSVGElement>(null), ball = useRef<HTMLDivElement>(null);
  const isBusy = useRef(false);

  useGSAP((_, contextSafe) => {
    const island = () => document.querySelector("[data-island]")!.getBoundingClientRect();
    const main = () => document.getElementById("main");
    const paths = gsap.utils.toArray<SVGPathElement>("path", svg.current);

    const pour = (swap: () => void) => {
      const inks: Ink[] = INKS.map(() => ({ width: 0, height: 0, drop: 0 }));
      let notch = island();
      const draw = () => {
        const W = innerWidth, H = innerHeight;
        inks.forEach((ink, index) => {
          const width = gsap.utils.interpolate(notch.width, W, ink.width), height = gsap.utils.interpolate(notch.height, H, ink.height);
          const left = (W - width) / 2, right = left + width, round = Math.min(26, height / 2) * (1 - ink.width);
          paths[index].setAttribute("d", `M${left} 0H${right}V${height - round}Q${right} ${height} ${right - round} ${height}Q${W / 2} ${height + ink.drop} ${left + round} ${height}Q${left} ${height} ${left} ${height - round}Z`);
        });
      };
      draw();
      const time = gsap.timeline({ onUpdate: draw, onComplete: () => { isBusy.current = false; gsap.set(svg.current, { autoAlpha: 0 }); } });
      time.set(svg.current, { autoAlpha: 1 }, 0);
      // Down: the shape widens, then grows to the bottom of the screen.
      inks.forEach((ink, index) => {
        const at = index * 0.065;
        time.to(ink, { width: 1, duration: 0.42, ease: "power3.inOut" }, at)
          .to(ink, { height: 1, duration: 0.6, ease: "power3.inOut" }, at + 0.06)
          .to(ink, { drop: innerHeight * 0.38, duration: 0.33, ease: "sine.in" }, at + 0.06)
          .to(ink, { drop: 0, duration: 0.27, ease: "sine.out" }, at + 0.39);
      });
      const [eyes, both] = [svg.current!.querySelector("[data-look]"), svg.current!.querySelectorAll("rect")];
      time.fromTo(both, { scaleY: 0 }, { scaleY: 1, transformOrigin: "50% 50%", duration: 0.24, ease: "back.out(2)" }, 0.6)
        .fromTo(eyes, { x: 0, y: 0 }, { x: 26, duration: 0.22, ease: "power2.inOut" }, 0.8)
        .add(() => { swap(); }, 0.9)
        .to(both, { scaleY: 0.08, duration: 0.07, repeat: 1, yoyo: true }, 1.02)
        .to(eyes, { x: 0, y: -40, duration: 0.2, ease: "power2.in" }, 1.2)
        .to(both, { scaleY: 0, duration: 0.12 }, 1.28)
        .add(() => { notch = island(); }, 1.22);
      time.timeScale(1.25);
      // Up: it returns to the island, whose size may have changed with the page.
      [...inks].reverse().forEach((ink, index) => {
        const at = 1.24 + index * 0.06;
        time.to(ink, { height: 0, duration: 0.58, ease: "power3.inOut", onUpdate: () => { notch = island(); } }, at)
          .to(ink, { width: 0, duration: 0.42, ease: "power3.inOut" }, at + 0.2)
          .to(ink, { drop: -innerHeight * 0.22, duration: 0.28, ease: "sine.in" }, at)
          .to(ink, { drop: 0, duration: 0.3, ease: "sine.out" }, at + 0.28);
      });
    };

    const swallow = (swap: () => void, from: DOMRect) => {
      const unit = Math.max(14, Math.min(20, innerWidth * 0.0125));
      const width = Math.min(40 * (innerWidth < 768 ? 14 : unit), innerWidth - 28);
      gsap.timeline({ onComplete: () => { isBusy.current = false; gsap.set(ball.current, { autoAlpha: 0 }); gsap.set(main(), { clearProps: "opacity" }); } })
        .set(ball.current, { autoAlpha: 1, left: from.left, top: from.top, width: from.width, height: from.height, borderRadius: "0 0 24px 24px" })
        .to(main(), { opacity: 0, duration: 0.22 }, 0.08)
        .to(ball.current, { left: (innerWidth - width) / 2, width, duration: 0.5, ease: "power3.inOut" }, 0)
        .to(ball.current, { top: 0, height: 15 * unit, duration: 0.5, ease: "back.inOut(1.3)" }, 0)
        .add(swap, 0.42)
        .to(main(), { opacity: 1, duration: 0.35 }, 0.55)
        .to(ball.current, { height: 34, duration: 0.4, ease: "power3.in" }, 0.6);
    };

    const cut = (swap: () => void) => {
      gsap.timeline({ onComplete: () => { isBusy.current = false; gsap.set(main(), { clearProps: "opacity" }); } })
        .to(main(), { opacity: 0, duration: 0.16 }).add(swap).to(main(), { opacity: 1, duration: 0.3 });
    };

    const play: Play = (swap, kind, from) => {
      if (isBusy.current) return;
      if (!matchMedia(MOVES).matches) return swap();
      isBusy.current = true;
      if (kind === "swallow" && from) swallow(swap, from);
      else if (kind === "pour") pour(swap);
      else cut(swap);
    };
    passage.current = contextSafe!(play) as Play;
    return () => { passage.current = null; };
  });

  return (
    <div aria-hidden="true">
      <div ref={ball} className="invisible fixed z-[39] bg-black" />
      <svg ref={svg} className="invisible fixed inset-0 z-[60] size-full" data-passage>
        {INKS.map((ink) => <path key={ink} fill={ink} />)}
        <svg x="50%" y="50%" className="overflow-visible"><g data-look fill="#fff"><rect x="-46" y="-42" width="30" height="84" rx="15" /><rect x="16" y="-42" width="30" height="84" rx="15" /></g></svg>
      </svg>
    </div>
  );
}
