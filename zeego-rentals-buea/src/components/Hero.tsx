import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  PlaneLanding,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PRIMARY_PHONE, SECONDARY_PHONE } from "@/lib/fleet";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0F141E] text-white">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="ZeeGo Transport and Rentals executive SUV and sedan fleet in Buea"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F141E] via-[#0F141E]/88 to-[#0F141E]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F141E] via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/40 bg-[#059669]/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-300">
              <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
              Mayor Street, Molyko · Buea, South West Region
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Executive Car Rentals &amp;{" "}
              <span className="bg-gradient-to-r from-[#10B981] via-[#059669] to-[#F59E0B] bg-clip-text text-transparent">
                Douala Airport Transfers
              </span>{" "}
              from Buea.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Move across Buea, Limbe, Kumba, and Douala International Airport
              (DLA) with inspected AC sedans, rugged 4x4 Prado SUVs, and vetted
              bilingual chauffeurs—dispatched directly from our Mayor Street,
              Molyko hub.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#book"
                className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#059669]/30 transition hover:bg-[#047857]"
              >
                Book a Vehicle or Transfer
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#fleet"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
              >
                Explore Fleet &amp; XAF Rates
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
              <div>
                <p className="font-display text-2xl font-bold text-white">
                  24/7
                </p>
                <p className="text-xs text-slate-400">
                  DLA Airport Meet &amp; Greet
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#10B981]">
                  28k+
                </p>
                <p className="text-xs text-slate-400">
                  XAF Daily Sedan Rates
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#F59E0B]">
                  100%
                </p>
                <p className="text-xs text-slate-400">
                  AC &amp; Mechanically Audited
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">
                  15 min
                </p>
                <p className="text-xs text-slate-400">
                  Molyko Dispatch Confirmation
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-[#171F2E]/90 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                    Direct Buea Dispatch Desk
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-white">
                    Why Travelers Trust ZeeGo
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#059669]/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
                  Open Now
                </span>
              </div>

              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-3">
                  <PlaneLanding className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Flight-Tracked Buea ↔ DLA Transfers
                    </p>
                    <p className="text-xs text-slate-400">
                      All-inclusive XAF fares covering tolls, fuel, and 60 mins
                      arrivals waiting time.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Chauffeur or Self-Drive Flexibility
                    </p>
                    <p className="text-xs text-slate-400">
                      Drive yourself with a valid license or add a uniformed
                      local driver for 15,000 XAF/day.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Limbe, Kumba &amp; Corporate Field Ready
                    </p>
                    <p className="text-xs text-slate-400">
                      4x4 Prados and Hilux double-cabs with official receipts
                      for NGOs and corporate teams.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Instant Booking Reference &amp; Live Tracking
                    </p>
                    <p className="text-xs text-slate-400">
                      Receive a ZGR-2026-XXXX code immediately to track driver
                      assignment and dispatch status.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#0F141E] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  24/7 WhatsApp &amp; Voice Lines
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                    {PRIMARY_PHONE}
                  </span>
                  <span className="text-slate-400">/</span>
                  <span>{SECONDARY_PHONE}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
