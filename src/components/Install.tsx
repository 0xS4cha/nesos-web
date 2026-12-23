import { useRef } from "react";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { Go } from "../lib/router";
import { DownloadLink, Title } from "./ui";

export function Privacy() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  useScene(section, "idle");
  return (
    <section ref={section} className="px-edge pt-section">
      <div className="max-w-[18em] text-large"><Title>{t("privacyTitle")}</Title></div>
      <dl className="mt-10 grid gap-10 md:mt-16">
        {([["p1", "p1text"], ["p2", "p2text"], ["p3", "p3text"]] as const).map(([name, text]) => (
          <div key={name} className="two-columns gap-y-2">
            <dt className="text-[clamp(1.5rem,2.8vw,3rem)] leading-[1.15] font-medium">{t(name)}</dt><dd className="max-w-[42ch]">{t(text)}</dd>
          </div>
        ))}
      </dl>
      <Go to={{ page: "privacy" }} className="mt-10 inline-block py-1.5 underline underline-offset-4 hover:no-underline">{t("privacyMore")}</Go>
    </section>
  );
}

export function Install() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  useScene(section, "idle");
  return (
    <section ref={section} id="install" className="two-columns-reverse items-start gap-y-12 px-edge pt-section">
      <div className="md:sticky md:top-24">
        <Title className="text-[clamp(2.25rem,4vw,4.25rem)] leading-[1.02] tracking-[-0.022em]">{t("installTitle")}</Title>
        <DownloadLink className="mt-8" /><p className="mt-2.5 text-base text-soft">{t("needs")}</p>
      </div>
      <ol className="grid list-decimal gap-10 pl-[1.6em] text-[clamp(1.4rem,2vw,2.1rem)] marker:font-semibold">
        {([["i1", "i1text"], ["i2", "i2text"], ["i3", "i3text"]] as const).map(([name, text]) => (
          <li key={name} className="pl-[0.3em]"><h3 className="leading-tight font-semibold">{t(name)}</h3><p className="mt-2 max-w-[56ch] text-lg">{t(text)}</p></li>
        ))}
      </ol>
    </section>
  );
}
