import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import RoomProfile from "@/components/site/RoomProfile";
import Reveal from "@/components/site/Reveal";
import { DAY_VISITS, IMAGES, PACKAGES, ROOMS } from "@/lib/site-data";

export const Route = createFileRoute("/_site/rooms")({
  head: () => ({
    meta: [
      { title: "Places to stay — SEED Resort" },
      {
        name: "description",
        content:
          "Coconut houses, treehouses, eco-buildings and private villas, with the Explorer, Family and Business stay packages.",
      },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  return (
    <>
      <PageHero
        label="Places to stay"
        title="Stay close to nature."
        intro="Four kinds of stay, from palm-wood houses to private villas. Every package includes farm-fresh meals and entry to our signature attractions."
        image={IMAGES.model}
        meta={["Stay 7 nights, pay for 6", "Farm-fresh meals", "Planned prices"]}
      />

      <section className="shell space-y-4 py-12 md:space-y-5 md:py-16">
        {ROOMS.map((room) => (
          <Reveal key={room.slug}>
            <RoomProfile room={room} />
          </Reveal>
        ))}
      </section>

      <section className="shell pb-6">
        <Reveal>
          <h2 className="display text-[2rem] leading-tight text-forest md:text-4xl">Stay packages</h2>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-forest/60">
            Priced close to other UAE nature resorts. Stay 7 nights and pay for 6.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PACKAGES.map((pack, index) => (
            <Reveal key={pack.name} delay={index * 80}>
              <div className="liquid flex h-full flex-col rounded-[26px] p-6 md:p-7">
                <span className="mono w-fit rounded-full bg-leaf-pale px-2.5 py-1 text-leaf-deep">{pack.label}</span>
                <h3 className="display mt-4 text-2xl text-forest">{pack.name}</h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-forest/60">{pack.text}</p>
                <p className="display mt-6 text-3xl text-forest">
                  {pack.price}
                  <span className="mono ml-1.5 text-forest/45">/ night</span>
                </p>
                <p className="mt-2 text-[12px] leading-relaxed text-forest/50">{pack.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell py-12 md:py-16">
        <Reveal>
          <h2 className="display text-[2rem] leading-tight text-forest md:text-4xl">
            Day visits, schools and activities
          </h2>
          <p className="mt-3 text-[13px] text-forest/50">Prices are planned estimates.</p>
        </Reveal>
        <Reveal>
          <div className="liquid mt-6 divide-y divide-forest/10 overflow-hidden rounded-[26px]">
            {DAY_VISITS.map((row) => (
              <div key={row.option} className="grid gap-1 px-5 py-4 md:grid-cols-12 md:gap-4 md:px-7">
                <p className="text-[15px] font-medium text-forest md:col-span-3">{row.option}</p>
                <p className="text-[13px] text-forest/60 md:col-span-6">{row.detail}</p>
                <p className="text-[13px] text-forest md:col-span-3 md:text-right">{row.price}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10 flex flex-col items-start gap-6 rounded-[26px] bg-sun p-7 md:flex-row md:items-center md:justify-between md:rounded-[30px] md:p-9">
            <p className="display max-w-md text-2xl leading-snug text-forest md:text-3xl">
              Booking is not live yet. Here is how it will work.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/reserve"
                className="rounded-full bg-forest px-6 py-3.5 text-sand transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span className="mono">Book a stay</span>
              </Link>
              <Link to="/facilities" className="mono link-grow text-forest/70 hover:text-forest">
                See the attractions
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}