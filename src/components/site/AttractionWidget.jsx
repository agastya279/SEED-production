import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AttractionWidget({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 rounded-[18px] border border-white/70 bg-white/45 px-3.5 py-3">
      <div className="flex items-center gap-1.5">
        <span className="mono-sm text-forest/35">Good for</span>
        <span className="mono-sm text-forest/75">{item.goodFor}</span>
      </div>

      {item.facts?.length > 0 && (
        <dl className="mt-2 space-y-1 border-t border-forest/10 pt-2">
          {item.facts.map((fact) => (
            <div key={fact.label} className="flex items-baseline justify-between gap-3">
              <dt className="mono-sm shrink-0 text-forest/40">{fact.label}</dt>
              <dd className="mono-sm text-right text-forest/80">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {item.detail && (
        <>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="mt-2.5 flex w-full items-center justify-between border-t border-forest/10 pt-2 text-left"
          >
            <span className="mono-sm text-leaf-deep">{open ? "Show less" : "More about this"}</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 text-leaf-deep transition-transform duration-300",
                open && "rotate-180"
              )}
              strokeWidth={1.8}
            />
          </button>
          <div
            className={cn(
              "grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              open ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            )}
          >
            <p className="overflow-hidden text-[12.5px] leading-relaxed text-forest/60">
              {item.detail}
            </p>
          </div>
        </>
      )}
    </div>
  );
}