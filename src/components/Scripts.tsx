import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import { useIsland, useScene } from "../lib/island";
import type { strings } from "../strings";
import { LightButton, Title } from "./ui";

type Text = keyof typeof strings;
const COMMANDS = [
  { id: "notify", line: 'nesos notify "Hello" --icon hand.wave.fill', action: "runNotify" },
  { id: "run", line: 'nesos run --title "Tests" -- swift test', action: "runRun" },
  { id: "ask", line: 'nesos ask "Deploy to production?"', action: "runAsk" },
] as const;

export function Scripts() {
  const { t } = useLang();
  const { hold, onAnswer } = useIsland();
  const section = useRef<HTMLElement>(null), timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [result, setResult] = useState<Text>("runHint");

  const stop = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    onAnswer(null);
    hold(null);
  }, [hold, onAnswer]);
  useScene(section, "idle", () => { stop(); setResult("runHint"); });
  useEffect(() => stop, [stop]);

  const start = (id: (typeof COMMANDS)[number]["id"], button: HTMLButtonElement) => {
    stop();
    const later = (seconds: number, work: () => void) => timers.current.push(setTimeout(work, seconds * 1000));
    hold(id);
    if (id === "notify") {
      setResult("doneNotify");
      later(5, () => hold(null));
    } else if (id === "run") {
      setResult("doingRun");
      later(3, () => { hold("done"); setResult("doneRun"); });
      later(5.5, () => hold(null));
    } else {
      setResult("doingAsk");
      onAnswer((isAllowed) => {
        stop();
        setResult(isAllowed ? "allowed" : "denied");
        button.focus({ preventScroll: true });
      });
    }
  };

  return (
    <section ref={section} id="scripts" className="px-edge pt-section">
      <div className="two-columns items-end"><Title>{t("scriptTitle")}</Title><p className="max-w-[38ch] text-lead">{t("scriptText")}</p></div>
      <div className="mt-10 grid gap-6 rounded-3xl bg-black p-5 text-white md:mt-16 md:p-12">
        {COMMANDS.map(({ id, line, action }) => (
          <div key={id} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <code className="text-[clamp(1rem,1.7vw,1.6rem)] leading-snug font-medium wrap-anywhere">{line}</code>
            <LightButton className="max-md:w-full" data-run={id} onClick={(event) => start(id, event.currentTarget)}>{t(action)}</LightButton>
          </div>
        ))}
      </div>
      <p className="mt-4 min-h-[1.5em] text-base text-soft" aria-live="polite" data-result>{t(result)}</p>
      <p className="mt-6 max-w-[60ch]">{t("widgetText")} <a href="https://github.com/0xS4cha/nesos-widgets" className="underline underline-offset-4 hover:no-underline">{t("widgetLink")}</a></p>
    </section>
  );
}
