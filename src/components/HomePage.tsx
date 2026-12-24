import type { ColorName } from "../strings";
import type { Friend } from "./Blob";
import { Companion } from "./Companion";
import { End } from "./End";
import { Faq } from "./Faq";
import { Features } from "./Features";
import { Hero } from "./Hero";
import { Install, Privacy } from "./Install";
import { LockScreen } from "./LockScreen";
import { Scripts } from "./Scripts";
import { Story } from "./Story";
import { Support } from "./Support";
import { WidgetBand } from "./WidgetBand";

export function HomePage(companion: { friend: Friend; name: string; onName: (name: string) => void; onColor: (color: ColorName) => void }) {
  return (
    <>
      <Hero />
      <Story />
      <Features />
      <LockScreen />
      <WidgetBand />
      <Companion {...companion} />
      <Scripts />
      <Privacy />
      <Install />
      <Faq />
      <Support />
      <End />
    </>
  );
}
