import { useRef, type ComponentProps, type ReactNode } from "react";
import { gsap, MOVES, SplitText, useGSAP } from "../lib/gsap";
import { startDownload } from "../lib/download";
import { useLang } from "../lib/i18n";
import { Go } from "../lib/router";

export const REPO = "https://github.com/0xS4cha/nesos";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="196 246 632 522" className={className} fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M264 246h496a68 68 0 0 1 0 136H264a68 68 0 0 1 0-136zM614 416a190 176 0 1 0 0 352 190 176 0 1 0 0-352zM540 488a33 33 0 0 1 33 33v56a33 33 0 0 1-66 0v-56a33 33 0 0 1 33-33zM652 488a33 33 0 0 1 33 33v56a33 33 0 0 1-66 0v-56a33 33 0 0 1 33-33z" />
    </svg>
  );
}

export const button = "inline-flex min-h-13 items-center justify-center rounded-full px-7 py-2 font-semibold transition active:scale-97";

/** Starts the download, and opens the page that says what to do with the file. */
export function GetNesos(props: Omit<ComponentProps<typeof Go>, "to" | "onClick">) {
  return <Go to={{ page: "download" }} onClick={(event) => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey) startDownload(); }} {...props} />;
}

export function DownloadLink({ className = "" }: { className?: string }) {
  const { t } = useLang();
  return <GetNesos className={`${button} bg-black text-white hover:bg-neutral-700 ${className}`}>{t("get")}</GetNesos>;
}

/** Reads the little Markdown that texts and release notes use: [links](url), **bold** and `code`. */
export function rich(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\(https:[^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/).map((part, index) => {
    const link = /^\[([^\]]+)\]\((https:[^)]+)\)$/.exec(part);
    if (link) return <a key={index} href={link[2]} className="underline underline-offset-4 hover:no-underline">{link[1]}</a>;
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={index} className="font-semibold">{rich(part.slice(2, -2))}</strong>;
    if (/^`.+`$/.test(part)) return <code key={index} className="font-mono text-[0.9em]">{part.slice(1, -1)}</code>;
    return part;
  });
}

export function LightButton({ className = "", ...props }: ComponentProps<"button">) {
  return <button type="button" className={`${button} min-h-12 bg-white text-black hover:bg-neutral-300 ${className}`} {...props} />;
}

/** A section title whose lines rise into place the first time it is seen. */
export function Title({ children, className = "text-large" }: { children: string; className?: string }) {
  // The split changes the elements in the title: another text is another title.
  return <Lines key={children} className={className}>{children}</Lines>;
}

function Lines({ children, className }: { children: string; className: string }) {
  const title = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOVES, () => {
      SplitText.create(title.current, {
        type: "lines", mask: "lines", linesClass: "line", autoSplit: true,
        onSplit: ({ lines }) => gsap.from(lines, {
          yPercent: 115, duration: 0.9, stagger: 0.09, ease: "power4.out",
          scrollTrigger: { trigger: title.current, start: "top 88%", once: true },
        }),
      });
    });
  });
  return <h2 ref={title} className={className}>{children}</h2>;
}
