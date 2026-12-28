import {
  ArrowRight,
  CalendarCheck2,
  MapPin,
  ShieldCheck,
  UtensilsCrossed,
  Wind,
  Zap,
} from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, SAMPLE_LOOKUP_CODE } from "@/lib/hotel";

const HERO_PILLARS = [
  {
    icon: Wind,
    title: "Air-Conditioned Comfort",
    detail: "Whisper-quiet split A/C & orthopedic bedding in every room",
  },
  {
    icon: Zap,
    title: "24/7 Power & Security",
    detail: "Uninterrupted backup power & gated round-the-clock security",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant & Lounge Bar",
    detail: "Fresh Cameroonian & continental dining served daily",
  },
  {
    icon: CalendarCheck2,
    title: "Direct Online Booking",
    detail: "Instant reservation code with zero booking commissions",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-shamrock-deep text-ivory">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Shamrock Hotel Kumba exterior and welcoming courtyard"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-shamrock-deep/95 via-shamrock-deep/80 to-charcoal/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-shamrock-deep via-transparent to-shamrock-deep/30" />
      </div>

      {/* Main Content */}
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-shamrock/60 px-4 py-1.5 text-xs font-medium tracking-wide text-gold-light backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              Kumba, Meme Division · South West Region, Cameroon
            </div>

            <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
              Kumba&apos;s Serene Sanctuary of{" "}
              <span className="italic text-gold-light">Refined</span> Boutique
              Hospitality.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
              Welcome to <strong className="font-semibold text-ivory">Shamrock Hotel</strong>{" "}
              — where warm Cameroonian grace meets modern executive comfort. Enjoy
              cool air-conditioned rooms and suites, uninterrupted 24/7 power and
              security, fine local dining, and instant online reservations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#reserve"
                className="inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-charcoal shadow-lg shadow-charcoal/25 transition-all hover:bg-gold-light"
              >
                Reserve Your Room
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#rooms"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/30 bg-ivory/10 px-6 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition-colors hover:border-gold/60 hover:bg-ivory/15"
              >
                Explore Rooms &amp; Suites
              </a>
              <a
                href="#lookup"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-gold-light underline-offset-4 hover:underline"
              >
                Track Booking ({SAMPLE_LOOKUP_CODE})
              </a>
            </div>
          </div>

          {/* Editorial Highlight Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-gold/30 bg-shamrock-deep/80 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-ivory/15 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Direct Rates · XAF
                  </p>
                  <p className="font-editorial mt-1 text-2xl font-semibold text-ivory">
                    From 22,000 XAF
                  </p>
                </div>
                <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-light">
                  Per Night
                </span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
                  Instant confirmation &amp; WhatsApp concierge
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
                  Flexible pay-at-hotel or Mobile Money options
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
                  24/7 Front Desk: {BUSINESS_PHONE_DISPLAY}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Pillar Bar */}
        <div className="mt-14 grid gap-4 border-t border-ivory/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-3.5 rounded-xl bg-ivory/[0.04] p-4 ring-1 ring-ivory/10"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold-light">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-sans text-sm font-semibold text-ivory">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/70">
                    {pillar.detail}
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
