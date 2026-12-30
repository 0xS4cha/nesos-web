import { useEffect, useRef, useState, type ReactNode } from "react";
import window from "../assets/dmg.webp";
import { hasStarted, latest } from "../lib/download";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { Go } from "../lib/router";
import { button } from "./ui";

export function DownloadPage() {
  const { t, lang } = useLang();
  const page = useRef<HTMLDivElement>(null);
  useScene(page, "idle");
  const [isGoing, setGoing] = useState(false);
  useEffect(() => setGoing(hasStarted()), []);
  const size = (latest.size / 1e6).toLocaleString(lang, { maximumFractionDigits: 1 });
  return (
    <div ref={page} className="px-edge pb-section">
      <h1 className="max-w-[12ch] pt-[clamp(8rem,16vw,14rem)] text-[clamp(2.9rem,min(8.6vw,15svh),10rem)] leading-[0.96] tracking-[-0.032em] text-balance">{t("downloadTitle")}</h1>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <p role="status" className="max-w-[44ch] text-lead">{t(isGoing ? "downloadStarted" : "downloadReady").replace("{version}", latest.version).replace("{size}", size)}</p>
        <a href={latest.dmg} onClick={() => setGoing(true)} className={`${button} ${isGoing ? "bg-pale hover:bg-neutral-300" : "bg-black text-white hover:bg-neutral-700"}`}>{t(isGoing ? "downloadAgain" : "downloadNow")}</a>
      </div>
      <ol className="mt-[clamp(4rem,8vw,8rem)] grid gap-[clamp(4.5rem,8vw,8rem)]">
        <Step number={1} title={t("d1")} text={t("d1text")}>
          <img src={window} alt={t("d1alt")} width={1320} height={880} className="w-full rounded-2xl shadow-[0_0_0_1px_rgb(0_0_0/0.1)]" />
        </Step>
        <Step number={2} title={t("d2")} text={t("d2text")} />
        <Step number={3} title={t("d3")} text={t("d3text")} />
      </ol>
      <p className="mt-[clamp(4rem,8vw,8rem)] max-w-[60ch]">
        {t("downloadHelp").split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
          const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part), style = "underline underline-offset-4 hover:no-underline";
          if (!link) return part;
          return link[2] === "#faq" ? <Go key={index} to={{ page: "home" }} hash="faq" className={style}>{link[1]}</Go> : <a key={index} href={link[2]} className={style}>{link[1]}</a>;
        })}
      </p>
    </div>
  );
}

function Step({ number, title, text, children }: { number: number; title: string; text: string; children?: ReactNode }) {
  return (
    <li className="two-columns-reverse items-start gap-y-8">
      <div className={children ? "" : "md:col-span-2"}>
        <h2 className="text-[clamp(1.9rem,3.2vw,3.4rem)] leading-[1.05] tracking-[-0.022em]">{number}. {title}</h2>
        <p className="mt-4 max-w-[46ch]">{text}</p>
      </div>
      {children}
    </li>
  );
}
