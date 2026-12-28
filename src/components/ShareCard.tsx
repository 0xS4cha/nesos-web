import { useLang } from "../lib/i18n";
import type { Widget } from "../lib/widgets";
import type { ColorName } from "../strings";
import { Blob } from "./Blob";
import { Mark } from "./ui";
import { WidgetFace } from "./WidgetFace";

/** The picture that chats and social networks show for a widget, 1200 by 630. share.mjs takes it. */
export function ShareCard({ widget }: { widget: Widget }) {
  const { lang, say } = useLang();
  const name = say(widget.name);
  return (
    <div className="relative h-[630px] w-[1200px] overflow-hidden bg-white">
      <p className="absolute top-5 left-5 flex items-center gap-2 text-[25px] font-bold"><Mark className="w-8" />Nesos</p>
      <div style={{ "--spacing": "0.25em" } as React.CSSProperties} className="absolute top-0 left-1/2 w-[620px] -translate-x-1/2 rounded-b-[34px] bg-black px-7 pt-9 pb-6 text-[16px]">
        <i className="absolute top-0 right-full size-[10px] bg-[radial-gradient(circle_at_0_100%,transparent_9.5px,#000_10px)]" />
        <i className="absolute top-0 left-full size-[10px] bg-[radial-gradient(circle_at_100%_100%,transparent_9.5px,#000_10px)]" />
        <WidgetFace content={widget.examples[lang === "en" ? 0 : 1]} name={name} rows={4} />
      </div>
      <div className="absolute inset-x-[60px] bottom-[52px]">
        <p className={`${name.length > 18 ? "text-[84px]" : "text-[108px]"} leading-none font-medium tracking-[-0.03em]`}>{name}</p>
        <p className="mt-5 max-w-[34em] text-[30px] leading-[1.3] text-balance text-soft">{say(widget.description)}</p>
      </div>
    </div>
  );
}

const FAMILY: [string, ColorName][] = [["Zoe", "pink"], ["Milo", "blue"], ["Ploc", "violet"], ["Ada", "green"], ["Hugo", "orange"]];

/** The same for the page that makes a companion. */
export function CompanionCard() {
  const { t } = useLang();
  return (
    <div className="relative h-[630px] w-[1200px] overflow-hidden bg-white">
      <p className="absolute top-5 left-5 flex items-center gap-2 text-[25px] font-bold"><Mark className="w-8" />Nesos</p>
      <div className="absolute inset-x-[60px] top-[110px] flex justify-between">
        {FAMILY.map(([name, color]) => <Blob key={name} friend={{ name, color }} className="w-[200px]" />)}
      </div>
      <div className="absolute inset-x-[60px] bottom-[52px]">
        <p className="text-[92px] leading-none font-medium tracking-[-0.03em]">{t("makerCard")}</p>
        <p className="mt-5 text-[30px] leading-[1.3] text-soft">{t("makerCardText")}</p>
      </div>
    </div>
  );
}
