import {
  ArrowRight,
  MapPin,
  Palmtree,
  Sparkles,
  Star,
  UtensilsCrossed,
  Waves,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Waves,
    title: "Plage Privée Mpalla",
    detail: "Accès direct au sable fin de l'Atlantique",
  },
  {
    icon: Palmtree,
    title: "Piscine Extérieure",
    detail: "Bassin ensoleillé & transats face à la mer",
  },
  {
    icon: Sparkles,
    title: "Appartements Vue Mer",
    detail: "Chambres & suites lumineuses tout confort",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant & Terrasse",
    detail: "Poissons braisés & cuisine côtière de Kribi",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#07384D]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Résidence Hôtelière TAZ en bord de mer à Mpalla, Kribi"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#072C3D]/90 via-[#0B4F6C]/68 to-[#111827]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#072C3D]/85 via-transparent to-[#072C3D]/25" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pb-28 lg:pt-32">
        <div className="max-w-2xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D49A3A]/45 bg-[#072C3D]/65 px-4 py-1.5 text-xs font-medium tracking-wide text-[#FAF8F4] backdrop-blur-md">
            <span className="inline-flex items-center gap-0.5 text-[#D49A3A]">
              <Star className="h-3.5 w-3.5 fill-[#D49A3A]" />
              <Star className="h-3.5 w-3.5 fill-[#D49A3A]" />
              <Star className="h-3.5 w-3.5 fill-[#D49A3A]" />
            </span>
            <span className="h-3 w-px bg-[#FAF8F4]/30" />
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#D49A3A]" />
              Mpalla, Kribi · Front de Mer
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-editorial mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-[#FAF8F4] sm:text-5xl lg:text-6xl">
            L&apos;art de vivre face à l&apos;Atlantique, au cœur de{" "}
            <span className="italic text-[#F4D28E]">Mpalla</span>.
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF8F4]/90 sm:text-lg">
            Résidence hôtelière 3 étoiles en bord de mer à Kribi. Profitez de
            nos appartements et chambres vue océan, de notre piscine extérieure,
            d&apos;un accès plage privée et d&apos;une terrasse gastronomique
            bercée par les alizés.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#reserver"
              className="inline-flex items-center gap-2 rounded-full bg-[#D49A3A] px-7 py-3.5 text-sm font-semibold text-[#111827] shadow-lg shadow-[#072C3D]/30 transition-all hover:bg-[#E2AA4B]"
            >
              <span>Réserver votre séjour</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#hebergements"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F4]/40 bg-[#FAF8F4]/10 px-7 py-3.5 text-sm font-medium text-[#FAF8F4] backdrop-blur-md transition-all hover:bg-[#FAF8F4]/20"
            >
              Découvrir nos suites & tarifs
            </a>
          </div>
        </div>

        {/* Highlight Strip */}
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-[#FAF8F4]/15 bg-[#072C3D]/60 p-4 backdrop-blur-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D49A3A]/20 text-[#F4D28E]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#FAF8F4]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#FAF8F4]/75">
                    {item.detail}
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
