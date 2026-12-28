import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, DEMO_TRACKING_CODE } from "@/lib/catalog";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#0F172A]">
      {/* Background photograph with clinical navy-slate editorial scrim */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Central Pharmacy Kumba licensed community dispensing counter"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0B4F6C]/90 to-[#0F172A]/70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-950/50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-200 backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>BP 215 · Central Kumba, Meme Division</span>
            </div>

            <h1 className="font-editorial mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Trusted Community Pharmacy &amp; Fast Prescription Refills in
              Kumba.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Central Pharmacy Kumba delivers genuine, batch-verified medicines,
              in-pharmacy blood pressure &amp; hypertension monitoring, and
              priority online prescription refill pickup — staffed daily by
              qualified pharmacists at BP 215.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#refill"
                className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30 hover:bg-[#116630] transition-all"
              >
                Reserve Prescription Refill
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#tracker"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
              >
                Track Order ({DEMO_TRACKING_CODE})
              </a>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3 border-t border-white/15 pt-6 text-xs text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>100% Authentic Licensed Stock</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Daily BP &amp; Glucose Checks</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Express Counter Pickup</span>
              </div>
            </div>
          </div>

          {/* Right clinical quick-info card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/95 p-6 shadow-2xl backdrop-blur-md text-[#0F172A]">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B4F6C]">
                    Patient Care Desk
                  </p>
                  <h2 className="font-editorial mt-0.5 text-xl font-bold text-[#0F172A]">
                    Central Pharmacy Kumba
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#15803D] border border-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                  Open Today
                </span>
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#0B4F6C] shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#0F172A]">Location</dt>
                    <dd className="text-slate-600">
                      BP 215, Central Kumba, Meme Division, South West Region,
                      Cameroon
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 text-[#0B4F6C] shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#0F172A]">
                      Dispensing Hours
                    </dt>
                    <dd className="text-slate-600">
                      Mon – Sat: 07:30 – 20:30 · Sun &amp; On-Call: 09:00 – 19:00
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Activity className="mt-0.5 h-4 w-4 text-[#15803D] shrink-0" />
                  <div>
                    <dt className="font-semibold text-[#0F172A]">
                      Direct Pharmacist Line &amp; WhatsApp
                    </dt>
                    <dd className="font-semibold text-[#0B4F6C]">
                      {BUSINESS_PHONE_DISPLAY}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 rounded-xl bg-[#F8FAFC] p-3.5 border border-slate-200/80 text-xs text-slate-600 leading-relaxed">
                <strong className="text-[#0F172A]">Prescription Policy:</strong>{" "}
                Reserve refills online for fast counter pickup. Please bring
                your doctor&apos;s prescription or clinic booklet at collection
                for Rx-only medicines.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
