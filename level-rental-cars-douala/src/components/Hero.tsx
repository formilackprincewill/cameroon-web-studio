import { ArrowRight, Clock, MapPin, Plane, Shield } from "lucide-react";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-[#E5E7EB]/10 bg-[#0A0D14]">
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero.jpg"
          alt="Flotte executive Level Rental Cars à Douala"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D14] via-[#0A0D14]/88 to-[#0A0D14]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-transparent to-[#0A0D14]/60" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-sm border border-[#D4AF37]/35 bg-[#151B28]/80 px-3.5 py-1.5 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E8C96D]">
              Carrefour Maçon · Bonamoussadi · Douala
            </span>
          </div>

          <h1 className="font-editorial mt-7 text-4xl font-medium leading-[1.06] tracking-tight text-[#E5E7EB] sm:text-6xl lg:text-7xl">
            L&apos;Excellence de la Mobilité{" "}
            <span className="gold-shimmer-text italic">Exécutive</span> à Douala.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E5E7EB]/78 sm:text-lg">
            Berlines Mercedes &amp; BMW, SUV 4x4 Prado &amp; Range Rover avec chauffeurs
            formés au protocole. Transferts privés Aéroport International de Douala (DLA),
            délégations d&apos;entreprise et cortèges de mariage d&apos;exception.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#reserver"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0D14] transition hover:bg-[#E8C96D]"
            >
              Réserver un Véhicule
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#flotte"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#E5E7EB]/25 bg-[#151B28]/70 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5E7EB] backdrop-blur-md transition hover:border-[#D4AF37]/60 hover:text-[#E8C96D]"
            >
              Découvrir la Flotte
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-[#E5E7EB]/12 pt-8 sm:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#D4AF37]/30 bg-[#151B28]/80">
              <Plane className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]">
                Accueil VIP Aéroport DLA
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#E5E7EB]/65">
                Suivi de vol en temps réel et prise en charge nominative dès la sortie du terminal.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#D4AF37]/30 bg-[#151B28]/80">
              <Shield className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]">
                Chauffeurs Protocole &amp; Discrétion
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#E5E7EB]/65">
                Tenue executive, bilinguisme FR/EN et parfaite maîtrise des axes de Douala.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#D4AF37]/30 bg-[#151B28]/80">
              <Clock className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]">
                Disponibilité 24h/24 · 7j/7
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#E5E7EB]/65">
                Flotte inspectée en showroom à Bonamoussadi avec assistance dédiée continue.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
