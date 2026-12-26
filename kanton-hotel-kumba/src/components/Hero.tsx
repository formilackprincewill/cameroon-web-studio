import {
  ArrowRight,
  MapPin,
  Search,
  Shield,
  Star,
  Utensils,
  Zap,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#14213D] text-[#F9F7F3]">
      {/* Architectural Hero Photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Kanton Hotel (K-Town Hotel) exterior and hospitality architecture in Central Kumba Town"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1629]/95 via-[#14213D]/80 to-[#14213D]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1629] via-transparent to-[#0D1629]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="max-w-3xl">
          {/* Verified Reputation Pill */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#C59B5F]/40 bg-[#14213D]/80 px-4 py-1.5 text-xs font-medium tracking-wide text-[#F9F7F3] backdrop-blur-sm">
            <span className="inline-flex items-center gap-1 text-[#C59B5F]">
              <Star className="h-3.5 w-3.5 fill-[#C59B5F]" />
              90+ Verified Google Reviews
            </span>
            <span className="text-[#C59B5F]/40">•</span>
            <span className="inline-flex items-center gap-1 text-[#F9F7F3]/90">
              <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
              Central Kumba Town, South West Region
            </span>
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Timeless Hospitality in the Heart of{" "}
            <span className="italic text-[#C59B5F]">Kumba Town</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F9F7F3]/85 sm:text-lg">
            Welcome to <strong className="font-semibold text-white">Kanton Hotel (K-Town Hotel)</strong> —
            Central Kumba&apos;s trusted address for corporate executives, NGO delegations,
            and visiting families. Enjoy serene air-conditioned rooms, 24/7 uninterrupted
            power and gated security, and warm Cameroonian dining just steps from town.
          </p>

          {/* Direct CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#reserve"
              className="inline-flex items-center gap-2 rounded-sm bg-[#C59B5F] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#14213D] shadow-lg transition-all hover:bg-[#d4ab6f]"
            >
              Book Your Room Direct
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#lookup"
              className="inline-flex items-center gap-2 rounded-sm border border-[#F9F7F3]/30 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-all hover:border-[#C59B5F] hover:bg-white/15"
            >
              <Search className="h-4 w-4 text-[#C59B5F]" />
              Check Reservation
            </a>
          </div>
        </div>

        {/* Bottom Value Bar */}
        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <div className="rounded-sm bg-[#C59B5F]/15 p-2.5 text-[#C59B5F]">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-base font-semibold text-white">
                24/7 Power & A/C
              </p>
              <p className="mt-0.5 text-xs text-[#F9F7F3]/75">
                Automatic standby generator & continuous climate comfort
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-sm bg-[#C59B5F]/15 p-2.5 text-[#C59B5F]">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-base font-semibold text-white">
                Gated 24/7 Security
              </p>
              <p className="mt-0.5 text-xs text-[#F9F7F3]/75">
                Monitored compound with secure private guest parking
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-sm bg-[#C59B5F]/15 p-2.5 text-[#C59B5F]">
              <Utensils className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-base font-semibold text-white">
                Restaurant & Bar
              </p>
              <p className="mt-0.5 text-xs text-[#F9F7F3]/75">
                Cameroonian classics, continental breakfast & evening lounge
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-sm bg-[#C59B5F]/15 p-2.5 text-[#C59B5F]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-base font-semibold text-white">
                Central K-Town Access
              </p>
              <p className="mt-0.5 text-xs text-[#F9F7F3]/75">
                Minutes from Meme Division offices, banks & town center
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
