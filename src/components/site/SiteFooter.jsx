import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const LINKS = [
  { label: "Places to stay", to: "/rooms" },
  { label: "Attractions", to: "/facilities" },
  { label: "Book a stay", to: "/reserve" },
  { label: "The team", to: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest pb-28 pt-16 text-sand md:pb-12 md:pt-24">
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-leaf/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-sun/10 blur-3xl" />

      <div className="shell relative">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <p className="display text-[3.4rem] leading-none md:text-[4.6rem]">SEED</p>
              <span className="mono-sm mb-2 rounded-full bg-sun px-2.5 py-1 text-forest">resort</span>
            </div>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-sand/55">
              Sustainable Energy for an Eco-friendly Destination. Planting ideas, growing
              experiences, sustaining the future.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="mono text-sand/35">Have a look</p>
            <ul className="mt-5 space-y-3">
              {LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[15px] text-sand/70 transition-colors duration-300 hover:text-sun"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mono text-sand/35">Write to us</p>
            <a
              href="mailto:amaysinghkanwar@gmail.com"
              className="mono mt-3 inline-flex items-center gap-2 rounded-full border border-sand/25 px-4 py-2.5 text-[13px] transition-colors duration-300 hover:border-sun hover:text-sun"
            >
              amaysinghkanwar@gmail.com
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </a>
            <p className="mono mt-6 leading-loose text-sand/55">
              Bright Riders School
              <br />
              15 students, Abu Dhabi
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-sand/15 pt-6">
          <p className="mono-sm text-sand/30">SEED Resort · Design Your Dream Resort · a school project</p>
        </div>
        <p className="note mt-4 max-w-xl text-sand/40">
          Photographs on this site show the students' scale model of SEED. Prices are planned
          estimates and nothing can be booked yet.
        </p>
      </div>
    </footer>
  );
}