import { Compass, Sun, UtensilsCrossed, Waves } from "lucide-react";

const PILLARS = [
  {
    icon: Waves,
    eyebrow: "Détente & Baignade",
    title: "Piscine extérieure & plage privée de Mpalla",
    description:
      "Alternez entre la fraîcheur de notre piscine bordée de transats et le sable doré de notre accès privé sur la côte de Mpalla, loin de l'agitation du centre-ville.",
  },
  {
    icon: UtensilsCrossed,
    eyebrow: "Table Côtière",
    title: "Restaurant & terrasse panoramique océan",
    description:
      "Savourez les gambas de Kribi, poissons frais braisés au feu de bois, cocktails tropicaux et petits-déjeuners servis face à l'horizon marin.",
  },
  {
    icon: Compass,
    eyebrow: "Découvertes du Sud",
    title: "Excursions Chutes de la Lobé & pirogue",
    description:
      "Notre conciergerie organise vos sorties vers les célèbres Chutes de la Lobé, les balades en pirogue traditionnelle et la découverte du port de pêche.",
  },
  {
    icon: Sun,
    eyebrow: "Événements sur Mesure",
    title: "Mariages en bord de mer & séminaires",
    description:
      "Célébrez vos unions les pieds dans le sable ou réunissez vos équipes dans un cadre inspirant avec hébergement résidentiel et restauration dédiée.",
  },
];

export function ResortExperiences() {
  return (
    <section
      id="experiences"
      className="border-y border-[#0B4F6C]/10 bg-[#F2EDE3]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D49A3A]">
              L&apos;Esprit Résidence TAZ
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Une parenthèse ensoleillée entre océan, gastronomie et sérénité.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#111827]/70">
            Située dans le quartier prisé de Mpalla à Kribi, la Résidence
            Hôtelière TAZ conjugue le confort d&apos;un hôtel 3 étoiles et la
            chaleur d&apos;une maison balnéaire camerounaise.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-3xl border border-[#0B4F6C]/10 bg-[#FAF8F4] p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-[#D49A3A]/50 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B4F6C] text-[#F4D28E] transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B4F6C]">
                  {pillar.eyebrow}
                </p>
                <h3 className="font-editorial mt-1.5 text-xl font-semibold leading-snug text-[#111827]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#111827]/70">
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
