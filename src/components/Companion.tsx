import { useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { Go } from "../lib/router";
import { colors, type ColorName } from "../strings";
import { Blob, type Friend } from "./Blob";
import { Title } from "./ui";

export type CompanionProps = { friend: Friend; name: string; onName: (name: string) => void; onColor: (color: ColorName) => void };
const limit = (value: number) => Math.max(-1, Math.min(1, value));

/** Makes the eyes of the companion in `figure` follow the pointer. */
export function useGaze(figure: RefObject<HTMLElement | null>) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const gazeX = useSpring(x, { stiffness: 160, damping: 20 }), gazeY = useSpring(y, { stiffness: 160, damping: 20 });
  useEffect(() => {
    const look = ({ clientX, clientY, pointerType }: PointerEvent) => {
      if (pointerType === "touch" || !figure.current) return;
      const box = figure.current.getBoundingClientRect();
      x.set(limit((clientX - box.x - box.width / 2) / 400));
      y.set(limit((clientY - box.y - box.height / 2) / 300));
    };
    addEventListener("pointermove", look, { passive: true });
    return () => removeEventListener("pointermove", look);
  }, [figure, x, y]);
  return { gazeX, gazeY };
}

export function Companion({ friend, name, onName, onColor }: CompanionProps) {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null), figure = useRef<HTMLDivElement>(null);
  useScene(section, "companion");
  const { gazeX, gazeY } = useGaze(figure);

  return (
    <section ref={section} id="companion" className="grid items-center gap-x-gutter gap-y-12 px-edge pt-section md:grid-cols-2">
      <div ref={figure}><Blob friend={friend} gazeX={gazeX} gazeY={gazeY} label={t("blobAlt")} className="block max-h-[70svh] w-full max-md:max-w-68" /></div>
      <div>
        <Title>{t("friendTitle")}</Title>
        <p className="mt-6 max-w-[38ch] text-lead">{t("friendText")}</p>
        <CompanionForm friend={friend} name={name} onName={onName} onColor={onColor} />
        <Go to={{ page: "companion" }} className="mt-8 inline-block py-1 underline underline-offset-4 hover:no-underline">{t("makerLink")}</Go>
      </div>
    </section>
  );
}

export function CompanionForm({ friend, name, onName, onColor }: CompanionProps) {
  const { t } = useLang();
  return (
    <form className="mt-10 max-w-120" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="name" className="mb-1.5 block font-semibold">{t("friendName")}</label>
      <input id="name" value={name} maxLength={16} autoComplete="off" spellCheck={false} onChange={(event) => onName(event.target.value)} className="w-full rounded-2xl bg-pale px-4.5 py-3 text-2xl font-medium" />
      <fieldset className="mt-6">
        <legend className="mb-2.5 font-semibold">{t("friendColor")}</legend>
        <div className="flex flex-wrap gap-3">
          {(Object.keys(colors) as ColorName[]).map((color) => (
            <label key={color} style={{ background: colors[color] }}
              className="relative size-11 cursor-pointer rounded-full transition-shadow has-checked:shadow-[0_0_0_3px_#fff,0_0_0_6px_#000] has-focus-visible:outline-3 has-focus-visible:outline-offset-8 has-focus-visible:outline-focus">
              <input type="radio" name="color" value={color} checked={friend.color === color} onChange={() => onColor(color)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
              <span className="sr-only">{t(color)}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </form>
  );
}
