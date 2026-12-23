import releases from "../releases.json";

export type Release = { version: string; date: string; page: string; dmg: string | null; size: number | null; sections: { title: string; lines: string[] }[] };

/** Newest first. Written by sync-releases.mjs, which checks that the first one has a disk image. */
export const versions = releases as Release[];
export const latest = versions[0] as Release & { dmg: string; size: number };

let started = false;
/** Whether this visit started the download, so that the page can say so. */
export const hasStarted = () => started;

export const isMac = () => /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints <= 1;

/** Only on a Mac: on a phone the file is of no use, and the page still explains the steps. */
export function startDownload() {
  if (!isMac()) return;
  started = true;
  const link = document.createElement("a");
  link.href = latest.dmg;
  link.click();
}
