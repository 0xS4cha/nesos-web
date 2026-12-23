import { useRef } from "react";
import lock from "../assets/lock.webp";
import { gsap, MOVES, useGSAP } from "../lib/gsap";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { Title } from "./ui";

export function LockScreen() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  useScene(section, "idle");
  useGSAP(() => {
    gsap.matchMedia().add(MOVES, () => {
      // At first, only the notch of the picture shows. It opens onto the whole lock screen.
      gsap.fromTo("img", { clipPath: "inset(0% 34% 91.8% 34% round 0px 0px 14px 14px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 24px 24px 24px 24px)", ease: "power1.inOut",
        scrollTrigger: { trigger: section.current, start: "top 35%", end: "bottom bottom", scrub: 0.3 },
      });
    });
  }, { scope: section });
  return (
    <section ref={section} className="mt-section motion-safe:h-[190svh]">
      <div className="flex flex-col justify-center gap-8 px-edge pt-14 pb-6 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
        <img loading="lazy" src={lock} width={1520} height={707} alt={t("lockAlt")} className="mx-auto h-auto w-full rounded-3xl md:w-[min(100%,(100svh-19rem)*2.15)]" />
        <div className="two-columns items-end"><Title className="text-[clamp(2.25rem,min(4.6vw,8svh),5rem)] leading-[1.02] tracking-[-0.022em]">{t("lockTitle")}</Title><p className="max-w-[42ch]">{t("lockText")}</p></div>
      </div>
    </section>
  );
}
