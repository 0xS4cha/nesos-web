import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ScrollTrigger, useGSAP } from "../lib/gsap";
import { useLang } from "../lib/i18n";
import { useIsland } from "../lib/island";
import type { strings } from "../strings";

type Text = keyof typeof strings;
type Moment = { scene: "player" | "event" | "call" | "message" | "timer" | "file"; /** In minutes. */ at: number; sky: string; hills: readonly [string, string]; name: Text; title: Text; text: Text; hint: Text };
/** The day, from morning to night. The last one has white words on a dark sky. */
const DAY: readonly Moment[] = [
  { scene: "player", at: 8 * 60 + 12, sky: "#ffe6d1", hills: ["#ffd9bb", "#ffcca5"], name: "stepMusic", title: "musicTitle", text: "musicText", hint: "musicTry" },
  { scene: "event", at: 9 * 60 + 51, sky: "#fff3d6", hills: ["#fdeabf", "#fae0a8"], name: "stepEvent", title: "eventTitle", text: "eventText", hint: "eventTry" },
  { scene: "call", at: 10 * 60 + 24, sky: "#e2f0ff", hills: ["#d1e6fd", "#bfdcfb"], name: "stepCall", title: "callTitle", text: "callText", hint: "callTry" },
  { scene: "message", at: 12 * 60 + 38, sky: "#d3e8ff", hills: ["#bfdcfb", "#abd0f8"], name: "stepMessage", title: "messageTitle", text: "messageText", hint: "messageTry" },
  { scene: "timer", at: 17 * 60 + 5, sky: "#ffcf9e", hills: ["#ffbd86", "#fbaa72"], name: "stepTimer", title: "timerTitle", text: "timerText", hint: "timerTry" },
  { scene: "file", at: 21 * 60 + 30, sky: "#232d63", hills: ["#1b2453", "#151c44"], name: "stepFile", title: "fileTitle", text: "fileText", hint: "fileTry" },
];
const LAST = DAY.length - 1;
/** The clock walks a little during each moment, and runs from one to the next. */
const stops = DAY.flatMap((_, index) => [index / DAY.length, (index + 0.8) / DAY.length]), minutes = DAY.flatMap(({ at }) => [at, at + 4]);

/** One day in the notch: the screen stays, the island, the sky and the words change as the page scrolls. */
export function Story() {
  const { t, lang } = useLang();
  const { setScene } = useIsland();
  const section = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0), [isActive, setActive] = useState(false), [hasBegun, setBegun] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: section.current, start: "top 55%", end: "bottom 55%",
      onToggle: (self) => setActive(self.isActive), onEnter: () => setBegun(true), onLeaveBack: () => setBegun(false),
    });
    const follow = ({ progress }: { progress: number }) => setStep(Math.min(LAST, Math.floor(progress * DAY.length)));
    ScrollTrigger.create({ trigger: section.current, start: "top top", end: "bottom bottom", onUpdate: follow, onRefresh: follow });
  });
  useEffect(() => {
    if (isActive) setScene(DAY[step].scene);
  }, [isActive, step, setScene]);

  const go = (index: number) => {
    const { top, height } = section.current!.getBoundingClientRect();
    scrollTo({ top: scrollY + top + ((index + 0.5) / DAY.length) * (height - innerHeight) });
  };
  const now = DAY[step], isNight = step === LAST;

  return (
    <section ref={section} data-story={now.scene} aria-label={t("story")} style={{ height: `${DAY.length * 78 + 22}svh` }}>
      <div
        style={{ backgroundColor: hasBegun ? now.sky : "#fff", "--hill": now.hills[0], "--near": now.hills[1] } as CSSProperties}
        className={`sticky top-0 isolate flex h-svh flex-col justify-end overflow-hidden rounded-b-[clamp(2rem,4vw,4rem)] px-edge pt-52 pb-6 transition-colors duration-700 md:pt-44 md:pb-10 ${isNight ? "text-white" : "text-black"}`}
      >
        <Sky progress={scrollYProgress} step={step} isShown={hasBegun} />
        <div className="grid flex-1 items-end pb-10 md:items-center md:pt-[4svh] md:pb-0">
          <div className="col-start-1 row-start-1 grid gap-3 md:gap-5">
            <Clock progress={scrollYProgress} step={step} />
            <div className="grid items-start">
              {DAY.map((item, index) => (
                <Step key={item.scene} title={t(item.title)} text={t(item.text)} hint={t(item.hint)} place={Math.sign(index - step)} />
              ))}
            </div>
          </div>
        </div>
        <nav aria-label={t("story")} className="grid grid-cols-6 gap-2 md:gap-6">
          {DAY.map((item, index) => (
            <button key={item.scene} type="button" onClick={() => go(index)} aria-current={index === step ? "step" : undefined} aria-label={`${hour(item.at, lang)}, ${t(item.name)}`}
              className={`group min-h-11 text-left text-[0.8125rem] font-medium transition-opacity hover:opacity-100 aria-[current]:opacity-100 md:text-lg ${isNight ? "opacity-75" : "opacity-70"} ${isNight ? "focus-visible:outline-[#8ec0ff]" : ""}`}>
              <Gauge progress={scrollYProgress} index={index} /><span className="md:hidden">{hour(item.at, lang, true)}</span><span className="max-md:hidden">{t(item.name)}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}

/** As the menu bar of macOS writes it. */
function hour(at: number, lang: "en" | "fr", isShort = false) {
  const hours = Math.floor(at / 60), rest = String(Math.floor(at % 60)).padStart(2, "0");
  if (lang === "fr") return `${String(hours).padStart(2, "0")}:${rest}`;
  return `${hours % 12 || 12}:${rest}${isShort ? "" : hours < 12 ? " AM" : " PM"}`;
}

function Clock({ progress, step }: { progress: MotionValue<number>; step: number }) {
  const { lang } = useLang();
  const isStill = useReducedMotion();
  const time = useTransform(progress, stops, minutes);
  const [at, setAt] = useState(DAY[0].at);
  useMotionValueEvent(time, "change", (next) => setAt(Math.floor(next)));
  return <p aria-hidden="true" data-clock className="text-[clamp(1.5rem,2.4vw,2.6rem)] leading-none font-medium tabular-nums">{hour(isStill ? DAY[step].at : at, lang)}</p>;
}

/** The sun crosses the sky and sets behind the hills. Then the moon rises. */
function Sky({ progress, step, isShown }: { progress: MotionValue<number>; step: number; isShown: boolean }) {
  const isStill = useReducedMotion();
  const sunset = LAST / DAY.length;
  const at = useTransform(progress, (now) => Math.min(1, (isStill ? step / DAY.length : now) / sunset));
  // It stays clear of the clock and of the words.
  const x = useTransform(at, [0, 0.1, 0.3, 0.5, 0.65, 0.8, 0.95, 1], ["17vw", "20vw", "36vw", "54vw", "68vw", "82vw", "86vw", "87vw"]);
  const y = useTransform(at, [0, 0.1, 0.3, 0.5, 0.65, 0.8, 0.95, 1], ["34svh", "31svh", "24svh", "20svh", "26svh", "36svh", "45svh", "125svh"]);
  const isNight = step === LAST;
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700 ${isShown ? "" : "opacity-0"}`}>
      <motion.i style={{ x, y }} className={`absolute top-0 left-0 -mt-[7vmax] -ml-[7vmax] size-[14vmax] rounded-full transition-colors duration-700 ${step >= LAST - 1 ? "bg-[#ff8652]" : "bg-[#ffc56b]"}`} data-sun />
      <i className={`absolute top-[16svh] right-[9vw] size-[8vmax] rounded-full bg-[#f4efdc] transition-transform duration-1000 ease-out motion-reduce:transition-none ${isNight ? "" : "translate-y-[90svh]"}`} data-moon />
      <i className="absolute top-[74svh] -right-[12vw] size-[90vw] rounded-full bg-(--hill) transition-colors duration-700" />
      <i className="absolute top-[82svh] -left-[18vw] size-[95vw] rounded-full bg-(--near) transition-colors duration-700" />
    </div>
  );
}

function Gauge({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const scaleX = useTransform(progress, [index / DAY.length, (index + 1) / DAY.length], [0, 1]);
  return <span className="relative mb-2 block h-1 overflow-hidden rounded-full"><i className="absolute inset-0 bg-current opacity-20" /><motion.i className="absolute inset-0 origin-left bg-current" style={{ scaleX }} /></span>;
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
