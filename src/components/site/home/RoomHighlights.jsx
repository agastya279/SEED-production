import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { ROOMS } from "@/lib/site-data";

export default function RoomHighlights() {
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="mono rounded-full bg-leaf-pale px-3.5 py-2 text-leaf-deep">Places to stay</span>
              <h2 className="display mt-5 max-w-xl text-[2.1rem] leading-[1.05] text-forest sm:text-5xl">
                Stay close to nature.
              </h2>
            </div>
            <Link to="/rooms" className="mono link-grow flex items-center gap-2 text-leaf">
              Stays and prices
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROOMS.map((room, index) => (
            <Reveal key={room.slug} delay={index * 80} className="h-full">
              <Link
                to="/rooms"
                className="liquid group block h-full overflow-hidden rounded-[26px] transition-all duration-500 hover:-translate-y-1"
              >
                {room.image ? (
                  <div className="img-zoom relative aspect-[4/3] overflow-hidden">
                    <Image src={room.image} alt={room.name} className="h-full w-full object-cover" />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] items-end bg-leaf-pale p-4">
                    <span className="display text-6xl leading-none text-forest/30">{room.index}</span>
                  </div>
                )}
                <div className="p-5">
                  <p className="display text-[1.35rem] leading-tight text-forest">{room.name}</p>
                  <p className="mt-1 text-[13px] text-forest/72">{room.tagline}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}