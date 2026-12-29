import {
  ArrowRight,
  Clock,
  FlaskConical,
  HeartPulse,
  MapPin,
  PhoneCall,
  Search,
  Stethoscope,
} from "lucide-react";
import { CLINIC_PHONES } from "@/lib/clinic-data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#07394F] text-white">
      {/* Background Hero Image with Editorial Coastal-Teal Scrim */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Hillcrest Group Clinic modern medical facility in Limbe, Cameroon"
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07394F] via-[#0B4F6C]/92 to-[#0B4F6C]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07394F]/90 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span>PRIVATE MULTIDISCIPLINARY MEDICAL CLINIC · LIMBE</span>
            </div>

            <h1 className="font-editorial mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Authoritative Clinical Care, Built for Families &amp; Industry in Limbe.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Hillcrest Group Clinic combines 24/7 urgent medical triage, experienced
              general &amp; specialist physicians, automated laboratory diagnostics, and
              attentive maternal &amp; child health under one modern roof in Fako Division.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#book-appointment"
                className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/20 transition hover:bg-[#047857]"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#track-status"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Search className="h-4 w-4" />
                <span>Track Appointment Status</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-200/90 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#34D399]" />
                Limbe, Fako Division, South West Region
              </span>
              <a
                href={`tel:${CLINIC_PHONES[0].tel}`}
                className="inline-flex items-center gap-1.5 transition hover:text-[#6EE7B7]"
              >
                <PhoneCall className="h-4 w-4 text-[#34D399]" />
                {CLINIC_PHONES[0].display}
              </a>
            </div>
          </div>

          {/* Right Clinical Quick-Facts Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
                Clinical Readiness · Today
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-medium text-white">
                Direct Access Without Hospital Delays
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                <div className="rounded-xl bg-white/10 p-3.5">
                  <Clock className="h-5 w-5 text-[#34D399]" />
                  <p className="mt-2 text-sm font-semibold text-white">24/7 Urgent Care</p>
                  <p className="mt-0.5 text-xs text-slate-200/85">
                    On-call physicians &amp; acute stabilization
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 p-3.5">
                  <FlaskConical className="h-5 w-5 text-[#34D399]" />
                  <p className="mt-2 text-sm font-semibold text-white">Same-Day Lab</p>
                  <p className="mt-0.5 text-xs text-slate-200/85">
                    Malaria, CBC, chemistry &amp; ultrasound
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 p-3.5">
                  <HeartPulse className="h-5 w-5 text-[#34D399]" />
                  <p className="mt-2 text-sm font-semibold text-white">Maternal &amp; Child</p>
                  <p className="mt-0.5 text-xs text-slate-200/85">
                    Antenatal scans, pediatrics &amp; vaccines
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 p-3.5">
                  <Stethoscope className="h-5 w-5 text-[#34D399]" />
                  <p className="mt-2 text-sm font-semibold text-white">Specialist Care</p>
                  <p className="mt-0.5 text-xs text-slate-200/85">
                    Internal medicine, cardio &amp; corporate
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-slate-200">
                <span>Emergency / Triage Desk</span>
                <a
                  href={`tel:${CLINIC_PHONES[1].tel}`}
                  className="font-bold text-[#6EE7B7] hover:underline"
                >
                  {CLINIC_PHONES[1].display}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
