import type { Pair } from "../strings";

export type Lang = "en" | "fr";

export function translate(pair: Pair, lang: Lang) {
  if (lang === "en") return pair[0];
  // French puts a no-break space before these signs, so that they never start a line.
  return pair[1].replace(/ ([?!;])/g, "\u202f$1").replace(/ ([:%])/g, "\u00a0$1");
}
