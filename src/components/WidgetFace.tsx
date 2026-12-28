import {
  ArrowLeftRight, Banknote, CirclePlay, Database, DoorClosed, House, Lightbulb, MoonStar, Thermometer, Tv, Waypoints,
  Bitcoin, Book, Box, Braces, Calendar, CalendarClock, ChartColumn, ChartLine, ChartPie, Circle, CircleArrowDown, CircleCheck, CircleDashed, CircleDot, Clock, CloudSun, CodeXml, Coffee,
  CornerDownLeft, CornerDownRight, Droplet, Eye, Flag, Flame, Gamepad2, Gift, GitPullRequest, Globe, GraduationCap, Hammer, HardDrive, Heart, Inbox, Leaf, ListChecks, ListFilter, MessageSquareWarning,
  Moon, Package, RadioTower, Smartphone, Star, Sun, Tag, Target, ThermometerSnowflake, ThermometerSun, Umbrella, User, Users, Volume2, Wifi, Wind, Zap, type LucideIcon,
  Gauge as GaugeIcon, Sparkle,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { useLang } from "../lib/i18n";
import { tintOf, type WidgetContent, type WidgetRow } from "../lib/widgets";

/** Scripts name their icons after SF Symbols, which are for Apple's systems only: these are the closest here. */
const icons: Record<string, LucideIcon> = {
  "graduationcap.fill": GraduationCap, target: Target, clock: Clock, "circle.dashed": CircleDashed, "circle.dotted": CircleDashed, "line.3.horizontal.decrease": ListFilter, "hammer.fill": Hammer, calendar: Calendar, "chart.bar.fill": ChartColumn, "chart.line.uptrend.xyaxis": ChartLine,
  "person.fill": User, "person.2.fill": Users, "person.3.fill": Users, "calendar.badge.clock": CalendarClock, "bitcoinsign.circle.fill": Bitcoin, "gamecontroller.fill": Gamepad2,
  "speaker.wave.2.fill": Volume2, "internaldrive.fill": HardDrive, "chart.pie.fill": ChartPie, "shippingbox.fill": Package, "cube.fill": Box, iphone: Smartphone, "tray.full.fill": Inbox, wifi: Wifi,
  "gauge.with.dots.needle.67percent": GaugeIcon, "sparkle": Sparkle, "flag.fill": Flag, "chevron.left.forwardslash.chevron.right": CodeXml, "eye.fill": Eye, "arrow.triangle.pull": GitPullRequest, "arrow.turn.down.right": CornerDownRight,
  "smallcircle.filled.circle": CircleDot, "arrow.down.circle.fill": CircleArrowDown, "tag.fill": Tag, "antenna.radiowaves.left.and.right": RadioTower,
  "exclamationmark.bubble.fill": MessageSquareWarning, checklist: ListChecks, circle: Circle, "checkmark.circle.fill": CircleCheck, "flame.fill": Flame, "cloud.sun.fill": CloudSun,
  "thermometer.high": ThermometerSun, "thermometer.low": ThermometerSnowflake, "umbrella.fill": Umbrella, wind: Wind, globe: Globe, "sun.max.fill": Sun, "moon.fill": Moon,
  "drop.fill": Droplet, "gift.fill": Gift, "star.fill": Star, "heart.fill": Heart, "bolt.fill": Zap, "leaf.fill": Leaf, "cup.and.saucer.fill": Coffee, book: Book,
  "arrow.left.arrow.right.circle.fill": ArrowLeftRight, "banknote.fill": Banknote, "house.fill": House, "lightbulb.fill": Lightbulb, "thermometer.medium": Thermometer,
  "door.left.hand.closed": DoorClosed, "point.3.connected.trianglepath.dotted": Waypoints, "cylinder.fill": Database, "tv.fill": Tv, "play.circle.fill": CirclePlay, "moon.zzz.fill": MoonStar,
};

function Symbol({ name, className }: { name?: string; className: string }) {
  if (name === "circle.fill") return <span className={`grid place-items-center ${className}`}><i className="size-[0.6em] rounded-full bg-current" /></span>;
  const Icon = icons[name ?? ""] ?? Braces;
  return <Icon className={className} aria-hidden="true" />;
}

const bend = { duration: 0.5, ease: [0.3, 0, 0.2, 1] } as const;

/** Known by their label, rows move when their order changes. Labels used twice are counted. */
function keyed(rows: WidgetRow[]) {
  const seen = new Map<string, number>();
  return rows.map((row) => {
    const count = seen.get(row.label) ?? 0;
    seen.set(row.label, count + 1);
    return { key: `${count} ${row.label}`, row };
  });
}

type Props = {
  content: WidgetContent; name: string;
  /** Without it, the page is a picture: nothing in it can be pressed. */
  act?: (action: string, typed: string) => void;
  rows?: number; isLive?: boolean;
};

/** The page of a widget, as the island draws it. Sizes follow the size of the text around it. */
export function WidgetFace({ content, name, act, rows: most = 20, isLive = false }: Props) {
  const tint = tintOf(content.color);
  const rows = (content.rows ?? []).slice(0, most);
  const hasList = rows.length > 0 || !!content.text;
  const hasSummary = [content.value, content.caption, content.chart, content.progress].some((part) => part !== undefined);
  return (
    <div className="grid grid-cols-1 gap-3 text-left leading-tight text-white">
      <div className="flex min-h-7 items-center gap-2 font-semibold">
        <Symbol name={content.icon} className="size-[1.25em] shrink-0" /><span className="min-w-0 flex-1 truncate">{content.title ?? name}</span>
        {content.buttons?.slice(0, 3).map(({ title, action }, index) => act && action
          ? <button key={index} type="button" onClick={() => act(action, "")} data-act={action} className="min-h-[max(1.8em,34px)] rounded-full bg-surface-control px-3 text-[0.85em] transition hover:bg-surface-raised active:scale-95 focus-visible:outline-[#8ec0ff]">{title}</button>
          : <span key={index} className="rounded-full bg-surface-control px-3 py-1 text-[0.85em]">{title}</span>)}
      </div>
      <div className="flex gap-4">
        {hasSummary && (
          <div className={`flex flex-col ${hasList ? "w-[33%] shrink-0" : "flex-1"}`}>
            {content.value !== undefined && <span className={`truncate leading-[1.15] tabular-nums ${hasList && String(content.value).length > 6 ? "text-[1.5em]" : "text-[2em]"}`} style={{ color: tint }}><Rolling text={String(content.value)} isLive={isLive} /></span>}
            {content.caption !== undefined && <span className="line-clamp-2 text-[0.85em] text-ink-soft">{content.caption}</span>}
            {content.chart && <Line points={content.chart} tint={tint} isLive={isLive} />}
            {content.progress !== undefined && <Gauge part={content.progress} tint={tint} className="mt-3 h-[0.45em]" />}
          </div>
        )}
        {hasList && (
          <motion.div layoutScroll={isLive} className="relative grid max-h-[10.4em] min-w-0 flex-1 grid-cols-1 content-start gap-1 overflow-y-auto overscroll-contain [scrollbar-width:none]" tabIndex={isLive && rows.length > 5 ? 0 : undefined} role={isLive && rows.length > 5 ? "group" : undefined} aria-label={isLive && rows.length > 5 ? content.title ?? name : undefined}>
            {content.text && <p className="rounded-[0.8em] bg-surface-card px-2.5 py-1.5 text-[0.9em] text-ink-strong">{content.text}</p>}
            {isLive ? (
              <AnimatePresence initial={false} mode="popLayout">
                {keyed(rows).map(({ key, row }) => (
                  <motion.div key={key} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: [0.3, 0, 0.2, 1] }}>
                    <Row row={row} tint={tint} act={act} isLive />
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : keyed(rows).map(({ key, row }) => <Row key={key} row={row} tint={tint} act={act} />)}
          </motion.div>
        )}
      </div>
      {content.input && <Input input={content.input} act={act} />}
    </div>
  );
}

function Row({ row, tint, act, isLive = false }: { row: WidgetRow; tint: string; act?: Props["act"]; isLive?: boolean }) {
  const color = row.color ? tintOf(row.color) : undefined;
  const isDone = row.icon === "checkmark.circle.fill";
  const inside = (
    <>
      {row.icon && <Symbol name={row.icon} className="size-[1.1em] shrink-0" />}
      <span className={`min-w-0 flex-1 truncate text-white ${isDone ? "opacity-50" : ""}`}>{row.label}</span>
      {row.progress !== undefined && <Gauge part={row.progress} tint={color ?? tint} className="h-[0.35em] w-[22%]" />}
      {row.value !== undefined && <span className="shrink-0 tabular-nums" style={{ color: row.icon ? "var(--color-ink-soft)" : color ?? "var(--color-ink-soft)" }}><Rolling text={String(row.value)} isLive={isLive} /></span>}
    </>
  );
  const look = "flex min-h-[1.95em] w-full items-center gap-2 rounded-[0.8em] bg-surface-card px-2.5 text-left text-[0.92em]";
  const style = { color: color ?? "var(--color-ink-soft)" };
  if (act && row.action) return <button type="button" aria-pressed={isDone} onClick={() => act(row.action!, "")} className={`${look} transition-colors hover:bg-surface-control focus-visible:-outline-offset-2 focus-visible:outline-[#8ec0ff]`} style={style}>{inside}</button>;
  return <div className={look} style={style}>{inside}</div>;
}

function Gauge({ part, tint, className }: { part: number; tint: string; className: string }) {
  return <span className={`block shrink-0 overflow-hidden rounded-full bg-surface-raised ${className}`}><motion.span className="block h-full origin-left rounded-full" style={{ background: tint }} initial={false} animate={{ scaleX: part }} /></span>;
}

function Line({ points, tint, isLive }: { points: number[]; tint: string; isLive: boolean }) {
  const fill = useId();
  const low = Math.min(...points), high = Math.max(...points);
  const at = points.map((point, index) => `${((index / (points.length - 1)) * 100).toFixed(1)} ${(high === low ? 20 : 37 - ((point - low) / (high - low)) * 34).toFixed(1)}`);
  const line = `M${at.join("L")}`, area = `${line}L100 40L0 40Z`;
  return (
    <motion.svg viewBox="0 0 100 40" preserveAspectRatio="none" className="mt-2 h-[3.4em] w-full" aria-hidden="true"
      initial={isLive ? { clipPath: "inset(0 100% 0 0)" } : false} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}>
      <defs><linearGradient id={fill} x2="0" y2="1"><stop stopColor={tint} stopOpacity="0.28" /><stop offset="1" stopColor={tint} stopOpacity="0" /></linearGradient></defs>
      {/* With as many points as before, the line bends to its new values. */}
      <motion.path key={`area ${points.length}`} d={area} initial={false} animate={{ d: area }} transition={bend} fill={`url(#${fill})`} />
      <motion.path key={`line ${points.length}`} d={line} initial={false} animate={{ d: line }} transition={bend} fill="none" stroke={tint} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </motion.svg>
  );
}

/** A value whose characters roll when it changes. Screen readers get it whole. */
function Rolling({ text, isLive }: { text: string; isLive: boolean }) {
  const isStill = useReducedMotion();
  if (!isLive || isStill) return text;
  const letters = Array.from(text);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="relative inline-flex whitespace-pre">
        <AnimatePresence initial={false} mode="popLayout">
          {letters.map((letter, index) => (
            <motion.span
              key={`${letters.length - index} ${letter}`} className="inline-block"
              initial={{ y: "0.5em", opacity: 0, filter: "blur(3px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={{ y: "-0.5em", opacity: 0, filter: "blur(3px)" }}
              transition={{ duration: 0.3, delay: index * 0.02, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {letter}
            </motion.span>
          ))}
        </AnimatePresence>
      </span>
    </>
  );
}

function Input({ input, act }: { input: NonNullable<WidgetContent["input"]>; act?: Props["act"] }) {
  const { t } = useLang();
  const [text, setText] = useState("");
  const look = "flex min-h-[2.4em] items-center gap-2 rounded-[0.8em] bg-surface-control pl-3";
  if (!act) return <div className={`${look} text-[0.92em] text-ink-soft`}>{input.placeholder}</div>;
  return (
    <form className={`${look} focus-within:outline-2 focus-within:outline-[#8ec0ff]`} onSubmit={(event) => {
      event.preventDefault();
      if (text.trim()) act(input.action, text.trim());
      setText("");
    }}>
      <input value={text} onChange={(event) => setText(event.target.value)} maxLength={60} placeholder={input.placeholder} aria-label={input.placeholder ?? t("send")} autoComplete="off" className="min-h-[34px] min-w-0 flex-1 text-white outline-none placeholder:text-ink-soft max-md:text-[16px]" />
      <button type="submit" aria-label={t("send")} className="grid size-[max(2.2em,34px)] place-items-center rounded-[0.8em] hover:bg-surface-raised focus-visible:outline-[#8ec0ff]"><CornerDownLeft className="size-[1.1em]" /></button>
    </form>
  );
}
