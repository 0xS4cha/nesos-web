import { MotionConfig } from "motion/react";
import { useState } from "react";
import { Companion } from "./components/Companion";
import { End, Footer } from "./components/End";
import { Faq } from "./components/Faq";
import { Features } from "./components/Features";
import { Hero } from "./components/Hero";
import { Install, Privacy } from "./components/Install";
import { Island } from "./components/Island";
import { LockScreen } from "./components/LockScreen";
import { MenuBar } from "./components/MenuBar";
import { Scripts } from "./components/Scripts";
import { Story } from "./components/Story";
import { LangProvider, type Lang } from "./lib/i18n";
import { IslandProvider } from "./lib/island";
import type { ColorName } from "./strings";

export function App({ lang }: { lang: Lang }) {
  const [name, setName] = useState("Nilo");
  const [color, setColor] = useState<ColorName>("black");
  const friend = { name: name.trim() || "Nesos", color };
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider initial={lang}>
        <IslandProvider>
          <MenuBar />
          <Island friend={friend} />
          <main id="main">
            <Hero />
            <Story />
            <Features />
            <LockScreen />
            <Companion friend={friend} name={name} onName={setName} onColor={setColor} />
            <Scripts />
            <Privacy />
            <Install />
            <Faq />
            <End />
          </main>
          <Footer />
        </IslandProvider>
      </LangProvider>
    </MotionConfig>
  );
}
