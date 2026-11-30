import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { HIGHLIGHTS, IMAGES } from "@/lib/site-data";

export default function Highlights() {
  return (
    <section className="pb-16 md:pb-24">
      <div className="shell">
        <Reveal>
          <div className="liquid grid overflow-hidden rounded-[30px] md:grid-cols-2 md:rounded-[36px]">
            <div className="relative min-h-[320px] md:min-h-[560px]">
              <Image
                src={IMAGES.model}
                alt="The students' model of SEED's hotel buildings, villas and gardens"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="mono absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-2 text-forest backdrop-blur">
                The students' model
              </span>
            </div>

            <div className="p-7 md:p-12">
              <span className="mono rounded-full bg-sun-pale px-3.5 py-2 text-forest/80">Highlights</span>
              <h2 className="display mt-6 text-[2.1rem] leading-[1.03] text-forest sm:text-4xl lg:text-[3rem]">
                Every feature has a job.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-forest/80">
                Nothing at SEED is there just for looks. Each feature helps guests, helps the
                environment, and earns or saves money.
              </p>

              <ul className="mt-7 space-y-5">
                {HIGHLIGHTS.map((point) => (
                  <li key={point.title} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-leaf" />
                    <div>
                      <p className="text-[15px] font-medium text-forest">{point.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-forest/72">{point.text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <Link
                to="/facilities"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sand transition-colors duration-300 hover:bg-forest-soft"
              >
                <span className="mono">See every attraction</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}