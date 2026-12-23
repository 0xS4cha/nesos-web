import { useEffect, useRef, useState, type ReactNode } from "react";
import window from "../assets/dmg.webp";
import { hasStarted, latest } from "../lib/download";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { Go } from "../lib/router";
import { button, Mark } from "./ui";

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
        <Step number={2} title={t("d2")} text={t("d2text")}><Blocked /></Step>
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

/** What macOS shows, in its own words. The button to press is the one that stands out. */
function Blocked() {
  const { t } = useLang();
  const label = "mb-3 text-base font-semibold", press = "rounded-lg bg-[#0a6cff] text-white", other = "rounded-lg bg-black/8";
  return (
    <div className="grid gap-8 rounded-2xl bg-pale p-[clamp(1.25rem,3vw,3rem)] font-[system-ui]">
      <figure>
        <figcaption className={label}>{t("d2first")}</figcaption>
        <div className="mx-auto grid max-w-72 justify-items-center gap-3 rounded-3xl bg-white p-5 text-center shadow-[0_12px_40px_rgb(0_0_0/0.16)]">
          <span className="grid size-14 place-items-center rounded-[14px] bg-[#f6f4ef] shadow-[0_0_0_1px_rgb(0_0_0/0.08)]"><Mark className="w-9 text-[#14121f]" /></span>
          <p className="text-[0.95rem] leading-snug font-bold">{t("d2alert")}</p>
          <p className="text-[0.8rem] leading-snug">{t("d2alertText")}</p>
          <p className={`${press} mt-1 w-full py-1.5 text-[0.85rem] font-medium`}>{t("d2done")}</p>
          <p className={`${other} w-full py-1.5 text-[0.85rem]`}>{t("d2trash")}</p>
        </div>
      </figure>
      <figure>
        <figcaption className={label}>{t("d2then")}</figcaption>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl bg-white p-4 text-[0.95rem] shadow-[0_0_0_1px_rgb(0_0_0/0.08)]">
          <p>{t("d2blocked")}</p>
          <p className={`${press} px-3.5 py-1 text-[0.85rem] font-medium`}>{t("d2open")}</p>
        </div>
      </figure>
    </div>
  );
}
