import { motion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { ScrollTrigger } from "../lib/gsap";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { faq } from "../strings";
import { Title } from "./ui";

/** Turns [text](url) into a link. */
function linked(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return link ? <a key={index} href={link[2]} className="underline underline-offset-4 hover:no-underline">{link[1]}</a> : part;
  });
}

export function Faq() {
  const { t, say } = useLang();
  const section = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useScene(section, "idle");
  return (
    <section ref={section} id="faq" className="two-columns-reverse items-start gap-y-10 px-edge pt-section">
      <Title className="text-[clamp(2.25rem,4vw,4.25rem)] leading-[1.02] tracking-[-0.022em]">{t("faqTitle")}</Title>
      <div className="grid gap-2.5">
        {faq.map(({ question, answer }, index) => {
          const isOpen = open === index;
          return (
            <div key={index} className="rounded-2xl bg-pale">
              <h3>
                <button type="button" id={`q${index}`} aria-expanded={isOpen} aria-controls={`a${index}`} onClick={() => setOpen(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 rounded-2xl px-5.5 py-4.5 text-left text-[clamp(1.15rem,1.5vw,1.4rem)] leading-snug font-semibold">
                  {say(question)}
                  <motion.svg viewBox="0 0 16 16" className="size-4 shrink-0" stroke="currentColor" strokeWidth="2" aria-hidden="true" initial={false} animate={{ rotate: isOpen ? 45 : 0 }}><path d="M8 0v16M0 8h16" /></motion.svg>
                </button>
              </h3>
              <motion.div id={`a${index}`} role="region" aria-labelledby={`q${index}`} inert={!isOpen} className="overflow-hidden" initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }} transition={{ type: "spring", visualDuration: 0.35, bounce: 0 }} onAnimationComplete={() => ScrollTrigger.refresh()}>
                <p className="max-w-[62ch] px-5.5 pb-5.5">{linked(say(answer))}</p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
