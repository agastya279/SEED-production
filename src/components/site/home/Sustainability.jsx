import Reveal from "@/components/site/Reveal";
import { SYSTEMS, TARGETS } from "@/lib/site-data";

export default function Sustainability() {
  return (
    <section className="relative overflow-hidden bg-forest py-20 text-sand md:py-28">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-leaf/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sun/12 blur-3xl" />

      <div className="shell relative grid gap-12 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <Reveal>
            <span className="mono rounded-full bg-sand/10 px-3.5 py-2 text-sun">Our green commitment</span>
            <h2 className="display mt-6 text-[2.2rem] leading-[1.03] sm:text-5xl">
              Sustainability at every step.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-sand/88">
              In the UAE, keeping buildings cool uses more electricity than almost anything else.
              SEED cools smarter with EcoBreeze, and makes clean power from sun, wind and the
              movement of water in the water sports area.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {TARGETS.map((tile, index) => (
              <Reveal key={tile.label} delay={index * 70}>
                <div className="liquid-dark h-full rounded-[20px] p-4">
                  <p className="display text-2xl text-sand">{tile.value}</p>
                  <p className="mt-1.5 text-[12px] leading-snug text-sand/78">{tile.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          {SYSTEMS.map((system, index) => (
            <Reveal key={system.label} delay={index * 80}>
              <div className="grid grid-cols-12 items-baseline gap-x-4 gap-y-1 border-t border-sand/15 py-5">
                <span className="mono col-span-12 text-sand/65 sm:col-span-3">{system.label}</span>
                <span className="display col-span-12 text-2xl text-sand sm:col-span-4">{system.value}</span>
                <span className="col-span-12 text-[13px] leading-snug text-sand/82 sm:col-span-5">
                  {system.detail}
                </span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={120}>
            <p className="mt-6 text-[13px] leading-relaxed text-sand/65">
              These are targets compared with a normal resort. Savings from EcoBreeze will be
              measured once the resort is running.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}