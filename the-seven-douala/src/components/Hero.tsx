import {
  MapPin,
  Sparkles,
  UtensilsCrossed,
  Wine,
  Music,
  Clock,
  ArrowRight,
} from "lucide-react";
import { BUSINESS_PHONE_DISPLAY } from "@/lib/catalog";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
      {/* Background photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.jpg"
          alt="The Seven Restaurant & Lounge à Bonamoussadi, Douala"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A0E] via-[#0B0A0E]/75 to-[#0B0A0E]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A0E]/92 via-[#0B0A0E]/55 to-transparent" />
        <div className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-[#D4AF37]/12 blur-3xl" />
        <div className="pointer-events-none absolute right-10 top-24 h-72 w-72 rounded-full bg-[#D97706]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#0B0A0E]/70 px-4 py-1.5 text-xs font-medium text-[#EBCF70] backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Près du Rond-Point Maetur · Bonamoussadi, Douala</span>
          </div>

          <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF8F5] sm:text-6xl lg:text-7xl">
            L&apos;Art du Dîner Chic &amp; des{" "}
            <span className="gold-gradient-text italic">Soirées Velours</span> à
            Bonamoussadi.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F5]/80 sm:text-lg">
            À deux pas du Rond-Point Maetur,{" "}
            <strong className="font-semibold text-[#FAF8F5]">
              The Seven Restaurant &amp; Lounge
            </strong>{" "}
            réunit cuisine gastronomique, grillades &amp; poissons braisés
            d&apos;exception, cocktails signatures et carrés VIP dans une
            atmosphère feutrée et vibrante.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#reserver"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E2BE4C] to-[#D97706] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#0B0A0E] shadow-xl shadow-[#D4AF37]/20 transition-all hover:scale-[1.01] hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              Réserver Table ou Carré VIP
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#carte"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#131118]/75 px-7 py-4 text-sm font-semibold text-[#FAF8F5] backdrop-blur-md transition-all hover:border-[#D4AF37] hover:bg-[#191620]"
            >
              Découvrir la Carte
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {[
              {
                icon: UtensilsCrossed,
                title: "Table & Braise",
                sub: "Cuisine fine & grillades",
              },
              {
                icon: Wine,
                title: "Mixologie",
                sub: "Cocktails & cave prestige",
              },
              {
                icon: Music,
                title: "Afterwork & DJ",
                sub: "Ambiance lounge chic",
              },
              {
                icon: Clock,
                title: "Ouvert 7j/7",
                sub: BUSINESS_PHONE_DISPLAY,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#D4AF37]/20 bg-[#131118]/75 p-4 backdrop-blur-md"
              >
                <item.icon className="mb-2 h-4 w-4 text-[#D4AF37]" />
                <p className="text-sm font-semibold text-[#FAF8F5]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-[#B6AEA0]">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
