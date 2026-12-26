import { Flame, GlassWater, Music, Utensils } from "lucide-react";

const PILLARS = [
  {
    icon: Flame,
    title: "Charcoal-Fired Heritage",
    description:
      "Every braised bar fish and rack of pork ribs is slow-kissed over glowing hardwood charcoal with wild njangsa, country onion, and Penja pepper.",
  },
  {
    icon: Utensils,
    title: "Continental Precision",
    description:
      "From seared beef fillet au poivre to saffron seafood risotto, our evening kitchen balances international technique with Cameroon's finest ingredients.",
  },
  {
    icon: GlassWater,
    title: "Velvet Cocktail Lounge",
    description:
      "Hand-carved ice, smoked palm sugar old fashioneds, chilled Moët & Chandon, and intimate velvet booths built for unhurried nights in Molyko.",
  },
  {
    icon: Music,
    title: "Buea's Evening Ritual",
    description:
      "Curated Afrosoul, smooth jazz, and weekend acoustic sets create an atmosphere equally suited for romantic dinners, business hosts, and milestone toasts.",
  },
];

export function AtmosphereSection() {
  return (
    <section
      id="atmosphere"
      className="relative border-t border-[#D4A359]/10 bg-[#0D0A0B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photo Frame */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#D4A359]/25 bg-[#161113] shadow-2xl">
              <img
                src="/images/lounge.jpg"
                alt="LA CENA intimate velvet cocktail lounge interior in Molyko, Buea"
                className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A0B]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-[#D4A359]/30 bg-[#0D0A0B]/85 p-5 backdrop-blur-md">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4A359]">
                  The Lounge Experience
                </p>
                <p className="font-editorial mt-1.5 text-xl text-[#FAF6F0]">
                  &ldquo;An evening table should feel like a celebration, even on
                  a Tuesday.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Narrative & 4 Pillars */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4A359]">
              Our Philosophy
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-medium leading-tight text-[#FAF6F0] sm:text-5xl">
              Refined Evening Dining Meets{" "}
              <span className="italic text-[#D4A359]">Warm Cameroonian</span>{" "}
              Hospitality.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#B9AEA0]">
              Set along the vibrant heart of Molyko near Total Energies,{" "}
              <strong className="font-medium text-[#FAF6F0]">LA CENA</strong>{" "}
              was envisioned as Buea&rsquo;s premier after-dusk destination —
              where glowing charcoal grills, crisp glassware, and curated music
              turn every gathering into a lasting memory.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-[#FAF6F0]/10 bg-[#161113] p-5 transition-colors hover:border-[#D4A359]/40"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4A359]/30 bg-[#0D0A0B] text-[#D4A359]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-editorial mt-4 text-lg font-medium text-[#FAF6F0]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B9AEA0]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
