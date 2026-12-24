// The parts of the lists that vite.config.ts makes.
declare module "*/widgets.json?names" {
  const names: { id: string; name: import("./strings").Pair }[];
  export default names;
}
declare module "*/widgets.json?band" {
  const band: import("./lib/widgets").Widget[];
  export default band;
}
declare module "*/releases.json?latest" {
  const latest: { version: string; dmg: string; size: number };
  export default latest;
}
