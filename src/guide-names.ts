import type { Pair } from "./strings";

/** The guides, without their text: every page of the site loads this list. The text is in guides.ts. */
export const guides = [
  { id: "notchnook-alternative", name: ["NotchNook alternative", "Alternative à NotchNook"], title: ["Free NotchNook alternative for Mac, open source · Nesos", "Alternative gratuite à NotchNook sur Mac · Nesos"] },
  { id: "mac-without-notch", name: ["On a Mac without a notch", "Sur un Mac sans encoche"], title: ["Dynamic Island on a Mac without a notch · Nesos", "Dynamic Island sur un Mac sans encoche · Nesos"] },
  { id: "macbook-notch", name: ["What the MacBook notch is for", "À quoi sert l'encoche du MacBook"], title: ["What is the MacBook notch for, and how to use it · Nesos", "À quoi sert l'encoche du MacBook et comment l'utiliser"] },
  { id: "claude-code-notch", name: ["Claude Code and Codex in the notch", "Claude Code et Codex dans l'encoche"], title: ["Claude Code and Codex in your Mac's notch · Nesos", "Claude Code et Codex dans l'encoche du Mac · Nesos"] },
] as const satisfies readonly { id: string; name: Pair; title: Pair }[];

export type GuideId = (typeof guides)[number]["id"];
export const isGuide = (id: string): id is GuideId => guides.some((guide) => guide.id === id);
