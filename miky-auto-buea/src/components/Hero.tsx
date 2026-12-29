import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  FileCheck2,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_PHONE_DISPLAY } from "@/lib/inventory";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0C1118] text-white">
      {/* Background Hero Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Miky Auto Buea luxury showroom vehicles"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C1118] via-[#0C1118]/85 to-[#0C1118]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C1118] via-transparent to-[#0C1118]/40" />
        <div className="showroom-grid absolute inset-0 opacity-60" />
      </div>

      {/* Crimson ambient glow */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#DC2626]/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-12 h-80 w-80 rounded-full bg-[#D97706]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="max-w-3xl">
          {/* Top Eyebrow */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-slate-200 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
            <span>BUEA&apos;S PREMIER AUTOMOTIVE SHOWROOM</span>
            <span className="text-slate-500">·</span>
            <span className="text-[#F59E0B]">DOUALA PORT CUSTOMS CLEARED</span>
          </div>

          {/* Headline */}
          <h1 className="font-editorial mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Clean Imports.{" "}
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Verified Papers.
            </span>{" "}
            <span className="text-[#DC2626]">Driven in Buea.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Miky Auto delivers hand-selected foreign-used and locally registered{" "}
            <strong className="font-semibold text-white">
              Toyota, Mercedes-Benz, Lexus &amp; Honda
            </strong>{" "}
            vehicles across Buea and the South West Region—backed by transparent
            Douala customs clearance, VIN verification, and instant showroom
            inspection booking.
          </p>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#inventory"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#DC2626] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-red-950/50 transition hover:bg-[#B91C1C]"
            >
              Browse Live Stock
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#book-inspection"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:border-[#D97706]/70 hover:bg-white/15"
            >
              <CalendarCheck2 className="h-4 w-4 text-[#F59E0B]" />
              Book Inspection / Test Drive
            </a>
          </div>

          {/* Quick Contact Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#DC2626]" />
              Buea, South West Region, Cameroon
            </span>
            <a
              href="tel:+237653761808"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#F59E0B]"
            >
              <Phone className="h-3.5 w-3.5 text-[#F59E0B]" />
              {BUSINESS_PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Bottom Floating Showroom Spec Bar */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#141C27]/85 p-5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC2626]/15 text-[#DC2626]">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-white">
                  100% Customs Verified
                </div>
                <p className="text-xs text-slate-400">
                  Full Douala Port D3, SGS &amp; chassis clearance
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#141C27]/85 p-5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D97706]/15 text-[#F59E0B]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-white">
                  150-Point Diagnostics
                </div>
                <p className="text-xs text-slate-400">
                  Bring your trusted mechanic for OBD &amp; road test
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#141C27]/85 p-5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                <BadgeCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-white">
                  Direct USA · Dubai · EU Imports
                </div>
                <p className="text-xs text-slate-400">
                  Custom pre-orders delivered right to Buea
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
