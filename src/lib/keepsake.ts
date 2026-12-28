import type { Friend } from "../components/Blob";
import { colors, type ColorName } from "../strings";
import { outline, shapeOf } from "./companion";
import { hrefOf } from "./router";
import type { Lang } from "./translate";

/** The name is after "#", which browsers never send to the server. */
export const linkOf = ({ name, color }: Friend, lang: Lang) =>
  `${typeof location === "undefined" ? "" : location.origin}${hrefOf({ lang, route: { page: "companion" } })}#${new URLSearchParams({ name, color })}`;

export function readLink(hash: string): Friend | null {
  const sent = new URLSearchParams(hash.slice(1));
  const name = [...(sent.get("name") ?? "")].slice(0, 16).join("").trim(), color = sent.get("color") ?? "";
  return name ? { name, color: Object.hasOwn(colors, color) ? (color as ColorName) : "black" } : null;
}

const SIDE = 1200;
/** A square picture of the companion, with its name. */
export async function pictureOf({ name, color }: Friend): Promise<globalThis.Blob> {
  const canvas = Object.assign(document.createElement("canvas"), { width: SIDE, height: SIDE });
  const page = canvas.getContext("2d")!;
  const family = "'Figtree Variable', sans-serif";
  await document.fonts.load(`600 100px ${family}`, name);
  page.fillStyle = "#fff";
  page.fillRect(0, 0, SIDE, SIDE);

  const { spacing, height, tilt } = shapeOf(name);
  page.save();
  page.translate(SIDE / 2, 470);
  page.scale(19, 19);
  page.fillStyle = colors[color];
  page.fill(new Path2D(outline(shapeOf(name), 0)));
  page.fillStyle = color === "black" ? "#fff" : "#12121a";
  for (const side of [-1, 1]) {
    page.save();
    page.translate(side * spacing, -1.5);
    page.rotate(tilt);
    page.beginPath();
    page.roundRect(-1.8, -height / 2, 3.6, height, 1.8);
    page.fill();
    page.restore();
  }
  page.restore();

  page.textAlign = "center";
  page.fillStyle = "#000";
  let size = 130;
  const fit = () => { page.font = `600 ${size}px ${family}`; return page.measureText(name).width > SIDE - 160; };
  while (fit() && size > 40) size -= 6;
  page.fillText(name, SIDE / 2, 985);
  page.font = `500 38px ${family}`;
  page.fillStyle = "#5c5c5f";
  page.fillText("nesos.sacha-dev.me/companion", SIDE / 2, 1110);
  return new Promise((resolve, reject) => canvas.toBlob((picture) => (picture ? resolve(picture) : reject(new Error("No picture"))), "image/png"));
}
