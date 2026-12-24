import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode, type RefObject } from "react";
import { ScrollTrigger, useGSAP } from "./gsap";
import { useSite } from "./router";
import type { WidgetContent } from "./widgets";

export type Scene = "idle" | "player" | "call" | "timer" | "file" | "event" | "message" | "companion" | "notify" | "run" | "done" | "ask" | "widget";
export type WidgetScene = { key: string; content: WidgetContent; act?: (action: string, typed: string) => void };

type IslandState = {
  shown: Scene;
  /** What the section on screen shows. */
  setScene: (scene: Scene) => void;
  /** The widget of the "widget" scene. */
  widget: WidgetScene | null;
  setWidget: (widget: WidgetScene) => void;
  /** What a script shows: it wins over the section until it ends. */
  hold: (scene: Scene | null) => void;
  /** Called with the answer to a question. */
  answer: (allowed: boolean) => void;
  onAnswer: (listener: ((allowed: boolean) => void) | null) => void;
};
const Context = createContext<IslandState | null>(null);

export function IslandProvider({ children }: { children: ReactNode }) {
  const { lang } = useSite();
  const [scene, setScene] = useState<Scene>("idle"), [held, hold] = useState<Scene | null>(null);
  const [widget, setWidget] = useState<WidgetScene | null>(null);
  const [listener, setListener] = useState<{ call: (allowed: boolean) => void } | null>(null);
  const onAnswer = useCallback((call: ((allowed: boolean) => void) | null) => setListener(call && { call }), []);
  const answer = useCallback((allowed: boolean) => listener?.call(allowed), [listener]);

  // Sections change height with the fonts and the language.
  useEffect(() => {
    let isCurrent = true;
    document.fonts.ready.then(() => isCurrent && ScrollTrigger.refresh());
    return () => { isCurrent = false; };
  }, [lang]);

  const value = useMemo(() => ({ shown: held ?? scene, setScene, widget, setWidget, hold, answer, onAnswer }), [held, scene, widget, answer, onAnswer]);
  return <Context value={value}>{children}</Context>;
}

export function useIsland() {
  const context = useContext(Context);
  if (!context) throw new Error("useIsland needs an IslandProvider");
  return context;
}

/** Shows `scene` in the island while this section is in the middle of the screen. */
export function useScene(section: RefObject<HTMLElement | null>, scene: Scene, onLeave?: () => void) {
  const { setScene } = useIsland();
  const [isActive, setActive] = useState(false);
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: section.current, start: "top 55%", end: "bottom 55%",
      onToggle: (self) => {
        setActive(self.isActive);
        if (self.isActive) setScene(scene);
        else onLeave?.();
      },
    });
  });
  return isActive;
}

/** Shows a widget in the island while this section is in the middle of the screen. */
export function useWidgetScene(section: RefObject<HTMLElement | null>, widget: WidgetScene) {
  const { setWidget } = useIsland();
  const isActive = useScene(section, "widget");
  useEffect(() => {
    if (isActive) setWidget(widget);
  }, [isActive, widget, setWidget]);
  return isActive;
}
