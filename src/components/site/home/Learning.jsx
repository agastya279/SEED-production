import Reveal from "@/components/site/Reveal";
import { LEARNING } from "@/lib/site-data";

export default function Learning() {
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <span className="mono rounded-full bg-leaf-pale px-3.5 py-2 text-leaf-deep">Learning</span>
          <h2 className="display mt-5 max-w-2xl text-[2.1rem] leading-[1.05] text-forest sm:text-5xl">
            SEED teaches as much as it entertains.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING.map((item, index) => (
            <Reveal key={item.tag} delay={index * 80} className="h-full">
              <div className="glassy h-full rounded-[24px] bg-white/60 p-6">
                <span className="mono rounded-full bg-sun-pale px-2.5 py-1 text-forest">{item.tag}</span>
                <h3 className="display mt-5 text-[1.35rem] leading-tight text-forest">{item.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-forest/76">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}