import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import ConceptNote from "@/components/site/ConceptNote";
import { IMAGES } from "@/lib/site-data";

export default function Hero() {
  return (
    <section className="relative px-3 pt-24 md:px-5 md:pt-28">
      <div className="relative overflow-hidden rounded-[28px] md:rounded-[44px]">
        <Image
          src={IMAGES.entry}
          alt="The students' scale model of SEED Resort: the entry, Coconut House, waterfall and greenhouse Ferris wheel"
          className="breathe absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest/45 to-forest/20" />

        <div className="relative flex min-h-[86svh] flex-col justify-between gap-12 px-5 pb-7 pt-6 md:px-10 md:pb-10 md:pt-8">
          <div className="flex items-start justify-between gap-4">
            <span className="mono rounded-full bg-sand/90 px-3.5 py-2 text-forest backdrop-blur">
              Abu Dhabi, UAE
            </span>
            <div className="hidden rounded-2xl bg-sand/90 px-4 py-3 text-forest backdrop-blur sm:block">
              <span className="mono flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sun" />
                Design Your Dream Resort
              </span>
              <span className="mono-sm mt-0.5 block pl-3 text-forest/72">Bright Riders School</span>
            </div>
          </div>

          <div className="max-w-3xl">
            <p className="mono fade-in-up mb-4 text-sun">Sustainable Energy for an Eco-friendly Destination</p>
            <h1 className="display fade-in-up text-[2.6rem] leading-[0.95] text-sand sm:text-6xl lg:text-[5.2rem]">
              Planting ideas,
              <br />
              <span className="italic text-sun">growing experiences.</span>
            </h1>
            <p
              className="fade-in-up mt-5 max-w-lg text-[15px] leading-relaxed text-sand/92 md:text-base"
              style={{ animationDelay: "140ms" }}
            >
              SEED is a five-star eco resort designed by 15 students. Almost every part of it saves
              energy, saves water or teaches guests something about nature.
            </p>
            <div
              className="fade-in-up mt-7 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "260ms" }}
            >
              <Link
                to="/rooms"
                className="rounded-full bg-sand px-6 py-3.5 text-forest transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span className="mono">Places to stay</span>
              </Link>
              <button
                onClick={() => window.dispatchEvent(new CustomEvent("seed:open-aria"))}
                className="flex items-center gap-2 rounded-full border border-sand/40 px-5 py-3.5 text-sand transition-colors duration-300 hover:bg-sand/10"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sun" />
                <span className="mono">Ask Aria</span>
              </button>
            </div>
          </div>

          <div className="hidden flex-wrap items-center gap-2 md:flex">
            {["20 attractions", "Greenhouse Ferris wheel", "EcoBreeze cooling", "Seed Library"].map((item) => (
              <span key={item} className="mono rounded-full border border-sand/25 px-3 py-1.5 text-sand/90">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <ConceptNote className="px-1.5" text="Photograph of the students' scale model: the entry, Coconut House, waterfall and greenhouse Ferris wheel." />
    </section>
  );
}