import { useEffect, useState } from "react";
import { lyrics } from "../strings";
import { useLang } from "./i18n";
import type { Scene } from "./island";

export type Demo = ReturnType<typeof useDemo>;
const LENGTH = 200, PER_LINE = 5;

/** What the island pretends to follow. It lives above the scenes, so that a timer goes on while another one shows. */
export function useDemo(shown: Scene) {
  const { lang } = useLang();
  const [song, setSong] = useState(72), [isPlaying, setPlaying] = useState(true);
  const [call, setCall] = useState(247), [isMuted, setMuted] = useState(false);
  const [timer, setTimer] = useState({ left: 709, total: 1200 }), [isHolding, setHolding] = useState(false);
  const [file, setFile] = useState(0), [run, setRun] = useState(0);

  useEffect(() => {
    const tick = setInterval(() => {
      if (document.hidden) return;
      if (isPlaying) setSong((now) => (now + 1) % LENGTH);
      if (!isHolding) setTimer((now) => ({ ...now, left: Math.max(0, now.left - 1) }));
      if (shown === "call") setCall((now) => now + 1);
    }, 1000);
    return () => clearInterval(tick);
  }, [isPlaying, isHolding, shown]);

  useEffect(() => {
    if (shown !== "file") return;
    setFile(0);
    const tick = setInterval(() => setFile((now) => {
      if (now >= 99) clearInterval(tick);
      return Math.min(100, now + 1);
    }), 45);
    return () => clearInterval(tick);
  }, [shown, run]);

  const lines = lyrics[lang === "en" ? 0 : 1];
  const line = Math.floor(song / PER_LINE);
  return {
    song, line, lyric: lines[line % lines.length], isPlaying, call, isMuted, left: timer.left, total: timer.total, isHolding, file,
    togglePlay: () => setPlaying((now) => !now),
    skip: (step: number) => setSong((now) => ((Math.floor(now / PER_LINE) + step) * PER_LINE + LENGTH) % LENGTH),
    toggleMute: () => setMuted((now) => !now),
    addMinute: () => setTimer(({ left, total }) => ({ left: left + 60, total: Math.max(total, left + 60) })),
    toggleHold: () => setHolding((now) => !now),
    replay: () => setRun((now) => now + 1),
  };
}
