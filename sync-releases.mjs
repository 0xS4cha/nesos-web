// npm run releases: copies the versions of github.com/0xS4cha/nesos, with their notes, to src/releases.json.
import { writeFileSync } from "node:fs";

const headers = process.env.GH_TOKEN ? { authorization: `Bearer ${process.env.GH_TOKEN}` } : {};
const response = await fetch("https://api.github.com/repos/0xS4cha/nesos/releases?per_page=100", { headers });
if (!response.ok) throw new Error(`GitHub: ${response.status}`);

/** The page of the download explains these. */
const SKIPPED = ["Install", "Notes"];

/** The site does not draw tables. The line that announces one goes with it. */
const withoutTables = (lines) => lines.filter((line, index) => !line.startsWith("|") && !(line.endsWith(":") && lines[index + 1]?.startsWith("|")));

const releases = (await response.json()).filter(({ draft, prerelease }) => !draft && !prerelease).map((release) => {
  const sections = release.body.replaceAll("\r", "").split(/^## /m).slice(1).map((part) => {
    const [title, ...lines] = part.split("\n");
    return { title: title.trim(), lines: withoutTables(lines.map((line) => line.trim()).filter((line) => line && !line.startsWith("SHA-256"))) };
  });
  const dmg = release.assets.find(({ name }) => /^Nesos-[\d.]+\.dmg$/.test(name));
  return {
    version: release.tag_name.replace(/^v/, ""), date: release.published_at.slice(0, 10), page: release.html_url,
    dmg: dmg?.browser_download_url ?? null, size: dmg?.size ?? null,
    sections: sections.filter(({ title, lines }) => !SKIPPED.includes(title) && lines.length),
  };
});
// The download button uses the first one.
if (!releases[0]?.dmg) throw new Error("The latest release has no disk image");
writeFileSync(new URL("src/releases.json", import.meta.url), JSON.stringify(releases, null, 1) + "\n");
console.log(`Wrote ${releases.length} releases, the latest is ${releases[0].version}`);
