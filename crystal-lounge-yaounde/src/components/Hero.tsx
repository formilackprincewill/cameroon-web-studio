import {
  Clock,
  Flame,
  MapPin,
  Music,
  Sparkles,
  Wine,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  PRIMARY_PHONE_DISPLAY,
  SECONDARY_PHONE_DISPLAY,
} from "@/lib/catalog";

const HERO_PILLS = [
  { icon: Wine, label: "Cocktails Signature" },
  { icon: Flame, label: "Grillades au Charbon" },
  { icon: Sparkles, label: "Salon Chicha" },
  { icon: Music, label: "DJ Sets Live & VIP" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-16">
      {/* Full-bleed photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.jpg"
          alt="Crystal Lounge Bastos — Ambiance nocturne VIP au Carrefour Bastos, Yaoundé"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080B14]/95 via-[#080B14]/78 to-[#080B14]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B14] via-transparent to-[#080B14]/50" />
        <div className="crystal-glow-sapphire absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full blur-3xl" />
        <div className="crystal-glow-gold absolute right-0 bottom-0 h-[360px] w-[360px] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#080B14]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
            {BUSINESS_LOCATION}
          </div>

          <h1 className="font-display mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
            L&apos;Éclat des Nuits{" "}
            <span className="bg-gradient-to-r from-[#E2E8F0] via-[#D4AF37] to-[#60A5FA] bg-clip-text text-transparent">
              de Bastos
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Bienvenue au <strong className="text-white">Crystal Lounge Bastos</strong>,
            le sanctuaire nocturne incontournable du Carrefour Bastos à Yaoundé.
            Cocktails haute mixologie, grillades parfumées au charbon de bois,
            salon chicha raffiné, DJ sets vibrants et carrés VIP sur-mesure.
          </p>

          {/* Feature pills */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {HERO_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-[#E2E8F0] backdrop-blur-md"
                >
                  <Icon className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {pill.label}
                </span>
              );
            })}
          </div>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reservation"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8CA64] to-[#C89F2B] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#080B14] shadow-[0_0_35px_rgba(212,175,55,0.35)] transition hover:scale-[1.02] hover:brightness-110"
            >
              Réserver un Carré VIP
            </a>
            <a
              href="#carte-vip"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[#0F1526]/70 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#2563EB] hover:bg-[#2563EB]/20"
            >
              Explorer la Carte & Packs
            </a>
          </div>

          {/* Evening Info Bar */}
          <div className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#0B1020]/80 p-5 backdrop-blur-xl sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Horaires Lounge
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  Tous les jours · 17h00 – 04h00
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Adresse
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  Carrefour Bastos, Yaoundé
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Conciergerie VIP
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  {PRIMARY_PHONE_DISPLAY}
                </p>
                <p className="text-xs text-[#94A3B8]">{SECONDARY_PHONE_DISPLAY}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
