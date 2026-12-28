import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Utensils,
  Waves,
} from "lucide-react";

const PILLARS = [
  {
    icon: Waves,
    title: "Piscine Extérieure",
    subtitle: "Bassin ensoleillé & transats privés",
  },
  {
    icon: Sparkles,
    title: "Spa & Bien-Être",
    subtitle: "Massages royaux, hammam & soins",
  },
  {
    icon: Utensils,
    title: "Restaurant & Lounge",
    subtitle: "Cuisine raffinée & bar diplomatique",
  },
  {
    icon: ShieldCheck,
    title: "Sécurité 24h/24",
    subtitle: "Quartier des ambassades Bastos-Golf",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0D2E26] text-[#FAF8F3]">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Résidence Massou Bastos Golf à Yaoundé — façade, piscine et jardins"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D2E26]/95 via-[#0D2E26]/75 to-[#0D2E26]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2E26] via-transparent to-[#0D2E26]/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#C5A059]/45 bg-[#0D2E26]/70 px-4 py-1.5 backdrop-blur-sm">
            <span className="inline-flex items-center gap-0.5 text-[#C5A059]">
              <Star className="h-3.5 w-3.5 fill-[#C5A059]" />
              <Star className="h-3.5 w-3.5 fill-[#C5A059]" />
              <Star className="h-3.5 w-3.5 fill-[#C5A059]" />
              <Star className="h-3.5 w-3.5 fill-[#C5A059]" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAF8F3]">
              Aparthotel 4 Étoiles · Bastos-Golf, Yaoundé
            </span>
          </div>

          <h1 className="font-editorial text-4xl font-medium leading-[1.08] tracking-tight text-[#FAF8F3] sm:text-5xl lg:text-6xl">
            L&apos;art de vivre{" "}
            <span className="italic text-[#D9BB7C]">diplomatique</span> au cœur
            de Bastos-Golf.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/85 sm:text-lg">
            À deux minutes du Rond-Point du Palais Présidentiel et des
            ambassades, la <strong>Résidence Massou Bastos Golf</strong> réunit
            le confort d&apos;appartements meublés haut de gamme, la sérénité
            d&apos;une piscine extérieure, un restaurant lounge raffiné et un
            spa bien-être dédié.
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm text-[#D9BB7C]">
            <MapPin className="h-4 w-4 shrink-0 text-[#C5A059]" />
            <span>
              Près du Rond-Point du Palais Présidentiel · Carrefour de
              l&apos;Unité, Yaoundé
            </span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reserver"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C5A059] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0D2E26] transition-all hover:bg-[#D9BB7C] hover:shadow-lg"
            >
              Réserver votre séjour
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#appartements"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/35 bg-[#FAF8F3]/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] backdrop-blur-sm transition-colors hover:border-[#C5A059] hover:bg-[#FAF8F3]/15"
            >
              Découvrir nos suites
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-[#C5A059]/25 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-3.5 rounded-2xl border border-[#FAF8F3]/10 bg-[#0D2E26]/65 p-4 backdrop-blur-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 text-[#C5A059]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-editorial text-base font-medium text-[#FAF8F3]">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#FAF8F3]/70">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
