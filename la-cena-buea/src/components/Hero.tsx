import {
  ArrowRight,
  Clock,
  Flame,
  MapPin,
  Sparkles,
  Wine,
} from "lucide-react";
import { BUSINESS_PHONE_DISPLAY } from "@/lib/menu";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-20">
      {/* Background Photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="LA CENA Restaurant & Lounge candlelit dining and cocktails in Molyko, Buea"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0A0B]/95 via-[#0D0A0B]/75 to-[#0D0A0B]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A0B] via-transparent to-[#0D0A0B]/55" />
      </div>

      {/* Subtle Warm Ambient Glow */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-[#C85A32]/15 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#D4A359]/10 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D4A359]/35 bg-[#161113]/80 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#D4A359]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E8C78B]">
              Molyko, Buea · Evening Dining &amp; Cocktail Lounge
            </span>
          </div>

          {/* Editorial Headline */}
          <h1 className="font-editorial text-4xl font-medium leading-[1.08] tracking-tight text-[#FAF6F0] sm:text-6xl lg:text-[4.25rem]">
            Where Buea&rsquo;s Nights{" "}
            <span className="italic text-[#D4A359]">Glow in Ember</span> &amp;
            Velvet.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D8CFC4] sm:text-lg">
            Charcoal-braised Cameroonian delicacies, refined continental plates,
            and hand-crafted cocktails poured in an intimate obsidian-and-gold
            sanctuary near Total Energies, Molyko.
          </p>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reserve"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D4A359] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0A0B] shadow-lg shadow-[#D4A359]/15 transition-all hover:bg-[#E8C78B]"
            >
              Reserve a Table
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#FAF6F0]/25 bg-[#161113]/70 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] backdrop-blur-md transition-all hover:border-[#D4A359] hover:text-[#D4A359]"
            >
              Order Takeaway &amp; Menu
            </a>
          </div>

          {/* Culinary & Lounge Highlights */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#FAF6F0]/15 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A32]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                  Hardwood Ember Grill
                </p>
                <p className="mt-0.5 text-xs text-[#B9AEA0]">
                  Braised bar fish, ribs &amp; Penja pepper mains
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Wine className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A359]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                  Cocktail &amp; Wine Lounge
                </p>
                <p className="mt-0.5 text-xs text-[#B9AEA0]">
                  Signature pours, cellar reds &amp; VIP booths
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A359]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                  Open Daily
                </p>
                <p className="mt-0.5 text-xs text-[#B9AEA0]">
                  12:00 PM – 1:00 AM · Live Fri–Sun
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Info Strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-[#D4A359]/15 bg-[#0D0A0B]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-[#B9AEA0] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#D4A359]" />
            <span>Near Total Energies, Molyko, Buea, Cameroon</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-[#FAF6F0]/40">|</span>
            <span>Concierge &amp; WhatsApp: {BUSINESS_PHONE_DISPLAY}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
