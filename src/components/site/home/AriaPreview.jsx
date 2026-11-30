import Reveal from "@/components/site/Reveal";

const THREAD = [
  { role: "user", text: "What can the kids do while we relax?" },
  {
    role: "aria",
    text: "There is a STEM Kids Zone with hands-on science about energy, water and plants, plus a pottery studio where they can plant a seed in a pot they made.",
  },
  { role: "user", text: "Is food made on site?" },
  {
    role: "aria",
    text: "Yes. Meals use produce from our own farms, and the garden shops serve fresh coconut water and homemade fruit lemonade.",
  },
];

export default function AriaPreview() {
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <div className="glassy relative overflow-hidden rounded-[30px] bg-leaf-pale/70 p-6 md:rounded-[36px] md:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/50 blur-3xl" />

          <div className="relative grid gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-5">
              <span className="mono rounded-full bg-white px-3.5 py-2 text-leaf-deep">Aria</span>
              <h2 className="display mt-6 text-[2.1rem] leading-[1.03] text-forest sm:text-5xl">
                Our AI concierge, any time of day.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-forest/80">
                Aria answers guest questions and, once SEED opens, will make bookings at any hour.
                Try it now and ask about the stays, attractions or the learning programmes.
              </p>
              <button
                onClick={() => window.dispatchEvent(new CustomEvent("seed:open-aria"))}
                className="mt-8 flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sand transition-colors duration-300 hover:bg-forest-soft"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sun" />
                <span className="mono">Talk to Aria</span>
              </button>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <div className="liquid rounded-[24px] p-4 md:p-5">
                <div className="flex items-center justify-between border-b border-forest/10 pb-3">
                  <span className="mono text-forest/68">A chat with Aria</span>
                  <span className="mono-sm rounded-full bg-sun-pale px-2.5 py-1 text-forest/82">an example</span>
                </div>
                <div className="mt-4 space-y-3">
                  {THREAD.map((message, index) => (
                    <Reveal key={index} delay={index * 80} y={10}>
                      <div
                        className={
                          message.role === "user"
                            ? "ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-forest px-4 py-3 text-[13px] leading-relaxed text-sand"
                            : "max-w-[88%] rounded-2xl rounded-bl-md border border-white/70 bg-white/80 px-4 py-3 text-[13px] leading-relaxed text-forest/75"
                        }
                      >
                        {message.text}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}