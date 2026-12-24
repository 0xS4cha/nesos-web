import { ArrowDown, FastForward, Hand, MessageCircle, Pause, Phone, Play, Rewind, Video } from "lucide-react";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { useDemo, type Demo } from "../lib/demo";
import { useIsland, type Scene, type WidgetScene } from "../lib/island";
import { useLang } from "../lib/i18n";
import { Blob, type Friend } from "./Blob";
import { WidgetFace } from "./WidgetFace";

type Size = { width: number; height: number };
/** The springs of the app: IslandAnimation.open and .close. */
const opening = { type: "spring", visualDuration: 0.42, bounce: 0.28 } as const;
const closing = { type: "spring", visualDuration: 0.48, bounce: 0.2 } as const;
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** The black shape at the top of the page. It takes the size of what it shows. */
export function Island({ friend }: { friend: Friend }) {
  const { t } = useLang();
  const { shown, widget } = useIsland();
  const demo = useDemo(shown);
  const [size, setSize] = useState<Size | null>(null);
  const isOpen = shown !== "idle" && (shown !== "widget" || widget !== null);
  const key = shown === "done" ? "run" : shown === "widget" ? `widget-${widget?.key}` : shown;

  return (
    <motion.div
      role="region" aria-label={t("islandLabel")}
      // Inside, spacing follows the size of the text, which follows the screen.
      style={{ x: "-50%", "--spacing": "0.25em" } as ComponentProps<typeof motion.div>["style"]}
      className="fixed top-0 left-1/2 z-40 h-[34px] w-(--closed) [--closed:130px] md:[--closed:190px] text-[14px] leading-tight text-white md:text-[clamp(14px,1.25vw,20px)]"
      animate={isOpen && size ? size : { width: "var(--closed)", height: 34 }}
      initial={false} transition={isOpen ? opening : closing} layoutRoot data-island={shown}
    >
      <AnimatePresence initial={false}>{shown === "file" && demo.left > 0 && <Bubble demo={demo} />}</AnimatePresence>
      <i className="absolute top-0 right-[calc(100%-0.5px)] size-[10px] bg-[radial-gradient(circle_at_0_100%,transparent_9.5px,#000_10px)]" />
      <i className="absolute top-0 left-[calc(100%-0.5px)] size-[10px] bg-[radial-gradient(circle_at_100%_100%,transparent_9.5px,#000_10px)]" />
      <div className="island-body absolute inset-0 overflow-hidden bg-black" style={{ "--corner": isOpen ? "32px" : "12px" } as CSSProperties}>
        <AnimatePresence initial={false}>
          {isOpen && <Layer key={key} isSmall={["companion", "notify", "run"].includes(key)} onSize={setSize}>{content(shown, demo, friend, widget)}</Layer>}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function Layer({ isSmall, onSize, children }: { isSmall: boolean; onSize: (size: Size) => void; children: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null);
  const isPresent = useIsPresent();
  useLayoutEffect(() => {
    if (!isPresent || !layer.current) return;
    const element = layer.current;
    const measure = () => onSize({ width: element.offsetWidth, height: element.offsetHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [isPresent, onSize]);
  return (
    <motion.div
      ref={layer} inert={!isPresent} data-layer={isPresent || undefined} style={{ x: "-50%" }}
      className={`absolute top-0 left-1/2 pb-6 ${isSmall ? "w-[min(24em,100vw-60px)] px-6 pt-9" : "w-[min(40em,100vw-28px)] px-7 pt-10 max-md:px-5"}`}
      initial={{ opacity: 0, scale: 0.94, filter: "blur(6px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)", transition: { delay: 0.1, duration: 0.3 } }}
      exit={{ opacity: 0, scale: 0.94, filter: "blur(6px)", transition: { duration: 0.15 } }}
    >
      {children}
    </motion.div>
  );
}

function content(scene: Scene, demo: Demo, friend: Friend, widget: WidgetScene | null) {
  switch (scene) {
    case "idle": return null;
    case "player": return <Player demo={demo} />;
    case "call": return <Call demo={demo} />;
    case "timer": return <Timer demo={demo} />;
    case "file": return <File demo={demo} />;
    case "event": return <Event />;
    case "message": return <Message />;
    case "companion": return <Hello friend={friend} />;
    case "notify": return <Row><Hand className="size-7" /><Label title="Hello" /></Row>;
    case "run": case "done": return <Row><Spinner isDone={scene === "done"} /><Label title="Tests" /></Row>;
    case "ask": return <Question />;
    case "widget": return widget && <WidgetFace content={widget.content} name="Widget" act={widget.act} isLive />;
  }
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex items-center gap-4 max-md:gap-3">{children}</div>;
}

function Label({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="min-w-0 flex-1">
      <strong className="block text-[1.15em] font-bold">{title}</strong>
      {children && <span className="text-ink-soft tabular-nums">{children}</span>}
    </div>
  );
}

function Tile({ className, children }: { className: string; children: ReactNode }) {
  return <div className={`grid size-14 shrink-0 place-items-center rounded-[0.9em] ${className}`}>{children}</div>;
}

const ring = "focus-visible:outline-[#8ec0ff]";
function Pill({ className = "bg-surface-control hover:bg-surface-raised", ...props }: ComponentProps<"button">) {
  return <button type="button" className={`min-h-[max(2.6em,44px)] shrink-0 rounded-full px-5 font-semibold transition active:scale-95 ${ring} ${className}`} {...props} />;
}
function Round({ className = "", ...props }: ComponentProps<"button">) {
  return <button type="button" className={`grid size-12 min-h-[44px] min-w-[44px] place-items-center rounded-full transition hover:bg-surface-raised active:scale-90 ${ring} ${className}`} {...props} />;
}

function Bar({ part, className }: { part: number; className: string }) {
  return (
    <div className="h-[0.4em] flex-1 overflow-hidden rounded-full bg-surface-raised">
      <div className={`h-full origin-left rounded-full ${className}`} style={{ transform: `scaleX(${part})` }} />
    </div>
  );
}

function Player({ demo }: { demo: Demo }) {
  const { t, lang } = useLang();
  const { song, line, isPlaying } = demo;
  return (
    <>
      <Row>
        <svg className="size-16 shrink-0 rounded-[0.9em]" viewBox="0 0 64 64" aria-hidden="true">
          <defs><linearGradient id="cover" x2=".6" y2="1"><stop stopColor="#ff7a85" /><stop offset="1" stopColor="#8b5cf6" /></linearGradient></defs>
          <path fill="url(#cover)" d="M0 0h64v64H0z" /><circle cx="32" cy="26" r="12" fill="#fff8f4" /><path d="M0 44h64v20H0z" fill="#5636b8" opacity=".75" />
        </svg>
        <Label title="Night Drive">Ines & Leo</Label>
        <div className="flex h-7 items-center gap-[0.2em]" aria-hidden="true">
          {[0.9, 0.6, 1, 0.7].map((peak, index) => (
            <motion.i
              key={index} className="h-full w-[0.2em] rounded-full bg-[#ff8a94]" initial={{ scaleY: 0.2 }}
              animate={isPlaying ? { scaleY: [0.2, peak, 0.35, peak * 0.8, 0.2] } : { scaleY: 0.15 }}
              transition={isPlaying ? { duration: 1.1 + index * 0.17, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
            />
          ))}
        </div>
      </Row>
      <div className="relative mt-4 mb-2 h-[1.4em] overflow-hidden text-[1.15em] font-semibold text-[#ffb3b9]" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.p key={lang + line} className="absolute inset-x-0" initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}>
            {demo.lyric}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-3 text-[0.85em] text-ink-soft tabular-nums">
        <span data-now>{clock(song)}</span><Bar part={song / 200} className="bg-white transition-transform duration-1000 ease-linear" /><span>3:20</span>
      </div>
      <div className="mt-2 flex justify-center gap-6">
        <Round aria-label={t("back")} onClick={() => demo.skip(-1)}><Rewind className="size-6 fill-current" /></Round>
        <Round aria-label={t(isPlaying ? "pause" : "play")} onClick={demo.togglePlay} data-play>{isPlaying ? <Pause className="size-6 fill-current" /> : <Play className="size-6 fill-current" />}</Round>
        <Round aria-label={t("next")} onClick={() => demo.skip(1)}><FastForward className="size-6 fill-current" /></Round>
      </div>
    </>
  );
}

function Call({ demo }: { demo: Demo }) {
  const { t } = useLang();
  return (
    <Row>
      <Tile className="bg-[#10290f] text-[#5bd272]"><Phone className="size-7 fill-current" /></Tile>
      <Label title={t("callName")}><span data-mic>{t(demo.isMuted ? "micOff" : "micOn")}</span> · {clock(demo.call)}</Label>
      <Pill onClick={demo.toggleMute} data-mute className={demo.isMuted ? "bg-white text-black hover:bg-neutral-200" : undefined}>{t(demo.isMuted ? "unmute" : "mute")}</Pill>
    </Row>
  );
}

const figure = "text-[2em] leading-[1.1] tabular-nums";

function Timer({ demo }: { demo: Demo }) {
  const { t } = useLang();
  return (
    <Row>
      <svg className="size-16 shrink-0 -rotate-90 fill-none" viewBox="0 0 64 64" strokeWidth="6" aria-hidden="true">
        <circle cx="32" cy="32" r="27" stroke="#4a2d0b" />
        <motion.circle cx="32" cy="32" r="27" stroke="#ff9f38" strokeLinecap="round" initial={false} animate={{ pathLength: demo.left / demo.total }} />
      </svg>
      <div className="min-w-0 flex-1"><strong className={`block font-normal ${figure}`} data-left>{clock(demo.left)}</strong><span className="text-ink-soft">{t("timerName")}</span></div>
      <Pill onClick={demo.addMinute} data-minute>{t("minute")}</Pill>
      <Round className="bg-surface-control" aria-label={t(demo.isHolding ? "resumeTimer" : "pauseTimer")} onClick={demo.toggleHold}>
        {demo.isHolding ? <Play className="size-6 fill-current" /> : <Pause className="size-6 fill-current" />}
      </Round>
    </Row>
  );
}

function File({ demo }: { demo: Demo }) {
  const { t } = useLang();
  const isDone = demo.file >= 100;
  return (
    <>
      <Row>
        <Tile className="bg-[#0b1a30] text-[#3d8dff]"><ArrowDown className="size-8" strokeWidth={2.75} /></Tile>
        <Label title="Holiday film.mp4"><span data-file>{t(isDone ? "fileDone" : "fileGoing")}</span></Label>
        {isDone ? <Pill onClick={demo.replay} data-again>{t("again")}</Pill> : <b className={`font-normal text-[#5b9dff] ${figure}`}>{demo.file}{"\u00a0"}%</b>}
      </Row>
      <div className="mt-5 flex"><Bar part={demo.file / 100} className="bg-[#3d8dff]" /></div>
    </>
  );
}

function Event() {
  const { t } = useLang();
  const [hasJoined, setJoined] = useState(false);
  return (
    <Row>
      <Tile className="bg-[#2c0f0e] text-[#f5524c]"><Video className="size-8 fill-current" /></Tile>
      <Label title={t("eventName")}><span data-event>{t(hasJoined ? "eventJoined" : "eventWhen")}</span></Label>
      <Pill className="bg-[#2c7f37] hover:bg-[#246a2e]" onClick={() => setJoined(true)} data-join>{t("join")}</Pill>
    </Row>
  );
}

function Message() {
  const { t } = useLang();
  const [isOpened, setOpened] = useState(false);
  return (
    <Row>
      <Tile className="bg-[#2fb350] text-white"><MessageCircle className="size-8 fill-current" /></Tile>
      <Label title="Ines"><span data-message>{t(isOpened ? "messageOpened" : "messageBody")}</span></Label>
      <Pill onClick={() => setOpened(true)} data-open>{t("messageOpen")}</Pill>
    </Row>
  );
}

/** While something else shows, the timer waits beside the island, as in the app. */
function Bubble({ demo }: { demo: Demo }) {
  return (
    <motion.div aria-hidden="true" data-bubble className="absolute top-0 left-[calc(100%+18px)] grid size-[34px] place-items-center rounded-full bg-black max-md:hidden"
      initial={{ x: -54, scale: 0.7 }} animate={{ x: 0, scale: 1, transition: { ...opening, delay: 0.25 } }} exit={{ x: -54, scale: 0.7, transition: { duration: 0.2 } }}>
      <svg className="size-6 -rotate-90 fill-none" viewBox="0 0 24 24" strokeWidth="3">
        <circle cx="12" cy="12" r="9.5" stroke="#4a2d0b" /><circle cx="12" cy="12" r="9.5" stroke="#ff9f38" strokeLinecap="round" pathLength="1" strokeDasharray={`${demo.left / demo.total} 1`} />
      </svg>
    </motion.div>
  );
}

function Hello({ friend }: { friend: Friend }) {
  const { t } = useLang();
  return <Row><Blob friend={friend} className="h-10 w-11" /><Label title={t("hello").replace("{name}", friend.name)} /></Row>;
}

function Spinner({ isDone }: { isDone: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-7 fill-none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {isDone ? (
        <g stroke="#5bd272"><circle cx="12" cy="12" r="9" /><motion.path d="m7.5 12.500 3 3L16.500 9.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3 }} /></g>
      ) : (
        <circle cx="12" cy="12" r="9" stroke="#3d8dff" strokeDasharray="40 17" className="origin-center animate-spin" />
      )}
    </svg>
  );
}

function Question() {
  const { t } = useLang();
  const { answer } = useIsland();
  const allow = useRef<HTMLButtonElement>(null);
  useEffect(() => allow.current?.focus({ preventScroll: true }), []);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Label title="Deploy to production?" />
      <div className="flex gap-3">
        <Pill onClick={() => answer(false)} data-deny>{t("deny")}</Pill>
        <Pill ref={allow} className="bg-[#2c7f37] hover:bg-[#246a2e]" onClick={() => answer(true)} data-allow>{t("allow")}</Pill>
      </div>
    </div>
  );
}
