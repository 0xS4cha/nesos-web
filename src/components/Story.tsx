import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger, useGSAP } from "../lib/gsap";
import { useLang } from "../lib/i18n";
import { useIsland } from "../lib/island";
import type { strings } from "../strings";

type Text = keyof typeof strings;
const STEPS = [
  { scene: "player", name: "stepMusic", title: "musicTitle", text: "musicText", hint: "musicTry" },
  { scene: "call", name: "stepCall", title: "callTitle", text: "callText", hint: "callTry" },
  { scene: "timer", name: "stepTimer", title: "timerTitle", text: "timerText", hint: "timerTry" },
  { scene: "file", name: "stepFile", title: "fileTitle", text: "fileText", hint: "fileTry" },
  { scene: "event", name: "stepEvent", title: "eventTitle", text: "eventText", hint: "eventTry" },
] as const satisfies readonly { scene: string; name: Text; title: Text; text: Text; hint: Text }[];

/** The screen stays, the island and the words change as the page scrolls. */
export function Story() {
  const { t } = useLang();
  const { setScene } = useIsland();
  const section = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0), [isActive, setActive] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  useGSAP(() => {
    ScrollTrigger.create({ trigger: section.current, start: "top 55%", end: "bottom 55%", onToggle: (self) => setActive(self.isActive) });
    ScrollTrigger.create({
      trigger: section.current, start: "top top", end: "bottom bottom",
      onUpdate: ({ progress }) => setStep(Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length))),
      onRefresh: ({ progress }) => setStep(Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length))),
    });
  });
  useEffect(() => {
    if (isActive) setScene(STEPS[step].scene);
  }, [isActive, step, setScene]);

  const go = (index: number) => {
    const { top, height } = section.current!.getBoundingClientRect();
    scrollTo({ top: scrollY + top + ((index + 0.5) / STEPS.length) * (height - innerHeight) });
  };

  return (
    <section ref={section} data-story style={{ height: `${STEPS.length * 85 + 15}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-end px-edge pt-52 pb-6 md:pb-10">
        <div className="grid flex-1 items-end pb-10 md:items-center md:pt-10 md:pb-0">
          {STEPS.map((item, index) => (
            <Step key={item.scene} title={t(item.title)} text={t(item.text)} hint={t(item.hint)} place={Math.sign(index - step)} />
          ))}
        </div>
        <nav aria-label={t("story")} className="grid grid-cols-5 gap-2 md:gap-6">
          {STEPS.map((item, index) => (
            <button key={item.scene} type="button" onClick={() => go(index)} aria-current={index === step ? "step" : undefined}
              className="group min-h-11 text-left text-[0.8125rem] font-medium text-[#6c6c70] transition-colors hover:text-black aria-[current]:text-black md:text-lg">
              <Gauge progress={scrollYProgress} index={index} />{t(item.name)}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}

function Gauge({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const scaleX = useTransform(progress, [index / STEPS.length, (index + 1) / STEPS.length], [0, 1]);
  return <span className="mb-2 block h-1 overflow-hidden rounded-full bg-[#dcdcde]"><motion.span className="block h-full origin-left bg-black" style={{ scaleX }} /></span>;
}

/** `place` says whether its turn is past (-1), now (0) or still to come (1). */
function Step({ title, text, hint, place }: { title: string; text: string; hint: string; place: number }) {
  const isStill = useReducedMotion();
  const away = isStill ? 0 : place;
  const isNow = place === 0;
  return (
    <div className="col-start-1 row-start-1 two-columns items-end" style={{ pointerEvents: isNow ? undefined : "none" }}>
      <h2 className="text-huge">
        {title.split(" ").map((word, index) => (
          <span key={index} className="-mb-[0.16em] inline-block overflow-clip pb-[0.16em] whitespace-pre">
            <motion.span className="inline-block" initial={false} animate={{ y: `${away * 118}%`, opacity: isNow ? 1 : 0 }}
              transition={{ duration: isNow ? 0.6 : 0.28, delay: isNow ? 0.14 + index * 0.035 : 0, ease: isNow ? [0.16, 1, 0.3, 1] : [0.6, 0, 0.9, 0.4] }}>
              {word}{" "}
            </motion.span>
          </span>
        ))}
      </h2>
      <motion.div className="max-w-[36ch] text-lead" initial={false} animate={{ opacity: isNow ? 1 : 0, y: away * 16 }} transition={{ duration: isNow ? 0.4 : 0.15, delay: isNow ? 0.3 : 0 }}>
        <p>{text}</p><p className="mt-3 font-bold">{hint}</p>
      </motion.div>
    </div>
  );
}
