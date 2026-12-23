import { useLang } from "../lib/i18n";
import { Go } from "../lib/router";
import type { Widget } from "../lib/widgets";
import { WidgetFace } from "./WidgetFace";

/** A widget hanging from the top of its tile. The island swallows it when it is chosen. */
export function WidgetTile({ widget, className = "" }: { widget: Widget; className?: string }) {
  const { lang, say } = useLang();
  return (
    <Go to={{ page: "widget", id: widget.id }} swallows="[data-face]" data-widget={widget.id} className={`group block rounded-3xl ${className}`}>
      <div className="h-60 overflow-hidden rounded-3xl bg-pale px-[6%]" aria-hidden="true">
        <div data-face style={{ "--spacing": "0.25em" } as React.CSSProperties} className="-translate-y-3 rounded-b-[24px] bg-black px-4 pt-7 pb-4 text-[13px] transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none">
          <WidgetFace content={widget.examples[lang === "en" ? 0 : 1]} name={say(widget.name)} rows={4} />
        </div>
      </div>
      <h3 className="mt-4 text-xl font-semibold underline-offset-4 group-hover:underline">{say(widget.name)}</h3>
      <p className="mt-1 max-w-[40ch] text-base text-soft">{say(widget.description)}</p>
    </Go>
  );
}
