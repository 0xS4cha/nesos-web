import newest from "../releases.json?latest";

export type Release = { version: string; date: string; page: string; dmg: string | null; size: number | null; sections: { title: string; lines: string[] }[] };

/** sync-releases.mjs checks that it has a disk image. */
export const latest = newest;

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
