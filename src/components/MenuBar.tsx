import { useLang } from "../lib/i18n";
import { copyOf, Go, remember, useSite } from "../lib/router";
import { GetNesos, Mark, REPO } from "./ui";

const link = "py-1.5 underline-offset-4 hover:underline";

/** The top of the page is a menu bar: the island hangs in its middle. */
export function MenuBar() {
  const { lang, setLang, t } = useLang();
  const { route } = useSite();
  const home = { page: "home" } as const;
  const other = lang === "en" ? "fr" : "en";
  // The address of this link only serves without the script, and for a new tab.
  const language = (className: string, short: boolean) => (
    <a
      href={copyOf({ lang: other, route })} hrefLang={other} lang={other} className={`${link} ${className}`}
      aria-label={short ? (other === "fr" ? "FR, français" : "EN, English") : undefined}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return remember(other);
        event.preventDefault();
        setLang(other);
      }}
    >
      {short ? other.toUpperCase() : other === "fr" ? "Français" : "English"}
    </a>
  );
  return (
    <>
      <a href="#main" className="fixed top-1.5 left-1.5 z-50 -translate-y-20 bg-white px-3 py-1.5 focus:translate-y-0">{t("skip")}</a>
      <header className="fixed inset-x-0 top-0 z-30 flex h-11 items-center justify-between bg-white/85 px-4 text-base backdrop-blur-xl md:px-5">
        <nav aria-label={t("menu")} className="flex items-center gap-4 md:gap-5">
          <Go to={home} className={`${link} flex items-center gap-2 font-bold`} data-home>
            <Mark className="h-5 w-6" /><span className="max-md:sr-only">Nesos</span>
          </Go>
          {language("md:hidden", true)}
          <Go to={home} hash="features" className={`${link} max-[1360px]:hidden`}>{t("navFeatures")}</Go>
          <Go to={{ page: "widgets" }} className={`${link} max-md:hidden`} data-nav-widgets>{t("navWidgets")}</Go>
          <Go to={home} hash="faq" className={`${link} max-[1360px]:hidden`}>FAQ</Go>
        </nav>
        <div className="flex items-center gap-5">
          {language("max-md:hidden", false)}
          <a href={REPO} className={`${link} max-[1360px]:hidden`}>GitHub</a>
          <GetNesos className={`${link} font-bold`}>{t("getShort")}</GetNesos>
        </div>
      </header>
    </>
  );
}
