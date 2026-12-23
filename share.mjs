// npm run share: takes the sharing picture of each widget with Chrome, after a build.
// src/share.json remembers what each one shows, so that only those that changed are taken again.
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";
import { cards } from "./.ssr/entry-server.js";

const folder = "public/share", list = "src/share.json", page = "dist/share-card.html";
const chrome = [process.env.CHROME, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((path) => path && existsSync(path));

const known = existsSync(list) ? JSON.parse(readFileSync(list, "utf8")) : {};
const wanted = Object.fromEntries(cards.map(({ name, html }) => [name, createHash("sha256").update(html).digest("hex").slice(0, 10)]));
const stale = cards.filter(({ name }) => known[name] !== wanted[name] || !existsSync(`${folder}/${name}.png`));

mkdirSync(folder, { recursive: true });
for (const file of readdirSync(folder)) if (file.endsWith(".png") && !wanted[file.slice(0, -4)]) rmSync(`${folder}/${file}`);
if (stale.length) await take(stale);
writeFileSync(list, JSON.stringify(wanted, null, 1) + "\n");
console.log(`Took ${stale.length} of ${cards.length} pictures`);

async function take(todo) {
  if (!chrome) throw new Error("Chrome is missing. Give its path in CHROME.");
  const style = readdirSync("dist/assets").find((name) => name.endsWith(".css"));
  const base = process.env.SITE_BASE ?? "/";
  const server = await preview({ preview: { port: 4180, host: "127.0.0.1" }, logLevel: "error" });
  const profile = mkdtempSync(join(tmpdir(), "nesos-share-"));
  const browser = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  try {
    const port = await new Promise((resolve, reject) => {
      let said = "";
      setTimeout(() => reject(new Error(`Chrome did not start: ${said}`)), 20_000).unref();
      browser.on("error", reject);
      browser.stderr.on("data", (part) => {
        said += part;
        const found = /ws:\/\/127\.0\.0\.1:(\d+)\//.exec(said);
        if (found) resolve(found[1]);
      });
    });
    const [tab] = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).filter(({ type }) => type === "page");
    const socket = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = () => reject(new Error("Chrome does not answer")); });
    let count = 0;
    const waiting = new Map();
    socket.onmessage = ({ data }) => {
      const { id, result, error } = JSON.parse(data);
      if (!waiting.has(id)) return;
      const { resolve, reject } = waiting.get(id);
      waiting.delete(id);
      if (error) reject(new Error(error.message)); else resolve(result);
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => { waiting.set(++count, { resolve, reject }); socket.send(JSON.stringify({ id: count, method, params })); });

    await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
    const address = `${server.resolvedUrls.local[0].replace(/\/$/, "").replace(base.replace(/\/$/, ""), "")}${base}share-card.html`;
    for (const { name, lang, html } of todo) {
      writeFileSync(page, `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${name}</title><link rel="stylesheet" href="${base}assets/${style}"><body>${html}</body></html>`);
      await send("Page.navigate", { url: address });
      const ready = `new Promise((done) => { const look = () => document.title === ${JSON.stringify(name)} && document.readyState === "complete" ? document.fonts.load("16px 'Figtree Variable'").then((fonts) => done(fonts.length)) : setTimeout(look, 20); look(); })`;
      let fonts = 0;
      // Changing page can cut the first question short.
      for (let turn = 0; turn < 20 && !fonts; turn++) fonts = (await send("Runtime.evaluate", { expression: ready, awaitPromise: true, returnByValue: true }).catch(() => null))?.result?.value ?? 0;
      if (!fonts) throw new Error(`${name}: the font did not load`);
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      writeFileSync(`${folder}/${name}.png`, Buffer.from(data, "base64"));
    }
    socket.close();
  } finally {
    const closed = new Promise((resolve) => browser.once("exit", resolve));
    if (browser.exitCode === null && browser.kill()) await closed;
    rmSync(page, { force: true });
    // Parts of Chrome can still write there for a moment. A leftover in the temporary folder is no reason to fail.
    try { rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 }); } catch (error) { console.warn(`Left ${profile}: ${error.code}`); }
    server.httpServer.closeAllConnections?.();
    await server.close();
  }
}
