import {
  ArrowRight,
  CarFront,
  CheckCircle2,
  KeyRound,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_LOCATION, SAMPLE_TRACKING_CODE } from "@/lib/catalog";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] text-[#F8F7F4]">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="iCreate Properties & Car Rentals — Modern architectural residence in Buea, Cameroon"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/90 to-[#0F172A]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-[#0F172A]/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-24">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/40 bg-[#0F172A]/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FDE68A] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
              {BUSINESS_LOCATION}
            </div>

            <h1 className="font-editorial mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Buea&apos;s Trusted Address for{" "}
              <span className="text-[#F59E0B]">Verified Real Estate</span> &amp;{" "}
              Executive Car Rentals.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              From sunlit Molyko apartments, UB student studios, and titled
              plots to chauffeur-driven 4x4 SUVs for Buea, Limbe, and Douala
              airport transfers — one accountable agency on Molyko–Buea Town
              Road.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#listings"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D97706] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#D97706]/25 transition hover:bg-[#B45309]"
              >
                Explore Properties &amp; Fleet
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Book Viewing or Reserve Car
              </a>
              <a
                href="#tracker"
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-emerald-300 transition hover:text-emerald-200"
              >
                <Search className="h-4 w-4" />
                Track Ref ({SAMPLE_TRACKING_CODE})
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-7 text-xs font-medium text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Zero-Dispute Verified Listings
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Transparent XAF Pricing
              </span>
              <span className="inline-flex items-center gap-2">
                <CarFront className="h-4 w-4 text-[#F59E0B]" />
                Same-Day Vehicle Dispatch
              </span>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/15 bg-[#0F172A]/80 p-6 shadow-2xl backdrop-blur-md">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#F59E0B] uppercase">
                Two Divisions · One Standard
              </p>
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#047857]/25 text-emerald-300">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">
                      Real Estate Agency
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Apartments, UB student housing, commercial offices &amp;
                      surveyor-verified titled land across Buea.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D97706]/25 text-[#FDE68A]">
                    <CarFront className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">
                      Executive Car Rentals
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Prado TX-L 4x4s, RAV4 crossovers, sedans &amp; 14-seater
                      vans with optional professional chauffeurs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-5 text-center">
                <div>
                  <p className="font-editorial text-xl font-semibold text-white">
                    100%
                  </p>
                  <p className="text-[11px] text-slate-400">Verified Titles</p>
                </div>
                <div>
                  <p className="font-editorial text-xl font-semibold text-[#F59E0B]">
                    24/7
                  </p>
                  <p className="text-[11px] text-slate-400">Fleet Support</p>
                </div>
                <div>
                  <p className="font-editorial text-xl font-semibold text-emerald-400">
                    Buea
                  </p>
                  <p className="text-[11px] text-slate-400">Molyko Corridor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
