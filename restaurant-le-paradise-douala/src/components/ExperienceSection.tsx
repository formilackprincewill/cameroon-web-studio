import { Flame, Wine, Trees } from "lucide-react";

const PILLARS = [
  {
    icon: Trees,
    title: "Une Oasis au Cœur de Bonapriso",
    description:
      "Palmiers majestueux, éclairage ambré et brise tropicale font de notre terrasse du 520 Rue Tokoto le refuge idéal pour vos déjeuners d'affaires et dîners sous les étoiles.",
  },
  {
    icon: Flame,
    title: "Signature Afro-Fusion & Méditerranée",
    description:
      "Poivre de Penja, poissons frais du Wouri, ndolé royal aux gambas et carpaccios ciselés : chaque assiette célèbre l'alliance du terroir camerounais et de la haute cuisine.",
  },
  {
    icon: Wine,
    title: "Cave Sélectionnée & Bar Botanique",
    description:
      "Grands crus français, champagnes millésimés et cocktails infusés à la citronnelle, au gingembre frais et aux fruits de la passion du Cameroun.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative bg-[#FAF7F2] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photo Frame */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#102A24]/10 shadow-2xl">
              <img
                src="/images/dining.jpg"
                alt="Table gastronomique dressée au Restaurant Le Paradise à Douala"
                className="h-[460px] w-full object-cover object-center sm:h-[540px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A24]/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-[#FAF7F2]/20 bg-[#102A24]/85 p-5 text-[#FAF7F2] backdrop-blur-md">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#DFBA67]">
                  Maison de Gastronomie · Douala
                </p>
                <p className="mt-1 font-editorial text-xl">
                  « Une parenthèse hors du temps où chaque plat raconte Douala. »
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C89B3C]">
              L&apos;Esprit Le Paradise
            </span>
            <h2 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[#102A24] sm:text-4xl lg:text-[2.75rem]">
              L&apos;élégance d&apos;une table d&apos;exception, la chaleur de
              Bonapriso
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#5A6560]">
              Pensé comme un jardin secret au 520 Rue Tokoto, le Restaurant Le
              Paradise accueille les fins gourmets, diplomates, entrepreneurs et
              familles de Douala dans une atmosphère feutrée, rythmée par un
              service attentif et des produits sélectionnés chaque matin.
            </p>

            <div className="mt-10 space-y-6">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex gap-4 rounded-xl border border-[#102A24]/8 bg-white/80 p-5 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#102A24] text-[#C89B3C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-editorial text-lg font-semibold text-[#102A24]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#5A6560]">
                        {pillar.description}
                      </p>
                    </div>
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
