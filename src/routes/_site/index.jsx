import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/home/Hero";
import Marquee from "@/components/site/Marquee";
import Intro from "@/components/site/home/Intro";
import Highlights from "@/components/site/home/Highlights";
import RoomHighlights from "@/components/site/home/RoomHighlights";
import FacilityStrip from "@/components/site/home/FacilityStrip";
import Learning from "@/components/site/home/Learning";
import Sustainability from "@/components/site/home/Sustainability";
import AriaPreview from "@/components/site/home/AriaPreview";
import { SERVICES } from "@/lib/site-data";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "SEED Resort — planting ideas, growing experiences" },
      {
        name: "description",
        content:
          "SEED is an eco resort designed by 15 students at Bright Riders School, Abu Dhabi: a greenhouse Ferris wheel, Pollinator Paradise, EcoBreeze cooling and 20 attractions.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={SERVICES} />
      <Intro />
      <Highlights />
      <RoomHighlights />
      <FacilityStrip />
      <Learning />
      <Sustainability />
      <AriaPreview />
    </>
  );
}