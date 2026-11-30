import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { FACILITIES } from "@/lib/site-data";

export default function FacilityStrip() {
  return (
    <section className="relative overflow-hidden bg-sand-deep py-16 md:py-24">
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-sun/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-leaf/10 blur-3xl" />

      <div className="shell relative">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="mono rounded-full bg-leaf-pale px-3.5 py-2 text-leaf-deep">Attractions</span>
              <h2 className="display mt-5 max-w-xl text-[2.1rem] leading-[1.05] text-forest sm:text-5xl">
                Twenty things to see and do.
              </h2>
            </div>
            <Link to="/facilities" className="mono link-grow flex items-center gap-2 text-leaf">
              All attractions
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FACILITIES.map((item, index) => (
            <Reveal key={item.code} delay={(index % 4) * 60} className="h-full">
              <Link
                to="/facilities"
                className="liquid group flex h-full flex-col rounded-[20px] p-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-44px_rgba(19,48,31,0.75)]"
              >
                <div className="flex items-center justify-between">
                  <span className="mono-sm text-forest/50">{item.code}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-forest/45 transition-colors duration-300 group-hover:text-leaf"
                    strokeWidth={2}
                  />
                </div>
                <p className="display mt-3 text-[1.15rem] leading-tight text-forest">{item.name}</p>
                <p className="mt-1.5 flex-1 text-[12.5px] leading-relaxed text-forest/72">{item.blurb}</p>
                <p className="mono-sm mt-3 text-forest/58">{item.tags.join(" · ")}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}