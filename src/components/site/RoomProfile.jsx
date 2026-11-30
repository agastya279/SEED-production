import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

export default function RoomProfile({ room }) {
  return (
    <article className="liquid overflow-hidden rounded-[26px] md:rounded-[30px]">
      <div className="grid md:grid-cols-2">
        {room.image ? (
          <div className="img-zoom relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[360px]">
            <Image src={room.image} alt={room.name} className="absolute inset-0 h-full w-full object-cover" />
          </div>
        ) : (
          <div className={cn("flex min-h-[200px] items-end p-6 md:min-h-[360px]", room.tint)}>
            <span className="display text-[5rem] leading-none text-forest/15">{room.index}</span>
          </div>
        )}

        <div className="p-6 md:p-9">
          <span className="mono-sm text-forest/35">Stay {room.index} of 4</span>
          <h2 className="display mt-2 text-[1.8rem] leading-tight text-forest md:text-[2.2rem]">
            {room.name}
          </h2>
          <p className="mt-1.5 text-[14px] text-leaf">{room.tagline}</p>
          <p className="mt-5 text-[14px] leading-relaxed text-forest/60">{room.description}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {room.tags.map((tag) => (
              <span key={tag} className={cn("mono-sm rounded-full px-2.5 py-1.5 text-leaf-deep", room.tint)}>
                {tag}
              </span>
            ))}
          </div>

          <dl className="mt-6 border-t border-forest/10 pt-5">
            <dt className="mono text-forest/35">best for</dt>
            <dd className="mt-1 text-[13px] text-forest/75">{room.bestFor}</dd>
          </dl>
        </div>
      </div>
    </article>
  );
}