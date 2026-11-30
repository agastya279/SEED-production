import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import FacilityCard from "@/components/site/FacilityCard";
import Reveal from "@/components/site/Reveal";
import { FACILITIES, IMAGES, PLAN_FACTS } from "@/lib/site-data";

export const Route = createFileRoute("/_site/facilities")({
  head: () => ({
    meta: [
      { title: "Attractions — SEED Resort" },
      {
        name: "description",
        content:
          "Twenty attractions at SEED, including a greenhouse Ferris wheel, Pollinator Paradise, shifting sports grounds, equestrian stables, beach and water sports and a STEM Kids Zone.",
      },
    ],
  }),
  component: FacilitiesPage,
});

function FacilitiesPage() {
  return (
    <>
      <PageHero
        label="Attractions"
        title="Twenty attractions, one seed-shaped hub."
        intro="The heart of the resort is a giant seed-shaped building that welcomes every guest and links to the rest by easy walking paths."
        image={IMAGES.entry}
        meta={["Greenhouse Ferris wheel", "Pollinator Paradise", "Beach and water sports"]}
      />

      <section className="shell py-12 md:py-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-forest/10 pb-6">
            <p className="max-w-md text-[15px] leading-relaxed text-forest/60">
              Almost every part of SEED also saves energy, saves water or teaches guests something
              about nature.
            </p>
            <span className="mono text-forest/60">20 attractions</span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {PLAN_FACTS.map((fact) => (
              <div key={fact.label} className="liquid rounded-[18px] px-4 py-3.5">
                <dt className="display text-[1.15rem] leading-none text-forest">{fact.value}</dt>
                <dd className="mono-sm mt-1.5 leading-snug text-forest/50">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
          {FACILITIES.map((item, index) => (
            <Reveal key={item.code} delay={(index % 4) * 70} className="h-full">
              <FacilityCard item={item} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col items-start gap-6 rounded-[26px] bg-leaf-pale p-7 md:flex-row md:items-center md:justify-between md:rounded-[30px] md:p-9">
            <p className="display max-w-md text-2xl leading-snug text-forest md:text-3xl">
              See what a day or a week at SEED would cost.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/rooms"
                className="rounded-full bg-forest px-6 py-3.5 text-sand transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span className="mono">Stays and prices</span>
              </Link>
              <Link to="/reserve" className="mono link-grow text-forest/70 hover:text-forest">
                How booking will work
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}