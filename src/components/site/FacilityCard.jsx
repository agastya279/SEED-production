import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";
import AttractionWidget from "@/components/site/AttractionWidget";

export default function FacilityCard({ item }) {
  return (
    <div
      className={cn(
        "liquid group flex h-full flex-col overflow-hidden rounded-[22px] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_34px_70px_-44px_rgba(19,48,31,0.8)]"
      )}
    >
      <div className="img-zoom relative aspect-[4/3] overflow-hidden">
        {item.image ? (
          <Image src={item.image} alt={item.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-leaf-pale/60 p-4">
            <span className="display text-[2.4rem] leading-none text-forest/10">{item.code}</span>
            <span className="mono-sm text-forest/50">Photo to come</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <span className="mono-sm text-forest/50">{item.code}</span>
        <h3 className="display mt-1 text-[1.2rem] leading-tight text-forest md:text-[1.3rem]">
          {item.name}
        </h3>
        <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-forest/76">{item.blurb}</p>
        <AttractionWidget item={item} />
      </div>
    </div>
  );
}