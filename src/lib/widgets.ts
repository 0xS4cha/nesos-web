import catalogue from "../widgets.json";
import type { Pair } from "../strings";

type Tint = keyof typeof tints;
export type WidgetRow = { label: string; value?: string | number; icon?: string; color?: string; progress?: number; action?: string; url?: string };
export type WidgetContent = {
  title?: string; icon?: string; color?: string; value?: string | number; caption?: string | number; text?: string; progress?: number;
  chart?: number[]; rows?: WidgetRow[]; buttons?: { title: string; action?: string; url?: string }[]; input?: { action: string; placeholder?: string };
};
export type Widget = {
  id: string; author: string; category: string; requires: string[]; contacts: string[]; name: Pair; description: Pair;
  options: { type: string; title: Pair }[]; lines: number; examples: [WidgetContent, WidgetContent];
};

export const widgets = catalogue as unknown as Widget[];
export const widgetOf = (id: string) => widgets.find((widget) => widget.id === id);
export const codeOf = (id: string) => `https://github.com/0xS4cha/nesos-widgets/blob/main/widgets/${id}/${id}.sh`;

/** The colours a widget can name, as they look on black. */
const tints = {
  white: "#ffffff", red: "#ff5f57", orange: "#ff9f38", yellow: "#ffd43b", green: "#4cd471", mint: "#6fe3d6", teal: "#4fc8dc", cyan: "#6cd3ff",
  blue: "#4c9dff", indigo: "#8c8aff", purple: "#c77dff", pink: "#ff6f9f",
};
export const tintOf = (name: string | undefined) => tints[name as Tint] ?? tints.white;

/** Keeps what a page can show from what someone typed, or says what is wrong with it. */
export function read(source: string): { content: WidgetContent } | { error: string } {
  let raw: unknown;
  try { raw = JSON.parse(source); } catch (error) { return { error: error instanceof Error ? error.message : String(error) }; }
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return { error: "{ … }" };
  const from = raw as Record<string, unknown>;
  const word = (value: unknown) => (typeof value === "string" || typeof value === "number" ? String(value).slice(0, 200) : undefined);
  const part = (value: unknown) => (typeof value === "number" ? Math.min(1, Math.max(0, value)) : undefined);
  const list = (value: unknown, most: number) => (Array.isArray(value) ? value.slice(0, most).filter((item) => typeof item === "object" && item !== null) as Record<string, unknown>[] : []);
  const chart = Array.isArray(from.chart) ? from.chart.filter((point): point is number => typeof point === "number").slice(-120) : [];
  const input = from.input as Record<string, unknown> | undefined;
  return {
    content: {
      title: word(from.title), icon: word(from.icon), color: word(from.color), value: word(from.value), caption: word(from.caption), text: word(from.text),
      progress: part(from.progress), chart: chart.length > 1 ? chart : undefined,
      rows: list(from.rows, 20).filter((row) => word(row.label)).map((row) => ({ label: word(row.label)!, value: word(row.value), icon: word(row.icon), color: word(row.color), progress: part(row.progress) })),
      buttons: list(from.buttons, 3).filter((button) => word(button.title)).map((button) => ({ title: word(button.title)! })),
      input: input && word(input.action) ? { action: word(input.action)!, placeholder: word(input.placeholder) } : undefined,
    },
  };
}

/** What the script of a sample would print after a click or a typed line. */
export function act(id: string, content: WidgetContent, action: string, typed: string, lang: "en" | "fr"): WidgetContent {
  const rows = content.rows ?? [];
  if (id === "todo") {
    const isDone = (row: WidgetRow) => row.icon === "checkmark.circle.fill";
    const flip = (row: WidgetRow): WidgetRow => (isDone(row) ? { ...row, icon: "circle", color: undefined } : { ...row, icon: "checkmark.circle.fill", color: "green" });
    const next = action === "add" ? [{ label: typed, icon: "circle", action: `toggle:${Date.now()}` }, ...rows]
      : action === "clear" ? rows.filter((row) => !isDone(row))
      : rows.map((row) => (row.action === action ? flip(row) : row));
    return { ...content, rows: next, value: next.filter((row) => !isDone(row)).length };
  }
  if (id === "docker" && action === "stop") {
    return { ...content, value: 0, buttons: [], rows: rows.map((row) => (row.color === "green" ? { ...row, color: "white", value: lang === "en" ? "Exited just now" : "Arrêté à l'instant" } : row)) };
  }
  return content;
}

const zones: Record<string, string> = { "Los Angeles": "America/Los_Angeles", "New York": "America/New_York", London: "Europe/London", Tokyo: "Asia/Tokyo", Sydney: "Australia/Sydney" };

/** The clocks of the sample, set to the real time. */
export function tell(content: WidgetContent, lang: "en" | "fr"): WidgetContent {
  return {
    ...content,
    rows: content.rows?.map((row) => {
      const timeZone = zones[row.label];
      if (!timeZone) return row;
      const now = new Date();
      const hour = Number(now.toLocaleString("en", { timeZone, hour: "numeric", hourCycle: "h23" }));
      const isDay = hour >= 7 && hour < 20;
      return { ...row, value: now.toLocaleString(lang, { timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }), icon: isDay ? "sun.max.fill" : "moon.fill", color: isDay ? "yellow" : "indigo" };
    }),
  };
}
