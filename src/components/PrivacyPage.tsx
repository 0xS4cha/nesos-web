import { useRef } from "react";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { kept, leaves, permissions, type Fact } from "../privacy";
import { rich } from "./ui";

export function PrivacyPage() {
  const { t } = useLang();
  const page = useRef<HTMLDivElement>(null);
  useScene(page, "idle");
  return (
    <div ref={page} className="px-edge pb-section">
      <h1 className="max-w-[14ch] pt-[clamp(8rem,16vw,14rem)] text-[clamp(2.9rem,min(8.6vw,15svh),10rem)] leading-[0.96] tracking-[-0.032em] text-balance">{t("privacyPageHeading")}</h1>
      <p className="mt-8 max-w-[48ch] text-lead">{t("privacyPageLead")}</p>
      <Facts title={t("leavesTitle")} intro={t("leavesIntro")} facts={leaves} />
      <Facts title={t("permissionsTitle")} intro={t("permissionsIntro")} facts={permissions} />
      <Facts title={t("keptTitle")} intro={t("keptIntro")} facts={kept} />
      <section className="pt-section">
        <h2 className={heading}>{t("checkTitle")}</h2>
        <p className="mt-5 max-w-[60ch]">{rich(t("checkText"))}</p>
      </section>
    </div>
  );
}

const heading = "text-[clamp(2.25rem,4vw,4.25rem)] leading-[1.02] tracking-[-0.022em]";

function Facts({ title, intro, facts }: { title: string; intro: string; facts: Fact[] }) {
  const { say } = useLang();
  return (
    <section className="pt-section">
      <h2 className={heading}>{title}</h2>
      <p className="mt-5 max-w-[60ch] text-soft">{intro}</p>
      <dl className="mt-12 grid gap-10">
        {facts.map(({ name, when, text }) => (
          <div key={name[0]} className="two-columns-reverse gap-y-2">
            <dt><span className="block text-[clamp(1.4rem,2vw,2.1rem)] leading-tight font-semibold">{say(name)}</span><span className="mt-1.5 block text-base text-soft">{say(when)}</span></dt>
            <dd className="max-w-[60ch]">{rich(say(text))}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
