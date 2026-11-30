import { Link } from "@tanstack/react-router";
import Reveal from "@/components/site/Reveal";
import { STATS } from "@/lib/site-data";

const TINTS = ["bg-sun-pale", "bg-leaf-pale"];

export default function Intro() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 dotted opacity-40" />
      <div className="shell relative">
        <div className="grid gap-12 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-6">
            <Reveal>
              <span className="mono rounded-full bg-leaf-pale px-3.5 py-2 text-leaf-deep">The idea</span>
              <h2 className="display mt-6 text-[2.3rem] leading-[1.02] text-forest sm:text-5xl lg:text-[3.6rem]">
                A great holiday and a healthy planet, together.
              </h2>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-forest/80 md:text-base">
                SEED has everything you would expect from a five-star resort: places to stay,
                restaurants, a beach, sports and rides. The difference is that it was designed to
                show guests how to live a little more sustainably. Fifteen students at Bright Riders
                School worked on it from April to the end of November, and built a detailed model of
                the resort.
              </p>
              <Link to="/facilities" className="mono link-grow mt-8 inline-block text-leaf">
                See all 20 attractions
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-3 md:col-span-6 md:gap-4">
            {STATS.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 80} className="h-full">
                <div className={`glassy h-full rounded-[24px] p-5 md:p-6 ${TINTS[index % 4]}`}>
                  <p className="display text-4xl leading-none text-forest md:text-5xl">
                    {stat.value}
                    <span className="mono ml-1.5 align-top text-forest/62">{stat.unit}</span>
                  </p>
                  <p className="mt-3 text-[13px] leading-snug text-forest/76">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}