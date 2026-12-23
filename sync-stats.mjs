// npm run stats: adds the public numbers of Nesos for today to stats.json. The site does not show them.
// GitHub only gives totals, so the numbers of a day are what changed since the day before.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const file = new URL("stats.json", import.meta.url);
const days = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [];
const headers = process.env.GH_TOKEN ? { authorization: `Bearer ${process.env.GH_TOKEN}` } : {};
const read = async (path) => {
  const response = await fetch(`https://api.github.com/repos/0xS4cha/nesos${path}`, { headers });
  if (!response.ok) throw new Error(`GitHub: ${response.status}`);
  return response.json();
};

const date = new Date().toISOString().slice(0, 10);
if (days.at(-1)?.date === date) {
  console.log("Today is already there");
} else {
  const [repository, releases] = await Promise.all([read(""), read("/releases?per_page=100")]);
  const count = (pattern) => releases.flatMap(({ assets }) => assets).filter(({ name }) => pattern.test(name)).reduce((sum, asset) => sum + asset.download_count, 0);
  days.push({
    date, stars: repository.stargazers_count, downloads: count(/\.(dmg|zip)$/),
    // Each Nesos that runs reads this file when it opens, then once a day.
    updateChecks: count(/^appcast\.xml$/),
  });
  writeFileSync(file, `[\n${days.map((day) => ` ${JSON.stringify(day)}`).join(",\n")}\n]\n`);
  const [before, now] = [days.at(-2), days.at(-1)];
  console.log(before ? `Since ${before.date}: ${now.downloads - before.downloads} downloads, ${now.updateChecks - before.updateChecks} update checks` : `First day: ${JSON.stringify(now)}`);
}
