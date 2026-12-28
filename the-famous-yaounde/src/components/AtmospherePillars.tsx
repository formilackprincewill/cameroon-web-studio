import { Flame, GlassWater, Sparkles, Wine } from "lucide-react";

const PILLARS = [
  {
    number: "01",
    icon: Flame,
    title: "Gastronomie Internationale",
    description:
      "Des pièces de bœuf maturées, poissons sauvages de ligne et créations de saison sublimées par le poivre de Penja, les truffes et le savoir-faire de notre brigade.",
    tag: "Haute Table",
  },
  {
    number: "02",
    icon: Wine,
    title: "Cave à Vins & Mixologie",
    description:
      "Plus de 120 références de grands crus français et du monde, champagnes millésimés et cocktails signatures fumés minute par nos maîtres mixologues.",
    tag: "Sommellerie",
  },
  {
    number: "03",
    icon: GlassWater,
    title: "Terrasses & Salons VIP",
    description:
      "Des terrasses extérieures verdoyantes pour vos soirées yaoundéennes, et des salons privés discrets conçus pour les dîners d'affaires et délégations.",
    tag: "Art de Vivre",
  },
];

export function AtmospherePillars() {
  return (
    <section id="experience" className="relative bg-[#0E0C0B] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              <Sparkles className="h-3.5 w-3.5" />
              L&apos;Esprit The Famous
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#FAF7F2] sm:text-5xl">
              Une Signature Culinaire et Nocturne au Sommet de Yaoundé
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#FAF7F2]/70">
            Chaque détail — du dressage de la table au service en gants blancs,
            jusqu&apos;à la bande-son lounge de nos terrasses — est pensé pour
            offrir une parenthèse hors du temps.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.number}
                className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-b from-[#1A1514] to-[#120F0E] p-8 transition-all duration-300 hover:border-[#D4AF37]/50 hover:shadow-2xl hover:shadow-[#7A1E2E]/15"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#7A1E2E]/25 text-[#D4AF37]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-editorial text-3xl font-semibold text-[#D4AF37]/25 transition-colors group-hover:text-[#D4AF37]/50">
                    {pillar.number}
                  </span>
                </div>

                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                  {pillar.tag}
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#FAF7F2]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/72">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
