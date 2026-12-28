import { useRef } from "react";
import { guides, type GuideId } from "../guide-names";
import { contents, type Table } from "../guides";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { Go } from "../lib/router";
import { DownloadLink, rich } from "./ui";

const heading = "text-[clamp(2.25rem,4vw,4.25rem)] leading-[1.02] tracking-[-0.022em]";

/** A page that answers one question, for people who do not know Nesos yet. */
export function GuidePage({ id }: { id: GuideId }) {
  const { t, say } = useLang();
  const intro = useRef<HTMLElement>(null), rest = useRef<HTMLDivElement>(null);
  const guide = contents[id];
  useScene(intro, guide.scene);
  // Closed, the island leaves the text free to read.
  useScene(rest, "idle");
  return (
    <div className="px-edge pb-section">
      <header ref={intro}>
        <h1 className="max-w-[16ch] pt-[clamp(15rem,20vw,20rem)] text-[clamp(2.6rem,min(7vw,13svh),8rem)] leading-[0.98] tracking-[-0.03em] text-balance">{say(guide.heading)}</h1>
        <p className="mt-8 max-w-[52ch] text-lead">{say(guide.lead)}</p>
        <DownloadLink className="mt-10" />
        <p className="mt-2.5 text-base text-soft">{t("needs")}</p>
      </header>
      <div ref={rest}>
        {guide.sections.map(({ title, text, table }) => (
          <section key={title[0]} className="pt-[clamp(4rem,7vw,7rem)]">
            <h2 className={`max-w-[24ch] ${heading}`}>{say(title)}</h2>
            {text.map((paragraph) => <p key={paragraph[0]} className="mt-5 max-w-[62ch]">{rich(say(paragraph))}</p>)}
            {table && <Comparison table={table} label={say(title)} />}
          </section>
        ))}
        <nav aria-labelledby="more" className="pt-section">
          <h2 id="more" className={heading}>{t("guideMore")}</h2>
          <ul className="mt-8 grid gap-3">
            {guides.filter((other) => other.id !== id).map((other) => (
              <li key={other.id}><Go to={{ page: "guide", id: other.id }} className="text-lead underline underline-offset-4 hover:no-underline">{say(other.name)}</Go></li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

function Comparison({ table, label }: { table: Table; label: string }) {
  const { t, say } = useLang();
  return (
    <>
      {/* On a phone the table scrolls sideways, also from the keyboard. */}
      <div role="region" aria-label={label} tabIndex={0} className="mt-10 overflow-x-auto">
        <table className="w-full min-w-3xl border-collapse text-left text-base">
          <thead><tr>{table.head.map((cell, index) => <th key={index} scope="col" className="border-b-2 py-3 pr-6 align-bottom font-semibold">{say(cell)}</th>)}</tr></thead>
          <tbody>
            {table.rows.map(([name, ...cells]) => (
              <tr key={name[0]} className="border-b border-black/15">
                <th scope="row" className="py-3.5 pr-6 align-top font-semibold">{say(name)}</th>
                {cells.map((cell, index) => <td key={index} className="max-w-64 py-3.5 pr-6 align-top">{say(cell)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-base text-soft">{t("guideChecked")}</p>
    </>
  );
}
