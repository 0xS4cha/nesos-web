import { useRef } from "react";
import { gsap, MOVES, useGSAP } from "../lib/gsap";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { guides } from "../guide-names";
import { Go } from "../lib/router";
import { DownloadLink, REPO, Title } from "./ui";

export function End() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  useScene(section, "idle");
  useGSAP(() => {
    // The companion of the logo drops from the bar, then opens its eyes.
    gsap.matchMedia().add(MOVES, () => {
      gsap.timeline({ scrollTrigger: { trigger: section.current, start: "top 60%", toggleActions: "play none none reverse" } })
        .from("[data-drop]", { y: -330, scale: 0.3, transformOrigin: "50% 50%", duration: 0.9, ease: "back.out(1.6)" })
        .from("[data-eyes]", { scaleY: 0.05, transformOrigin: "50% 50%", duration: 0.35, ease: "power2.out" }, "-=0.35");
    });
  }, { scope: section });
  return (
    <section ref={section} className="two-columns-reverse items-center gap-y-12 px-edge py-[clamp(8rem,14vw,14rem)]">
      <svg viewBox="196 246 632 522" className="w-full max-w-56 overflow-visible md:max-w-96" aria-hidden="true">
        <g data-drop><ellipse cx="614" cy="592" rx="190" ry="176" /><g fill="#fff" data-eyes><rect x="507" y="488" width="66" height="122" rx="33" /><rect x="619" y="488" width="66" height="122" rx="33" /></g></g>
        <rect x="196" y="246" width="632" height="136" rx="68" />
      </svg>
      <div><Title className="text-huge">{t("endTitle")}</Title><DownloadLink className="mt-10" /></div>
    </section>
  );
}

export function Footer() {
  const { t, say } = useLang();
  const link = "py-1 underline underline-offset-4 hover:no-underline";
  return (
    <footer className="flex flex-wrap justify-between gap-x-16 gap-y-6 px-edge pb-12 text-base">
      <nav aria-label={t("links")} className="flex flex-wrap gap-x-6 gap-y-2">
        <a className={link} href={REPO}>{t("source")}</a>
        <a className={link} href={`${REPO}/blob/main/docs/features.md`}>{t("docs")}</a>
        <Go className={link} to={{ page: "widgets" }}>Widgets</Go>
        <Go className={link} to={{ page: "changelog" }}>{t("navChangelog")}</Go>
        <Go className={link} to={{ page: "privacy" }}>{t("navPrivacy")}</Go>
        <Go className={link} to={{ page: "home" }} hash="support">{t("support")}</Go>
        <a className={link} href={`${REPO}/issues/new/choose`}>{t("report")}</a>
      </nav>
      <nav aria-label={t("guides")} className="flex flex-wrap gap-x-6 gap-y-2">
        <Go className={link} to={{ page: "companion" }}>{t("makerNav")}</Go>
        {guides.map(({ id, name }) => <Go key={id} className={link} to={{ page: "guide", id }}>{say(name)}</Go>)}
      </nav>
      <p className="max-w-[62ch] text-soft">{t("legal")}</p>
    </footer>
  );
}
