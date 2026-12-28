import {
  Briefcase,
  Coffee,
  ConciergeBell,
  Plane,
  Shield,
  Sparkles,
  Utensils,
  Wine,
} from "lucide-react";

const PILLARS = [
  {
    icon: Utensils,
    eyebrow: "Gastronomie",
    title: "La Table Zetta & Lounge",
    description:
      "Du petit-déjeuner buffet matinal aux dîners d'affaires, notre chef sublime les produits frais du terroir camerounais et les grands classiques internationaux.",
  },
  {
    icon: Wine,
    eyebrow: "Ambiance",
    title: "Bar Lounge Feutré",
    description:
      "Un espace élégant et discret pour vos afterworks, entretiens professionnels ou moments de détente autour de cocktails signature et vins sélectionnés.",
  },
  {
    icon: Briefcase,
    eyebrow: "Business Ready",
    title: "Conçu pour les Décideurs",
    description:
      "Bureaux ergonomiques en chambre, fibre optique stable pour vos visioconférences, salles de réunion modulables et facturation corporate claire.",
  },
  {
    icon: Plane,
    eyebrow: "Mobilité",
    title: "Accueil Aéroport DLA",
    description:
      "Transferts privés climatisés depuis l'Aéroport International de Douala et accès rapide vers Bonamoussadi, Akwa et Bonanjo.",
  },
];

export function HotelExperience() {
  return (
    <section
      id="experience"
      className="border-y border-[#7C5A34]/15 bg-[#F3EFE6] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#7C5A34]">
              L&apos;Art de Recevoir à Douala
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-medium leading-tight text-[#111827] sm:text-5xl">
              Une adresse confidentielle, pensée pour la sérénité et
              l&apos;exigence.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#374151] sm:text-base">
              Niché dans le secteur résidentiel prisé de Makepe à proximité
              immédiate de Bonamoussadi, l&apos;Hotel Zetta Douala offre la
              quiétude d&apos;une maison boutique alliée aux standards
              internationaux d&apos;hôtellerie d&apos;affaires.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-2xl border border-[#7C5A34]/15 bg-[#FAF8F4] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C59B5F]/60 hover:shadow-lg hover:shadow-[#111827]/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111827] text-[#C59B5F] transition-colors group-hover:bg-[#C59B5F] group-hover:text-[#111827]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7C5A34]">
                  {pillar.eyebrow}
                </p>
                <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#111827]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-4 rounded-3xl bg-[#111827] p-6 text-[#FAF8F4] sm:grid-cols-3 sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C59B5F]/40 bg-[#C59B5F]/10 text-[#C59B5F]">
              <ConciergeBell className="h-5 w-5" />
            </div>
            <div>
              <p className="font-editorial text-xl font-semibold text-[#FAF8F4]">
                Réception 24h/24
              </p>
              <p className="text-xs text-[#FAF8F4]/70">
                Accueil bilingue FR/EN, blanchisserie express &amp; room service.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C59B5F]/40 bg-[#C59B5F]/10 text-[#C59B5F]">
              <Coffee className="h-5 w-5" />
            </div>
            <div>
              <p className="font-editorial text-xl font-semibold text-[#FAF8F4]">
                Petit-Déjeuner dès 6h30
              </p>
              <p className="text-xs text-[#FAF8F4]/70">
                Viennoiseries, fruits tropicaux, café camerounais &amp; plats chauds.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C59B5F]/40 bg-[#C59B5F]/10 text-[#C59B5F]">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="font-editorial text-xl font-semibold text-[#FAF8F4]">
                Sécurité &amp; Discrétion
              </p>
              <p className="text-xs text-[#FAF8F4]/70">
                Vidéosurveillance périmétrique, vigiles 24/7 et parking sécurisé.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
