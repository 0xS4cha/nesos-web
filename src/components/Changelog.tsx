import { useRef } from "react";
import { latest, type Release } from "../lib/download";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import releases from "../releases.json";
import { DownloadLink, rich } from "./ui";

/** Newest first. */
const versions = releases as Release[];

export function Changelog() {
  const { t, lang } = useLang();
  const page = useRef<HTMLDivElement>(null);
  useScene(page, "idle");
  const day = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-US", { dateStyle: "long", timeZone: "UTC" });
  return (
    <div ref={page} className="px-edge pb-section">
      <h1 className="pt-[clamp(8rem,16vw,14rem)] text-[clamp(2.9rem,min(8.6vw,15svh),10rem)] leading-[0.96] tracking-[-0.032em]">{t("changelogTitle")}</h1>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div className="max-w-[44ch] text-lead"><p>{t("changelogText").replace("{version}", latest.version)}</p><p className="mt-3 text-base text-soft">{t("changelogNote")}</p></div>
        <DownloadLink />
      </div>
      <ol className="mt-[clamp(4rem,8vw,8rem)] grid gap-[clamp(3.5rem,6vw,6rem)]">
        {versions.map((release) => <Version key={release.version} release={release} date={day.format(new Date(release.date))} />)}
      </ol>
    </div>
  );
}

function Version({ release, date }: { release: Release; date: string }) {
  return (
    <li id={`v${release.version}`} className="two-columns-reverse items-start">
      <div className="md:sticky md:top-20">
        <h2 className="text-[clamp(1.9rem,3.2vw,3.4rem)] leading-none tracking-[-0.022em]"><a href={release.page} className="underline-offset-4 hover:underline">{release.version}</a></h2>
        <p className="mt-2 text-base text-soft"><time dateTime={release.date}>{date}</time></p>
      </div>
      {/* The notes are only written in English. */}
      <div lang="en" className="grid max-w-[62ch] gap-7">
        {release.sections.map(({ title, lines }) => (
          <section key={title}>
            {title !== "New" && <h3 className="mb-2.5 font-semibold">{title}</h3>}
            <Notes lines={lines} />
          </section>
        ))}
      </div>
    </li>
  );
}

function Notes({ lines }: { lines: string[] }) {
  return (
    <div role="list" className="grid gap-3">
      {lines.map((line) => (line.startsWith("- ")
        ? <p key={line} role="listitem" className="relative pl-6 before:absolute before:top-[0.62em] before:left-0 before:h-1.5 before:w-3 before:rounded-full before:bg-black">{rich(line.slice(2))}</p>
        : <p key={line} role="listitem" className="text-base text-soft">{rich(line)}</p>))}
    </div>
  );
}
