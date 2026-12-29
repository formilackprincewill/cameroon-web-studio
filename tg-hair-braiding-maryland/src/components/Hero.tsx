import { ArrowRight, CheckCircle2, MapPin, Sparkles, Star } from "lucide-react";
import { BUSINESS_ADDRESS, BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_E164 } from "@/lib/catalog";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#1F1523]/10 bg-[#FAF9F7]">
      {/* Subtle architectural accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#C89B4F]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-[#3D6B59]/8 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B4F]/40 bg-[#F3EFE9] px-3.5 py-1.5 text-xs font-medium text-[#1F1523]">
            <MapPin className="h-3.5 w-3.5 text-[#3D6B59]" />
            <span>Downtown Silver Spring · 8313 Fenton St, Suite #4</span>
          </div>

          <h1 className="font-editorial mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F1523] sm:text-5xl lg:text-[3.5rem]">
            Tension-Free{" "}
            <span className="italic text-[#3D6B59]">Precision Braids</span>{" "}
            Crafted for the DMV.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C4E63] sm:text-lg">
            Welcome to <strong className="font-semibold text-[#1F1523]">TG Hair Braiding</strong>{" "}
            on Fenton Street. From featherlight knotless box braids and lush
            human-hair bohemian curls to sculpted Fulani crowns and silky twists,
            every set is parted with care—with pre-stretched braiding hair
            included.
          </p>

          {/* Key Promises */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[
              "Pre-stretched hair included on full sets",
              "Zero-tension knotless root technique",
              "Private Suite #4 comfort on Fenton St",
              "Walkable from Silver Spring Metro",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-[#1F1523]/85"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3D6B59]" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-full bg-[#1F1523] px-7 py-3.5 text-sm font-semibold text-[#FAF9F7] shadow-sm transition-all hover:bg-[#2E2034] hover:shadow-md"
            >
              Book Your Chair Online
              <ArrowRight className="h-4 w-4 text-[#C89B4F]" />
            </a>
            <a
              href="#styles"
              className="inline-flex items-center gap-2 rounded-full border border-[#1F1523]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#1F1523] transition-colors hover:border-[#C89B4F] hover:bg-[#F3EFE9]"
            >
              Explore Styles & USD Pricing
            </a>
          </div>

          {/* Trust & Quick Contact Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#1F1523]/10 pt-6 text-xs text-[#5C4E63]">
            <div className="flex items-center gap-1.5">
              <div className="flex items-center text-[#C89B4F]">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-[#1F1523]">5.0 Rated</span>
              <span>by Silver Spring & DC clients</span>
            </div>
            <div className="hidden h-3.5 w-px bg-[#1F1523]/15 sm:block" />
            <a
              href={`tel:+${BUSINESS_PHONE_E164}`}
              className="font-medium text-[#1F1523] underline decoration-[#C89B4F]/60 underline-offset-4 hover:text-[#3D6B59]"
            >
              Call / Text {BUSINESS_PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Right Editorial Hero Photography */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#1F1523]/10 bg-[#1F1523] shadow-2xl">
            <img
              src="/images/hero.jpg"
              alt="Precision knotless and bohemian braids at TG Hair Braiding in Silver Spring, Maryland"
              className="h-[420px] w-full object-cover object-center sm:h-[520px]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1523]/75 via-[#1F1523]/15 to-transparent" />

            {/* Floating Studio Editorial Card */}
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#1F1523]/85 p-4 text-[#FAF9F7] backdrop-blur-md sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C89B4F]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Hair-Included Packages</span>
                  </div>
                  <p className="font-editorial mt-1 text-lg font-medium leading-snug text-white">
                    Knotless, Bohemian, Fulani & Twists
                  </p>
                  <p className="mt-0.5 text-xs text-white/75">
                    {BUSINESS_ADDRESS}
                  </p>
                </div>
                <div className="shrink-0 rounded-xl bg-[#C89B4F]/20 px-3 py-2 text-right">
                  <span className="block text-[10px] uppercase tracking-wider text-[#E8D5B0]">
                    Starting at
                  </span>
                  <span className="font-editorial text-xl font-semibold text-white">
                    $85
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
