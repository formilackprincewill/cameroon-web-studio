import {
  ArrowRight,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  Wifi,
  Zap,
} from "lucide-react";

const HERO_PILLARS = [
  { icon: ShieldCheck, label: "Sécurité & Gardiennage 24/7" },
  { icon: Zap, label: "Groupe Électrogène Auto" },
  { icon: Wifi, label: "Wi-Fi Fibre Haut Débit" },
  { icon: Plane, label: "Navette Aéroport Douala" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] text-[#FAF9F6]">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Appartement meublé haut standing Express Logement Cameroun à Douala"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/85 to-[#0F172A]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-[#0F172A]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-[#0F172A]/75 px-4 py-1.5 text-xs font-medium tracking-wide text-[#FAF9F6] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" />
            <span>Résidences Clé en Main à Douala</span>
            <span className="text-[#C59B5F]">•</span>
            <span className="text-[#C59B5F]">Court & Long Séjour</span>
          </div>

          <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF9F6] sm:text-5xl lg:text-6xl">
            L&apos;art de résider à Douala,{" "}
            <span className="italic text-[#C59B5F]">en toute sérénité.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/80 sm:text-lg">
            Studios modernes et appartements meublés haut standing à{" "}
            <strong className="font-semibold text-white">
              Bali (Rue Prince Bell)
            </strong>
            , <strong className="font-semibold text-white">Bonapriso</strong> et{" "}
            <strong className="font-semibold text-white">Akwa</strong>. Pensés
            pour les dirigeants en mission, la diaspora et les séjours
            d&apos;affaires exigeants.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {[
              "Bali · Rue Prince Bell",
              "Bonapriso · Prestige",
              "Akwa · Affaires",
            ].map((district) => (
              <span
                key={district}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#FAF9F6] backdrop-blur-sm"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                {district}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#logements"
              className="inline-flex items-center gap-2 rounded-full bg-[#C59B5F] px-7 py-3.5 text-sm font-semibold text-[#0F172A] shadow-lg shadow-[#C59B5F]/20 transition-all hover:bg-[#D5AE75]"
            >
              Découvrir nos logements
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#reserver"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-[#FAF9F6] backdrop-blur-sm transition-all hover:border-[#C59B5F] hover:bg-white/15"
            >
              Réserver & Estimer mon séjour
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 border-t border-white/15 pt-8 sm:grid-cols-4 sm:gap-5">
          {HERO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.label}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0F172A]/60 px-4 py-3.5 backdrop-blur-sm"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F6E56]/25 text-[#C59B5F]">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-xs font-medium leading-snug text-[#FAF9F6]/90 sm:text-sm">
                  {pillar.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
