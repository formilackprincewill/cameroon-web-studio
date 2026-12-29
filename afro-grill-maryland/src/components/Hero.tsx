import { ArrowRight, CalendarHeart, Clock, Flame, MapPin, Star } from "lucide-react";
import { BUSINESS_ADDRESS } from "@/lib/catalog";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#120E0C] text-[#FAF7F2]">
      {/* Background Hero Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Afro Grill Laurel Maryland charcoal-grilled tilapia, beef suya, and authentic Cameroonian cuisine"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120E0C] via-[#120E0C]/85 to-[#120E0C]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120E0C] via-transparent to-[#120E0C]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8">
        <div className="max-w-3xl">
          {/* Eyebrow Pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D99B38]/35 bg-[#1C1512]/80 px-4 py-1.5 text-xs font-medium tracking-wide text-[#D99B38] backdrop-blur-sm">
            <Flame className="h-3.5 w-3.5 text-[#C85A28]" />
            <span>Laurel, MD · Serving Maryland, Washington D.C. &amp; Northern Virginia</span>
          </div>

          {/* Editorial Headline */}
          <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF7F2] sm:text-5xl lg:text-6xl">
            Live Charcoal Fire.{" "}
            <span className="italic text-[#D99B38]">Authentic Cameroonian</span>{" "}
            Hospitality in the Heart of the DMV.
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/80 sm:text-lg">
            From whole hardwood-grilled tilapia and spiced beef suya to slow-simmered
            Ndolé Royale, Eru, and Poulet DG — dine with us in Laurel, order hot
            takeout, or elevate your wedding, graduation, and corporate gala with
            our full-service DMV event catering.
          </p>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#C85A28] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] shadow-lg shadow-[#C85A28]/25 transition-all hover:bg-[#A5451B]"
            >
              Explore Menu &amp; Order Online
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#catering-inquiry"
              className="inline-flex items-center gap-2 rounded-full border border-[#D99B38]/45 bg-[#1C1512]/70 px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] backdrop-blur-sm transition-all hover:border-[#D99B38] hover:bg-[#D99B38]/15"
            >
              <CalendarHeart className="h-4 w-4 text-[#D99B38]" />
              Request Wedding / Event Quote
            </a>
          </div>

          {/* Trust & Location Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#FAF7F2]/12 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D99B38]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF7F2]">
                  Laurel Dining Room
                </p>
                <p className="mt-0.5 text-xs text-[#FAF7F2]/65">
                  {BUSINESS_ADDRESS}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D99B38]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF7F2]">
                  Kitchen &amp; Grill Hours
                </p>
                <p className="mt-0.5 text-xs text-[#FAF7F2]/65">
                  Tue–Sun · 12:00 PM – 10:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Star className="mt-0.5 h-4 w-4 shrink-0 text-[#D99B38]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF7F2]">
                  DMV Event Catering
                </p>
                <p className="mt-0.5 text-xs text-[#FAF7F2]/65">
                  Weddings, Graduations &amp; Corporate (20–500 Guests)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
