import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "The team — SEED Resort" },
      {
        name: "description",
        content: "SEED was designed by 15 students at Bright Riders School, Abu Dhabi.",
      },
    ],
  }),
  component: ContactPage,
});

const CARDS = [
  {
    label: "the team",
    tint: "bg-sun-pale",
    lines: ["Bright Riders School, Abu Dhabi", "15 students", "April to the end of November", "amaysinghkanwar@gmail.com"],
  },
  {
    label: "the project",
    tint: "bg-leaf-pale",
    lines: ["Design Your Dream Resort", "Sustainable tourism and innovative resort development", "Bright Riders School, Abu Dhabi"],
  },
  {
    label: "elsewhere",
    tint: "bg-sky-pale",
    links: [
      { label: "Places to stay", to: "/rooms" },
      { label: "Attractions", to: "/facilities" },
      { label: "Booking", to: "/reserve" },
    ],
  },
];

function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-32 md:pt-40">
        <div className="pointer-events-none absolute inset-0 dotted opacity-30" />
        <div className="shell relative">
          <span className="mono rounded-full bg-leaf-pale px-3.5 py-1.5 text-leaf-deep">the team</span>
          <h1 className="display mt-6 text-[2.9rem] leading-[0.94] text-forest sm:text-7xl lg:text-[6rem]">
            Made by 15 students
            <br />
            <span className="italic text-leaf">at Bright Riders.</span>
          </h1>
          <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-forest/60 md:text-base">
            SEED started as a school project. This site shows how the students' idea could become a
            real resort, one that makes nature, technology and hospitality feel connected.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="mailto:amaysinghkanwar@gmail.com"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-forest px-7 py-4 text-sand transition-transform duration-300 hover:-translate-y-0.5 md:px-9 md:py-5"
            >
              <span className="mono">amaysinghkanwar@gmail.com</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("seed:open-aria"))}
              className="inline-flex items-center justify-center gap-3 rounded-full border border-forest/20 px-7 py-4 text-forest transition-colors duration-300 hover:border-leaf md:px-9 md:py-5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
              <span className="mono">Ask Aria a question</span>
            </button>
          </div>
        </div>
      </section>

      <section className="shell pb-20 pt-16 md:pb-28 md:pt-20">
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {CARDS.map((card, index) => (
            <Reveal key={card.label} delay={index * 80}>
              <div className={`glassy h-full rounded-[26px] p-6 md:p-7 ${card.tint}`}>
                <p className="mono text-forest/45">{card.label}</p>
                {card.lines && (
                  <div className="mt-4 space-y-2">
                    {card.lines.map((line) => (
                      <p key={line} className="text-[14px] leading-relaxed text-forest/75">{line}</p>
                    ))}
                  </div>
                )}
                {card.links && (
                  <div className="mt-4 space-y-2">
                    {card.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="link-grow block w-fit text-[14px] text-forest/75 hover:text-forest"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="display mt-16 max-w-3xl text-[1.7rem] leading-[1.25] text-forest/75 sm:text-3xl md:text-[2.3rem]">
            “SEED is not just a place to stay. It is a place where people experience sustainability.”
          </p>
          <p className="mono mt-5 text-forest/35">Bright Riders School</p>
        </Reveal>
      </section>
    </>
  );
}