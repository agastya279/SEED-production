import { createFileRoute, Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { IMAGES } from "@/lib/site-data";

export const Route = createFileRoute("/_site/reserve")({
  head: () => ({
    meta: [
      { title: "Book a stay — SEED Resort" },
      {
        name: "description",
        content: "SEED is a school project, so there is no live booking yet. Here is what it is and how booking would work.",
      },
    ],
  }),
  component: ReservePage,
});

const FACTS = [
  { label: "Project", value: "Design Your Dream Resort" },
  { label: "School", value: "Bright Riders School" },
  { label: "Team", value: "15 students, Abu Dhabi" },
];

function ReservePage() {
  return (
    <section className="px-3 pt-24 md:px-5 md:pt-28">
      <div className="relative overflow-hidden rounded-[28px] bg-forest md:rounded-[40px]">
        <div className="relative h-[240px] w-full md:h-[340px]">
          <Image
            src={IMAGES.coconut}
            alt="The Coconut House in the students' scale model"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/30 via-forest/50 to-forest" />
        </div>

        <div className="relative px-5 pb-10 md:px-12 md:pb-14">
          <div className="-mt-14 md:-mt-20">
            <Reveal>
              <span className="mono inline-block rounded-full bg-sun px-3 py-1.5 text-forest">
                school project · no booking desk
              </span>
              <h1 className="display mt-6 max-w-3xl text-[2.4rem] leading-[0.96] text-sand sm:text-6xl lg:text-[4.4rem]">
                Booking is not open <span className="italic text-sun">yet.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-sand/70 md:text-base">
                SEED is a design study for the Design Your Dream Resort competition. Nothing here
                takes a payment or holds a room. The plan is for guests to check rooms, book and pay
                online, and receive digital passes for the attractions.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Link
                  to="/rooms"
                  className="w-full rounded-full bg-sand px-6 py-4 text-center text-forest transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
                >
                  <span className="mono">See stays and prices</span>
                </Link>
                <Link
                  to="/contact"
                  className="w-full rounded-full border border-sand/30 px-6 py-4 text-center text-sand transition-colors duration-300 hover:border-sun hover:text-sun sm:w-auto"
                >
                  <span className="mono">About the team</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {FACTS.map((fact) => (
                  <div key={fact.label} className="liquid-dark rounded-[20px] p-5">
                    <p className="mono text-sand/35">{fact.label}</p>
                    <p className="mt-2 text-[14px] text-sand/80">{fact.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}