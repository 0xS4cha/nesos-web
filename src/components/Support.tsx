import { useRef } from "react";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { button, Title } from "./ui";

const PLACES = [
  ["GitHub Sponsors", "https://github.com/sponsors/0xS4cha"],
  ["Ko-fi", "https://ko-fi.com/0xS4cha"],
  ["Buy Me a Coffee", "https://buymeacoffee.com/0xS4cha"],
];

export function Support() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  useScene(section, "idle");
  return (
    <section ref={section} id="support" className="px-edge pt-section">
      <Title>{t("supportTitle")}</Title>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <p className="max-w-[44ch] text-lead">{t("supportText")}</p>
        <ul className="flex flex-wrap gap-3">
          {PLACES.map(([name, url]) => <li key={name}><a href={url} className={`${button} bg-pale hover:bg-neutral-300`}>{name}</a></li>)}
        </ul>
      </div>
    </section>
  );
}
