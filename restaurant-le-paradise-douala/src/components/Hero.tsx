import { MapPin, Clock, Sparkles, ArrowRight, UtensilsCrossed } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden bg-[#102A24] text-[#FAF7F2]">
      {/* Background Photography */}
      <img
        src="/images/hero.jpg"
        alt="Terrasse tropicale illuminée du Restaurant Le Paradise à Bonapriso, Douala"
        className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
      />
      {/* Editorial Botanical Scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1C18]/92 via-[#102A24]/75 to-[#102A24]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#102A24] via-transparent to-[#0A1C18]/50" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-end px-4 pb-16 pt-36 sm:px-6 lg:px-8 lg:pb-20">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/45 bg-[#102A24]/75 px-4 py-1.5 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-[#C89B3C]" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#FAF7F2]/90">
              520 Rue Tokoto · Bonapriso, Douala
            </span>
          </div>

          <h1 className="font-editorial text-4xl font-semibold leading-[1.1] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-[4.25rem]">
            Terrasse Tropicale &amp;{" "}
            <span className="italic text-[#DFBA67]">Gastronomie</span>{" "}
            Afro-Fusion à Bonapriso
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg">
            Dans l&apos;écrin verdoyant de la Rue Tokoto, le{" "}
            <strong className="font-medium text-[#FAF7F2]">
              Restaurant Le Paradise
            </strong>{" "}
            marie la fraîcheur méditerranéenne, les poissons braisés du littoral
            et les grands classiques camerounais revisités avec élégance.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reservation"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#C89B3C] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#102A24] shadow-lg transition-all hover:bg-[#DFBA67]"
            >
              Réserver une Table
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#carte"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#FAF7F2]/35 bg-[#FAF7F2]/10 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] backdrop-blur-sm transition-all hover:border-[#C89B3C] hover:bg-[#102A24]/70"
            >
              <UtensilsCrossed className="h-4 w-4 text-[#C89B3C]" />
              Découvrir la Carte
            </a>
          </div>
        </div>

        {/* Hospitality Highlights Strip */}
        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#FAF7F2]/15 pt-8 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B3C]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFBA67]">
                Horaires d&apos;Ouverture
              </p>
              <p className="mt-1 text-sm text-[#FAF7F2]/85">
                Tous les jours · 11h30 – 23h30 (Service continu)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B3C]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFBA67]">
                Ambiance &amp; Cadre
              </p>
              <p className="mt-1 text-sm text-[#FAF7F2]/85">
                Terrasse jardin illuminée, salle climatisée &amp; salon VIP
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B3C]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFBA67]">
                Réservations &amp; Conciergerie
              </p>
              <p className="mt-1 text-sm text-[#FAF7F2]/85">
                +237 6 96 56 41 84 · Confirmation instantanée
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
