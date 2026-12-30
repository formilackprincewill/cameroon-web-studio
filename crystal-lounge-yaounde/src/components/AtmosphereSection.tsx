import { Flame, GlassWater, Music2, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: GlassWater,
    eyebrow: "01 · Mixologie",
    title: "Cocktails Signature & Grands Spiritueux",
    description:
      "Des créations originales servies sur glace sculptée, une cave à champagnes millésimés et les plus grands cognacs pour sublimer vos soirées.",
    accent: "text-[#60A5FA]",
  },
  {
    icon: Flame,
    eyebrow: "02 · Braise de Bastos",
    title: "Grillades au Charbon & Tapas",
    description:
      "Bar braisé parfumé, filet au poivre de Penja, gambas flambées au cognac et plateaux tapas généreux préparés minute jusqu'au bout de la nuit.",
    accent: "text-[#D4AF37]",
  },
  {
    icon: Sparkles,
    eyebrow: "03 · Chicha & Terrasse",
    title: "Salon Chicha & Ambiance Feutrée",
    description:
      "Terrasse élégante au cœur de Bastos, chichas premium au charbon naturel et atmosphère idéale dès l'afterwork à 17h.",
    accent: "text-[#60A5FA]",
  },
  {
    icon: Music2,
    eyebrow: "04 · Scène & Carrés VIP",
    title: "DJ Sets Live & Service Majordome",
    description:
      "Afrobeats, Amapiano, Hip-Hop et classiques urbains mixés par les meilleurs DJs de Yaoundé, avec accueil prioritaire en carré VIP.",
    accent: "text-[#D4AF37]",
  },
];

export function AtmosphereSection() {
  return (
    <section id="ambiance" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
            L&apos;Signature Crystal
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Une Adresse, Quatre Univers Nocturnes
          </h2>
          <p className="mt-4 text-base text-[#94A3B8]">
            Du premier cocktail d&apos;afterwork jusqu&apos;aux célébrations VIP de fin de
            semaine, chaque détail est pensé pour offrir l&apos;excellence à Carrefour Bastos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="crystal-surface group relative overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#94A3B8]">
                    {pillar.eyebrow}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition group-hover:border-[#D4AF37]/40">
                    <Icon className={`h-5 w-5 ${pillar.accent}`} />
                  </div>
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
