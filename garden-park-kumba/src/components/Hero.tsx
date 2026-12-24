import { ArrowRight, CalendarHeart, Clock, Flame, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#11281D] text-[#FAF8F3]">
      <div className="absolute inset-0">
        <img
          src="/images/hero-garden.jpg"
          alt="Sunlit al fresco dining courtyard at Garden Park Restaurant in Kumba Town"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11281D]/92 via-[#11281D]/74 to-[#11281D]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#11281D]/85 via-transparent to-[#11281D]/25" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:pt-32">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#F7E8D4]/25 bg-[#1A3B2B]/80 px-4 py-2 text-xs font-medium tracking-wide text-[#F7E8D4] backdrop-blur-sm sm:text-[13px]">
            <span className="h-2 w-2 rounded-full bg-[#C67A2E]" />
            <span>
              Beside Post Office, Kumba Town · Open Daily 6:00 AM – 11:00 PM ·
              Indoor &amp; Al Fresco Garden Dining
            </span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF8F3] sm:text-5xl lg:text-6xl">
            Sunlit Garden Dining &amp;{" "}
            <span className="italic text-[#F7E8D4]">Open-Flame</span>{" "}
            Cameroonian Hospitality.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/85 sm:text-lg">
            From early morning breakfast beneath the palms to smoky Kumba Jollof,
            charcoal-roasted fish, and lantern-lit evening celebrations — Garden
            Park Restaurant is Kumba Town&apos;s lush culinary sanctuary beside
            the Post Office.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C67A2E] px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] shadow-lg shadow-[#11281D]/30 transition-all hover:bg-[#A5611E]"
            >
              Explore Menu &amp; Order
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#order"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#FAF8F3]/35 bg-[#FAF8F3]/10 px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] backdrop-blur-sm transition-all hover:bg-[#FAF8F3]/20"
            >
              <CalendarHeart className="h-4 w-4 text-[#F7E8D4]" />
              Book Garden Event
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#FAF8F3]/15 pt-8 sm:grid-cols-3">
          <div className="flex items-start gap-3.5 rounded-2xl bg-[#11281D]/55 p-4 backdrop-blur-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C67A2E]/20 text-[#F7E8D4]">
              <Flame className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#FAF8F3]">
                Plates from 3,000 XAF
              </p>
              <p className="mt-0.5 text-xs text-[#FAF8F3]/75">
                Fresh Jollof, charcoal grill, roasted fish &amp; morning platters
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl bg-[#11281D]/55 p-4 backdrop-blur-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C67A2E]/20 text-[#F7E8D4]">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#FAF8F3]">
                6:00 AM – 11:00 PM Daily
              </p>
              <p className="mt-0.5 text-xs text-[#FAF8F3]/75">
                Breakfast, business lunch, takeaway &amp; lantern-lit dinners
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl bg-[#11281D]/55 p-4 backdrop-blur-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C67A2E]/20 text-[#F7E8D4]">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#FAF8F3]">
                Beside the Post Office
              </p>
              <p className="mt-0.5 text-xs text-[#FAF8F3]/75">
                Central Kumba Town · Indoor lounge &amp; private garden lawn
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
