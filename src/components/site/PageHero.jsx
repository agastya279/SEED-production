import { Image } from "@/components/ui/image";
import ConceptNote from "@/components/site/ConceptNote";

export default function PageHero({ label, title, intro, image, meta = [] }) {
  return (
    <section className="px-3 pt-24 md:px-5 md:pt-28">
      <div className="relative overflow-hidden rounded-[28px] md:rounded-[40px]">
        <Image src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest/45 to-forest/20" />

        <div className="relative flex min-h-[62svh] flex-col justify-end gap-6 px-5 pb-8 pt-24 md:min-h-[66svh] md:px-10 md:pb-10">
          <div>
            <span className="mono rounded-full bg-sand/90 px-3.5 py-2 text-forest backdrop-blur">
              {label}
            </span>
            <h1 className="display fade-in-up mt-5 max-w-3xl text-[2.4rem] leading-[0.98] text-sand sm:text-6xl lg:text-[4.6rem]">
              {title}
            </h1>
            {intro && (
              <p className="fade-in-up mt-5 max-w-xl text-[15px] leading-relaxed text-sand/75 md:text-base">
                {intro}
              </p>
            )}
          </div>

          {meta.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {meta.map((item) => (
                <span
                  key={item}
                  className="mono rounded-full border border-sand/25 px-3 py-1.5 text-sand/70"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConceptNote className="px-1.5" />
    </section>
  );
}