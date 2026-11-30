import { Link, useRouterState } from "@tanstack/react-router";
import { Home, BedDouble, Trees, CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { label: "Home", to: "/", icon: Home },
  { label: "Stay", to: "/rooms", icon: BedDouble },
  { label: "Explore", to: "/facilities", icon: Trees },
  { label: "Book", to: "/reserve", icon: CalendarCheck },
];

export default function MobileTabBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Primary"
    >
      <div className="glass-light mx-3 mb-3 flex items-stretch rounded-[24px] px-1.5 py-1.5">
        {TABS.map((tab) => {
          const active = pathname === tab.to;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 rounded-[18px] py-2 transition-colors duration-300",
                active ? "bg-leaf-pale text-forest" : "text-forest/45"
              )}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
              <span className="mono-sm">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}