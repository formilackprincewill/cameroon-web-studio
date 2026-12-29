import { Flame, Martini, Crown } from "lucide-react";

const PILLARS = [
  {
    number: "01",
    icon: Flame,
    title: "Gastronomie & Braise Fine",
    description:
      "Des poissons frais de nos côtes, pièces de bœuf maturées au poivre de Penja et tapas revisités préparés minute par notre brigade.",
  },
  {
    number: "02",
    icon: Martini,
    title: "Cocktails Signatures & Cave",
    description:
      "Des créations maison équilibrées aux fruits tropicaux et épices nobles, complétées par une sélection rigoureuse de champagnes et cognacs.",
  },
  {
    number: "03",
    icon: Crown,
    title: "Carrés VIP & Afterwork Maetur",
    description:
      "Banquettes velours, acoustique soignée et service bouteille discret : l'adresse incontournable de Bonamoussadi pour vos soirées privées.",
  },
];

export function ExperiencePillars() {
  return (
    <section
      id="experience"
      className="relative border-t border-[#D4AF37]/15 bg-[#0B0A0E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
              L&apos;Signature The Seven
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#FAF8F5] sm:text-4xl">
              Du dîner d&apos;affaires à l&apos;afterwork étoilé
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B6AEA0]">
            Chaque détail — la lumière ambrée, la sélection musicale, la
            précision du service — est pensé pour offrir à Bonamoussadi un écrin
            digne des plus belles tables de Douala.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-gradient-to-b from-[#16131D] to-[#110F16] p-8 transition-all duration-300 hover:border-[#D4AF37]/45"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <pillar.icon className="h-5 w-5" />
                </span>
                <span className="font-editorial text-2xl text-[#D4AF37]/35">
                  {pillar.number}
                </span>
              </div>
              <h3 className="mt-6 font-editorial text-xl font-semibold text-[#FAF8F5]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B6AEA0]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
