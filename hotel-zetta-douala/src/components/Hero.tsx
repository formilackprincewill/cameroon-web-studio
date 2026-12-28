import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Wifi,
  Zap,
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#111827] text-[#FAF8F4]">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Hotel Zetta Douala — Façade contemporaine et accueil à Makepe, Douala"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111827] via-[#111827]/85 to-[#111827]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-[#111827]/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-[#111827]/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C59B5F] backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5" />
            <span>Makepe · Quartier Résidentiel Sécurisé · Douala</span>
          </div>

          <h1 className="font-editorial mt-7 text-4xl font-medium leading-[1.08] tracking-tight text-[#FAF8F4] sm:text-6xl lg:text-[66px]">
            L&apos;élégance boutique au calme de{" "}
            <span className="italic text-[#C59B5F]">Makepe</span>, au cœur de
            Douala.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F4]/80 sm:text-lg">
            À quelques minutes de Bonamoussadi et des axes d&apos;affaires de
            Douala, l&apos;Hotel Zetta conjugue suites contemporaines,
            restaurant &amp; lounge signature, continuité électrique 24h/24 et
            fibre optique haut débit.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reserver"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C59B5F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#111827] shadow-lg shadow-[#C59B5F]/20 transition-all hover:bg-[#d6af74]"
            >
              <span>Réserver en direct</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#chambres"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F4]/30 bg-[#FAF8F4]/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] backdrop-blur-sm transition-all hover:border-[#C59B5F] hover:text-[#C59B5F]"
            >
              <span>Découvrir nos chambres</span>
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-[#FAF8F4]/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3.5 rounded-2xl border border-[#FAF8F4]/10 bg-[#111827]/65 p-4 backdrop-blur-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C59B5F]/15 text-[#C59B5F]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FAF8F4]">
                Makepe Sécurisé 24/7
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#FAF8F4]/70">
                Quartier résidentiel paisible, accès contrôlé et parking privé
                gardé.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-[#FAF8F4]/10 bg-[#111827]/65 p-4 backdrop-blur-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C59B5F]/15 text-[#C59B5F]">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FAF8F4]">
                Énergie &amp; Eau 24h/24
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#FAF8F4]/70">
                Groupe électrogène insonorisé à bascule automatique sans coupure.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-[#FAF8F4]/10 bg-[#111827]/65 p-4 backdrop-blur-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C59B5F]/15 text-[#C59B5F]">
              <Wifi className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FAF8F4]">
                Fibre Optique Affaires
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#FAF8F4]/70">
                Connexion très haut débit dédiée dans chaque chambre et au lounge.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-[#FAF8F4]/10 bg-[#111827]/65 p-4 backdrop-blur-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C59B5F]/15 text-[#C59B5F]">
              <UtensilsCrossed className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FAF8F4]">
                Restaurant &amp; Lounge
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#FAF8F4]/70">
                Cuisine camerounaise revisitée, carte internationale et cocktails.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAF8F4]/65">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" />
            Tarifs directs dès 35 000 FCFA / nuit
          </span>
          <span>•</span>
          <span>Check-in 14h00 / Check-out 12h00</span>
          <span>•</span>
          <span>Navette Aéroport International de Douala (DLA) sur demande</span>
        </div>
      </div>
    </section>
  );
}
