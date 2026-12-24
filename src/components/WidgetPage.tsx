import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useLang } from "../lib/i18n";
import { isMac } from "../lib/download";
import { useScene, useWidgetScene } from "../lib/island";
import { Go } from "../lib/router";
import { codeOf, widgetOf, widgets } from "../lib/catalogue";
import { act, tell } from "../lib/widgets";
import { button, GetNesos } from "./ui";
import { WidgetTile } from "./WidgetTile";

export function WidgetPage({ id }: { id: string }) {
  const { t, say, lang } = useLang();
  const widget = widgetOf(id)!;
  const section = useRef<HTMLElement>(null), facts = useRef<HTMLElement>(null);
  useScene(facts, "idle");
  const sample = widget.examples[lang === "en" ? 0 : 1];
  const [content, setContent] = useState(sample);
  useEffect(() => {
    setContent(id === "world-clocks" ? tell(sample, lang) : sample);
    if (id !== "world-clocks") return;
    const tick = setInterval(() => setContent(tell(sample, lang)), 5000);
    return () => clearInterval(tick);
  }, [id, sample, lang]);
  const press = useCallback((action: string, typed: string) => setContent((now) => act(id, now, action, typed, lang)), [id, lang]);
  const canAct = id === "todo" || id === "docker";
  useWidgetScene(section, useMemo(() => ({ key: id, content, act: canAct ? press : undefined }), [id, content, canAct, press]));

  // The app only runs on a Mac: elsewhere, the button leads to the page about it.
  const [canAdd, setCanAdd] = useState(true);
  useEffect(() => setCanAdd(isMac()), []);

  const place = widgets.indexOf(widget);
  const next = [1, 2, 3].map((step) => widgets[(place + step) % widgets.length]);
  const hint = id === "todo" ? "detailTry" : id === "docker" ? "detailTryDocker" : id === "world-clocks" ? "detailClocks" : "detailSample";

  return (
    <>
      <section ref={section} className="grid min-h-[88svh] content-end justify-items-start px-edge pt-[calc(clamp(14px,1.25vw,20px)*19+2rem)] pb-8">
        <Go to={{ page: "widgets" }} hash="gallery" className="inline-block py-1.5 underline underline-offset-4 hover:no-underline">{t("detailBack")}</Go>
        <h1 className="mt-3 text-[clamp(2.9rem,min(8.6vw,15svh),10rem)] leading-[0.96] tracking-[-0.032em] text-balance">{say(widget.name)}</h1>
        <div className="mt-8 flex w-full flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div className="max-w-[44ch] text-lead"><p>{say(widget.description)}</p><p className="mt-3 text-base text-soft">{t(hint)}</p></div>
          <div>
            <div className="flex flex-wrap gap-3">
              {canAdd
                ? <a href={`nesos://widget/${id}`} className={`${button} bg-black text-white hover:bg-neutral-700`}>{t("detailAdd")}</a>
                : <GetNesos className={`${button} bg-black text-white hover:bg-neutral-700`}>{t("getNesos")}</GetNesos>}
              <a href={codeOf(id)} className={`${button} bg-pale hover:bg-neutral-300`}>{t("detailCode")}</a>
            </div>
            {canAdd && <p className="mt-3 max-w-[36ch] text-base text-soft">{t("detailAddNote")} <GetNesos className="underline underline-offset-4 hover:no-underline">{t("getNesos")}</GetNesos></p>}
          </div>
        </div>
      </section>
      <section ref={facts} className="px-edge pt-[clamp(4rem,8vw,8rem)]">
        <dl className="grid gap-10">
          <Fact name={t("detailInstall")}>{t("detailInstallText").replace("{name}", say(widget.name))}</Fact>
          <Fact name={t("detailContacts")}>{widget.contacts.length ? <Names of={widget.contacts} /> : t("detailNoContacts")}</Fact>
          <Fact name={t("detailNeeds")}><Names of={widget.requires} /></Fact>
          <Fact name={t("detailOptions")}>
            {widget.options.length ? <ul>{widget.options.map(({ title, type }) => <li key={title[0]}>{say(title)}{type === "secret" && <span className="text-soft">, {t("detailSecret")}</span>}</li>)}</ul> : t("detailNoOptions")}
          </Fact>
          <Fact name={t("detailAuthor")}><a href={`https://github.com/${widget.author}`} className="underline underline-offset-4 hover:no-underline">{widget.author}</a><br />{t("detailLines").replace("{count}", String(widget.lines))}</Fact>
        </dl>
      </section>
      <NextOnes title={t("detailNext")}>{next.map((other) => <WidgetTile key={other.id} widget={other} />)}</NextOnes>
    </>
  );
}

function Fact({ name, children }: { name: string; children: ReactNode }) {
  return <div className="two-columns gap-y-2"><dt className="text-[clamp(1.5rem,2.8vw,3rem)] leading-[1.15] font-medium">{name}</dt><dd className="max-w-[42ch]">{children}</dd></div>;
}

function Names({ of }: { of: string[] }) {
  return <span className="flex flex-wrap gap-x-4 gap-y-1">{of.map((name) => <code key={name} className="font-mono text-base">{name}</code>)}</span>;
}

function NextOnes({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="px-edge py-section">
      <h2 className="text-[clamp(2.25rem,4vw,4.25rem)] leading-[1.02] tracking-[-0.022em]">{title}</h2>
      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3">{children}</div>
    </section>
  );
}
