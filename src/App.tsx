import { MotionConfig } from "motion/react";
import { useState } from "react";
import { Changelog } from "./components/Changelog";
import { Companion } from "./components/Companion";
import { DownloadPage } from "./components/DownloadPage";
import { End, Footer } from "./components/End";
import { Faq } from "./components/Faq";
import { Features } from "./components/Features";
import { Hero } from "./components/Hero";
import { HubPage } from "./components/HubPage";
import { Install, Privacy } from "./components/Install";
import { Island } from "./components/Island";
import { LockScreen } from "./components/LockScreen";
import { MenuBar } from "./components/MenuBar";
import { Passage } from "./components/Passage";
import { Scripts } from "./components/Scripts";
import { PrivacyPage } from "./components/PrivacyPage";
import { Story } from "./components/Story";
import { Support } from "./components/Support";
import { WidgetBand } from "./components/WidgetBand";
import { WidgetPage } from "./components/WidgetPage";
import { IslandProvider } from "./lib/island";
import { SiteProvider, useSite, type Place } from "./lib/router";
import type { ColorName } from "./strings";

export function App({ place }: { place: Place }) {
  return (
    <MotionConfig reducedMotion="user">
      <SiteProvider initial={place}>
        <IslandProvider><Pages /></IslandProvider>
      </SiteProvider>
    </MotionConfig>
  );
}

function Pages() {
  const { route } = useSite();
  const [name, setName] = useState("Nilo");
  const [color, setColor] = useState<ColorName>("black");
  const friend = { name: name.trim() || "Nesos", color };
  return (
    <>
      <MenuBar />
      <Island friend={friend} />
      <Passage />
      <main id="main" tabIndex={-1} className="outline-none">
        {route.page === "home" && (
          <>
            <Hero />
            <Story />
            <Features />
            <LockScreen />
            <WidgetBand />
            <Companion friend={friend} name={name} onName={setName} onColor={setColor} />
            <Scripts />
            <Privacy />
            <Install />
            <Faq />
            <Support />
            <End />
          </>
        )}
        {route.page === "download" && <DownloadPage />}
        {route.page === "changelog" && <Changelog />}
        {route.page === "privacy" && <PrivacyPage />}
        {route.page === "widgets" && <HubPage />}
        {route.page === "widget" && <WidgetPage key={route.id} id={route.id} />}
      </main>
      <Footer />
    </>
  );
}
