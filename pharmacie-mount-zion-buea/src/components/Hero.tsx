import {
  ArrowRight,
  Clock,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  LEAD_PHARMACIST,
} from "@/lib/catalog";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] text-white">
      {/* Full-bleed local pharmacy image with clinical gradient scrim */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt={`${BUSINESS_NAME} clinical pharmacy counter in Molyko, Buea`}
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/88 to-[#065F46]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-[#0F172A]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3.5 py-1.5 text-xs font-semibold text-emerald-200 backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 text-[#10B981]" />
              <span>
                Licensed Community Pharmacy · Led by {LEAD_PHARMACIST}
              </span>
            </div>

            <h1 className="font-editorial text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Trusted clinical care and verified medicines in the heart of{" "}
              <span className="italic text-emerald-300">Molyko, Buea.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Conveniently situated{" "}
              <strong className="font-semibold text-white">
                opposite Eta Palace Hotel
              </strong>
              , {BUSINESS_NAME} combines certified ethical dispensing, rapid
              prescription refills, and private one-on-one pharmacist
              consultations for families, students, and clinics across Buea.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#order-desk"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-bold text-[#0F172A] shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400"
              >
                Request Prescription Refill
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#order-desk"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Stethoscope className="h-4 w-4 text-emerald-300" />
                Book Pharmacist Consultation
              </a>
            </div>
          </div>

          {/* Clinical Status Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/15 bg-[#0F172A]/80 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                    Molyko Clinical Desk
                  </p>
                  <p className="font-editorial mt-1 text-xl font-medium text-white">
                    {LEAD_PHARMACIST}
                  </p>
                  <p className="text-xs text-slate-300">
                    Lead Pharmacist & Clinical Director
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  Open Today
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>
                    Opposite Eta Palace Hotel, Molyko Main Road, Buea, South
                    West Region
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>
                    Mon – Sat: 07:30 – 21:00 · Sunday: 09:00 – 19:00 (On-call
                    guard rotation observed)
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-xs">
                <span className="text-slate-300">Direct Pharmacist Line</span>
                <a
                  href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
                  className="font-bold text-emerald-300 hover:text-emerald-200"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
