import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_PHONE_DISPLAY,
  SAMPLE_REFERENCE_CODE,
} from "@/lib/catalog";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#0D4F4F]/10 bg-[#F9FBF9]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#16A34A]/25 bg-[#16A34A]/10 px-3.5 py-1.5 text-xs font-semibold text-[#0D4F4F]">
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            Licensed Community Pharmacy · Bai Bikom, Fiango
          </div>

          <h1 className="font-editorial mt-5 text-4xl font-semibold leading-[1.14] tracking-tight text-[#0D4F4F] sm:text-5xl lg:text-[3.35rem]">
            Genuine Medicines &amp;{" "}
            <span className="italic text-[#16A34A]">Trusted Care</span> Right in
            Fiango.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#111827]/75 sm:text-lg">
            Serving families, patients, and clinics across Bai Bikom, Fiango,
            and Kumba with verified licensed medicines, attentive pharmacist
            counseling, and fast counter pickup without long queues.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#reserve"
              className="inline-flex items-center gap-2 rounded-full bg-[#0D4F4F] px-6 py-3.5 text-sm font-semibold text-[#F9FBF9] shadow-sm transition hover:bg-[#083737]"
            >
              Reserve Prescription / Pickup
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#tracker"
              className="inline-flex items-center gap-2 rounded-full border border-[#0D4F4F]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#0D4F4F] transition hover:border-[#0D4F4F] hover:bg-[#0D4F4F]/5"
            >
              Track Refill ({SAMPLE_REFERENCE_CODE})
            </a>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-3.5 border-t border-[#0D4F4F]/10 pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
              <div>
                <p className="text-xs font-semibold text-[#111827]">
                  100% Licensed Stock
                </p>
                <p className="text-xs text-[#111827]/60">
                  Verified batch &amp; cold-chain care
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
              <div>
                <p className="text-xs font-semibold text-[#111827]">
                  Fast Counter Pickup
                </p>
                <p className="text-xs text-[#111827]/60">
                  Reserve ahead, skip the wait
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
              <div>
                <p className="text-xs font-semibold text-[#111827]">
                  Direct Pharmacist Desk
                </p>
                <p className="text-xs text-[#111827]/60">
                  {BUSINESS_PHONE_DISPLAY}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Photography Column */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#0D4F4F]/15 bg-[#0D4F4F] shadow-xl">
            <img
              src="/images/hero.jpg"
              alt="Pharmacie Fiango welcoming dispensary counter in Bai Bikom, Fiango, Kumba"
              className="h-[380px] w-full object-cover sm:h-[460px] lg:h-[520px]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D4F4F]/85 via-[#0D4F4F]/20 to-transparent" />

            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-[#0D4F4F]/90 p-4 text-[#F9FBF9] backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#86EFAC]">
                    <MapPin className="h-3.5 w-3.5" />
                    Bai Bikom · Fiango · Kumba
                  </p>
                  <p className="font-editorial mt-1 text-lg font-semibold">
                    Open Daily for Prescriptions &amp; Walk-In Checks
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-3 py-1 text-xs font-semibold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Mon–Sat · 7:30 AM – 8:30 PM
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
