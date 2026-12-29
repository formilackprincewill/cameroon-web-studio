import {
  ArrowRight,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FDFBF8]">
      {/* Subtle warm editorial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#F4EAE3] opacity-70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-[#C58B65]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C58B65]/35 bg-[#F4EAE3]/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#241618]">
              <Sparkles className="h-3.5 w-3.5 text-[#C58B65]" />
              DMV&apos;s Premier 2-Location Braiding Sanctuary
            </div>

            <h1 className="font-editorial mt-6 text-5xl font-semibold leading-[1.03] tracking-tight text-[#241618] sm:text-6xl lg:text-[4.25rem]">
              Tension-Free Luxury{" "}
              <span className="italic text-[#C58B65]">Braids</span> Crafted in
              Maryland.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#644F52] sm:text-lg">
              Welcome to <strong className="font-semibold text-[#241618]">Sugar Braid</strong>{" "}
              — two serene, editorial hair braiding studios in{" "}
              <strong className="font-semibold text-[#241618]">Silver Spring</strong>{" "}
              and <strong className="font-semibold text-[#241618]">Bowie, MD</strong>.
              We specialize in weightless knotless braids, human-hair boho curls,
              sculpted stitch cornrows, silky twists, and restorative loc styling.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#book"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#241618] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FDFBF8] shadow-md transition-all hover:bg-[#3A2427]"
              >
                Book Your Chair
                <ArrowRight className="h-4 w-4 text-[#C58B65] transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-[#241618]/20 bg-white/70 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#241618] transition-colors hover:border-[#C58B65] hover:bg-[#F4EAE3]/60"
              >
                Explore Menu &amp; Pricing
              </a>
            </div>

            {/* Dual Studio Quick Pills */}
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#241618]/10 bg-white/80 p-4 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C58B65]">
                  <MapPin className="h-3.5 w-3.5" />
                  Silver Spring Studio
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#241618]">
                  8241 Georgia Ave, Suite 125
                </p>
                <a
                  href="tel:+12403811172"
                  className="mt-1 inline-block text-xs font-medium text-[#644F52] hover:text-[#C58B65]"
                >
                  +1 (240) 381-1172
                </a>
              </div>

              <div className="rounded-2xl border border-[#241618]/10 bg-white/80 p-4 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C58B65]">
                  <MapPin className="h-3.5 w-3.5" />
                  Bowie Studio
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#241618]">
                  Bowie, MD · Private Lounge
                </p>
                <a
                  href="tel:+13017689906"
                  className="mt-1 inline-block text-xs font-medium text-[#644F52] hover:text-[#C58B65]"
                >
                  +1 (301) 768-9906
                </a>
              </div>
            </div>
          </div>

          {/* Editorial Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#241618]/10 bg-[#241618] shadow-2xl">
                <img
                  src="/images/hero.jpg"
                  alt="Luxury knotless and bohemian braids styled at Sugar Braid Maryland"
                  className="h-[460px] w-full object-cover object-center sm:h-[540px]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241618]/75 via-[#241618]/10 to-transparent" />

                {/* Floating editorial caption */}
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-white/15 bg-[#241618]/75 p-4 text-[#FDFBF8] backdrop-blur-md">
                  <div>
                    <div className="flex items-center gap-1 text-[#C58B65]">
                      <Star className="h-3.5 w-3.5 fill-[#C58B65]" />
                      <Star className="h-3.5 w-3.5 fill-[#C58B65]" />
                      <Star className="h-3.5 w-3.5 fill-[#C58B65]" />
                      <Star className="h-3.5 w-3.5 fill-[#C58B65]" />
                      <Star className="h-3.5 w-3.5 fill-[#C58B65]" />
                      <span className="ml-1.5 text-xs font-semibold text-[#FDFBF8]">
                        4.9 / 5.0 DMV Rated
                      </span>
                    </div>
                    <p className="font-editorial mt-1 text-xl font-medium">
                      Hair Included on All Knotless &amp; Boho Installs
                    </p>
                  </div>
                  <span className="rounded-full bg-[#C58B65] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#241618]">
                    Zero Edge Tension
                  </span>
                </div>
              </div>

              {/* Trust Strip under photo */}
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl border border-[#241618]/10 bg-[#F4EAE3]/70 px-3 py-3">
                  <ShieldCheck className="mx-auto h-4 w-4 text-[#C58B65]" />
                  <p className="mt-1 text-xs font-semibold text-[#241618]">
                    Scalp-First
                  </p>
                  <p className="text-[11px] text-[#644F52]">Gentle Tension</p>
                </div>
                <div className="rounded-2xl border border-[#241618]/10 bg-[#F4EAE3]/70 px-3 py-3">
                  <Clock className="mx-auto h-4 w-4 text-[#C58B65]" />
                  <p className="mt-1 text-xs font-semibold text-[#241618]">
                    On-Time Chairs
                  </p>
                  <p className="text-[11px] text-[#644F52]">No Double Booking</p>
                </div>
                <div className="rounded-2xl border border-[#241618]/10 bg-[#F4EAE3]/70 px-3 py-3">
                  <Sparkles className="mx-auto h-4 w-4 text-[#C58B65]" />
                  <p className="mt-1 text-xs font-semibold text-[#241618]">
                    Raw Human Hair
                  </p>
                  <p className="text-[11px] text-[#644F52]">Boho Curl Ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
