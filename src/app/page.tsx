import { Hero } from "@/components/sections/Hero";
import { Arrival } from "@/components/sections/Arrival";
import { Bay } from "@/components/sections/Bay";
import { Rooms } from "@/components/sections/Rooms";
import { Ember } from "@/components/sections/Ember";
import { DayTimeline } from "@/components/sections/DayTimeline";
import { Gallery } from "@/components/sections/Gallery";
import { Staying } from "@/components/sections/Staying";
import { Reserve } from "@/components/sections/Reserve";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Arrival />
      <Bay />
      <Rooms />
      <Ember />
      <DayTimeline />
      <Gallery />
      <Staying />
      <Reserve />
      <Footer />
    </main>
  );
}
