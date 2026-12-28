/** Each page is a file of its own, fetched when someone is about to open it. */
const files = {
  home: () => import("../components/HomePage").then((file) => file.HomePage),
  download: () => import("../components/DownloadPage").then((file) => file.DownloadPage),
  changelog: () => import("../components/Changelog").then((file) => file.Changelog),
  privacy: () => import("../components/PrivacyPage").then((file) => file.PrivacyPage),
  companion: () => import("../components/CompanionPage").then((file) => file.CompanionPage),
  widgets: () => import("../components/HubPage").then((file) => file.HubPage),
  guide: () => import("../components/GuidePage").then((file) => file.GuidePage),
  widget: () => import("../components/WidgetPage").then((file) => file.WidgetPage),
};
type Page = keyof typeof files;
type Views = { [Name in Page]: Awaited<ReturnType<(typeof files)[Name]>> };
const views: Partial<Views> = {};

/** A page can only be drawn once this is done. */
export async function load(page: Page) {
  if (!views[page]) Object.assign(views, { [page]: await files[page]() });
}
export const loadAll = () => Promise.all((Object.keys(files) as Page[]).map(load));

export function viewOf<Name extends Page>(page: Name): Views[Name] {
  const view = views[page];
  if (!view) throw new Error(`The page ${page} is not loaded`);
  return view;
}
