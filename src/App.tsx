import { MotionConfig } from "motion/react";
import { useState, type ComponentProps } from "react";
import type { HomePage } from "./components/HomePage";
import { Footer } from "./components/End";
import { Island } from "./components/Island";
import { MenuBar } from "./components/MenuBar";
import { Passage } from "./components/Passage";
import { IslandProvider } from "./lib/island";
import { viewOf } from "./lib/pages";
import { SiteProvider, useSite, type Place, type Route } from "./lib/router";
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
        <Page route={route} companion={{ friend, name, onName: setName, onColor: setColor }} />
      </main>
      <Footer />
    </>
  );
}

function Page({ route, companion }: { route: Route; companion: ComponentProps<typeof HomePage> }) {
  if (route.page === "home") {
    const Home = viewOf(route.page);
    return <Home {...companion} />;
  }
  if (route.page === "companion") {
    const Maker = viewOf(route.page);
    return <Maker {...companion} />;
  }
  if (route.page === "widget") {
    const Widget = viewOf(route.page);
    return <Widget key={route.id} id={route.id} />;
  }
  if (route.page === "guide") {
    const Guide = viewOf(route.page);
    return <Guide key={route.id} id={route.id} />;
  }
  const Other = viewOf(route.page);
  return <Other />;
}
