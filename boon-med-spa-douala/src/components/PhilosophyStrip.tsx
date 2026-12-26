import { Award, HeartHandshake, Microscope } from "lucide-react";

const PILLARS = [
  {
    icon: Microscope,
    eyebrow: "Rigueur Médicale",
    title: "Protocoles Dermatologiques Ciblés",
    description:
      "Chaque soin débute par une analyse précise de votre barrière cutanée, formulée pour sublimer l'éclat sans irriter les peaux sensibles ou riches en mélanine.",
  },
  {
    icon: Award,
    eyebrow: "Haute Technologie",
    title: "HydraFacial, LED & Remodelage",
    description:
      "Des appareils médico-esthétiques certifiés combinés à des actifs cosméceutiques d'exception pour des résultats visibles dès la première séance.",
  },
  {
    icon: HeartHandshake,
    eyebrow: "Art de Recevoir",
    title: "Intimité & Sérénité à Bonapriso",
    description:
      "Cabines insonorisées, infusions botaniques, lumière tamisée et accompagnement discret sur la Rue Tokoto, loin de l'effervescence de Douala.",
  },
];

export function PhilosophyStrip() {
  return (
    <section className="border-y border-[#1F1C1A]/8 bg-[#233D38] py-16 text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="space-y-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C99A86]/35 bg-[#FAF8F5]/5 text-[#C99A86]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C99A86]">
                  {pillar.eyebrow}
                </p>
                <h2 className="font-editorial text-2xl font-medium text-[#FAF8F5]">
                  {pillar.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#FAF8F5]/75">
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
