import {
  ArrowRight,
  CalendarCheck,
  MapPin,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import { BUSINESS_LOCATION, SAMPLE_BOOKING_CODE } from "@/lib/catalog";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#081A31] text-[#FAF7F2]">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Piscine extérieure et architecture de Makepe Palace Hotel à Douala"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081A31]/95 via-[#0E294B]/80 to-[#0E294B]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081A31] via-transparent to-[#081A31]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4A045]/40 bg-[#0E294B]/70 px-4 py-1.5 text-xs font-medium tracking-wide text-[#FAF7F2] backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-[#D4A045]" />
            <span>{BUSINESS_LOCATION}</span>
          </div>

          <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF7F2] sm:text-5xl lg:text-6xl">
            L&apos;élégance d&apos;un palace, la fraîcheur d&apos;une{" "}
            <span className="italic text-[#D4A045]">oasis</span> au cœur de
            Makepe.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg">
            À deux pas du carrefour Makepe Rhône Poulenc,{" "}
            <strong className="font-semibold text-white">
              Makepe Palace Hotel
            </strong>{" "}
            réunit suites lumineuses, piscine extérieure turquoise, bar &amp;
            restaurant gastronomique et tranquillité 24h/24. Réservez en direct
            sans commission.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#reserver"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#D4A045] px-7 py-3.5 text-sm font-semibold text-[#081A31] shadow-lg shadow-[#081A31]/30 transition-all hover:bg-[#e2b056]"
            >
              <CalendarCheck className="h-4 w-4" />
              Réserver en direct
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#chambres"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/30 bg-[#FAF7F2]/10 px-6 py-3.5 text-sm font-medium text-[#FAF7F2] backdrop-blur-sm transition-colors hover:bg-[#FAF7F2]/20"
            >
              Découvrir nos chambres
            </a>
            <a
              href="#suivi"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4A045] underline-offset-4 hover:underline"
            >
              Suivre une réservation ({SAMPLE_BOOKING_CODE})
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="rounded-2xl border border-white/10 bg-[#0E294B]/70 p-4 backdrop-blur-md">
            <Waves className="h-5 w-5 text-[#0D9488]" />
            <p className="mt-2.5 text-sm font-semibold text-white">
              Piscine Extérieure
            </p>
            <p className="mt-0.5 text-xs text-[#FAF7F2]/70">
              Transats &amp; cocktails au bord de l&apos;eau
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0E294B]/70 p-4 backdrop-blur-md">
            <UtensilsCrossed className="h-5 w-5 text-[#D4A045]" />
            <p className="mt-2.5 text-sm font-semibold text-white">
              Bar &amp; Gastronomie
            </p>
            <p className="mt-0.5 text-xs text-[#FAF7F2]/70">
              Cuisine camerounaise &amp; internationale
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0E294B]/70 p-4 backdrop-blur-md">
            <ShieldCheck className="h-5 w-5 text-[#0D9488]" />
            <p className="mt-2.5 text-sm font-semibold text-white">
              Sécurité &amp; Énergie 24/7
            </p>
            <p className="mt-0.5 text-xs text-[#FAF7F2]/70">
              Groupe électrogène &amp; parking surveillé
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0E294B]/70 p-4 backdrop-blur-md">
            <Sparkles className="h-5 w-5 text-[#D4A045]" />
            <p className="mt-2.5 text-sm font-semibold text-white">
              0% Commission
            </p>
            <p className="mt-0.5 text-xs text-[#FAF7F2]/70">
              Tarif direct réception dès 45 000 FCFA
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
