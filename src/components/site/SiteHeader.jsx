import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Stay", to: "/rooms" },
  { label: "Attractions", to: "/facilities" },
  { label: "The team", to: "/contact" },
];

export default function SiteHeader() {
  const [lifted, setLifted] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="shell">
        <div
          className={cn(
            "mt-3 flex items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 md:mt-4 md:px-4 md:py-2.5",
            lifted
              ? "glass-light border-forest/10 shadow-[0_18px_40px_-34px_rgba(19,48,31,0.8)]"
              : "border-transparent bg-transparent"
          )}
        >
          <Link to="/" className="flex items-center gap-2.5 pl-1" aria-label="SEED Resort home">
            <span className="display text-[23px] leading-none text-forest md:text-[26px]">SEED</span>
            <span className="mono-sm rounded-full bg-sun px-2 py-1 text-forest">resort</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-full px-4 py-2 text-[13px] transition-colors duration-300",
                  pathname === item.to
                    ? "bg-leaf-pale text-forest"
                    : "text-forest/60 hover:bg-leaf-pale/60 hover:text-forest"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/reserve"
            className="flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sand transition-colors duration-300 hover:bg-forest-soft md:px-5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sun" />
            <span className="mono">Book a stay</span>
          </Link>
        </div>
      </div>
    </header>
  );
}