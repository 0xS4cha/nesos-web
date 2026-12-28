import { useEffect, useRef, useState } from "react";
import { linkOf, pictureOf, readLink } from "../lib/keepsake";
import { useLang } from "../lib/i18n";
import { useScene } from "../lib/island";
import { Blob } from "./Blob";
import { CompanionForm, useGaze, type CompanionProps } from "./Companion";
import { button, DownloadLink, Title } from "./ui";

/** Makes a companion from a name, to keep or to send. */
export function CompanionPage({ friend, name, onName, onColor }: CompanionProps) {
  const { t, lang } = useLang();
  const maker = useRef<HTMLElement>(null), figure = useRef<HTMLDivElement>(null), live = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState<"" | "yes" | "no">("");
  const [canShare, setCanShare] = useState(false);
  useScene(maker, "companion");
  useScene(live, "player");
  const { gazeX, gazeY } = useGaze(figure);
  const link = linkOf(friend, lang);

  // A link someone sent: its companion comes in.
  useEffect(() => {
    const open = () => {
      const sent = readLink(location.hash);
      if (!sent) return;
      onName(sent.name);
      onColor(sent.color);
    };
    open();
    addEventListener("hashchange", open);
    return () => removeEventListener("hashchange", open);
  }, [onName, onColor]);
  // Only where the finger is: on a computer, saving and copying are quicker.
  useEffect(() => setCanShare("share" in navigator && matchMedia("(pointer: coarse)").matches), []);
  useEffect(() => setCopied(""), [link]);

  const save = async () => {
    const address = URL.createObjectURL(await pictureOf(friend));
    Object.assign(document.createElement("a"), { href: address, download: `${friend.name.replace(/[^\p{L}\p{N} _-]/gu, "") || "Nesos"}.png` }).click();
    setTimeout(() => URL.revokeObjectURL(address), 10_000);
  };
  const copy = () => navigator.clipboard.writeText(link).then(() => setCopied("yes"), () => setCopied("no"));
  // Closing the sheet is not an error.
  const share = () => navigator.share({ title: friend.name, url: link }).catch(() => {});

  return (
    <>
      <section ref={maker} className="grid min-h-svh items-center gap-x-gutter gap-y-10 px-edge pt-[clamp(9rem,14vw,13rem)] pb-edge md:grid-cols-2">
        <div>
          <h1 className="text-[clamp(2.6rem,min(6.2vw,12svh),7rem)] leading-[0.98] tracking-[-0.03em] text-balance">{t("makerTitle")}</h1>
          <p className="mt-6 max-w-[42ch] text-lead">{t("makerText")}</p>
          <CompanionForm friend={friend} name={name} onName={onName} onColor={onColor} />
          <div className="mt-8 flex flex-wrap gap-3">
            {canShare && <button type="button" onClick={share} className={`${button} bg-black text-white hover:bg-neutral-700`}>{t("makerShare")}</button>}
            <button type="button" onClick={save} className={`${button} ${canShare ? "bg-pale hover:bg-neutral-300" : "bg-black text-white hover:bg-neutral-700"}`}>{t("makerSave")}</button>
            <button type="button" onClick={copy} className={`${button} bg-pale hover:bg-neutral-300`}><span aria-live="polite">{t(copied === "yes" ? "makerCopied" : "makerCopy")}</span></button>
          </div>
          {copied === "no" && <p className="mt-4 text-base" role="status">{t("makerFailed")} <span className="break-all select-all">{link}</span></p>}
          <p className="mt-4 max-w-[52ch] text-base text-soft">{t("makerNote")}</p>
        </div>
        <div ref={figure} className="max-md:order-first"><Blob friend={friend} gazeX={gazeX} gazeY={gazeY} label={t("blobAlt")} className="mx-auto block max-h-[70svh] w-full max-md:max-w-56" /></div>
      </section>
      <section ref={live} className="px-edge py-section">
        <Title>{t("makerLive")}</Title>
        <p className="mt-6 max-w-[52ch] text-lead">{t("makerLiveText")}</p>
        <DownloadLink className="mt-10" />
        <p className="mt-2.5 text-base text-soft">{t("needs")}</p>
      </section>
    </>
  );
}
