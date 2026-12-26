import { HeartPulse, ShieldCheck, Timer } from "lucide-react";
import { LEAD_PHARMACIST } from "@/lib/catalog";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "100% Certified Supply Chain",
    description:
      "Every prescription medicine, pediatric suspension, and cold-chain product is sourced strictly from authorized Cameroonian and European distributors.",
  },
  {
    icon: HeartPulse,
    title: `Clinical Oversight by ${LEAD_PHARMACIST}`,
    description:
      "Receive confidential dosage counseling, drug-interaction checks, and calibrated blood pressure & glucose screenings before you leave the counter.",
  },
  {
    icon: Timer,
    title: "Express Molyko Counter Pickup",
    description:
      "Submit your refill or wellness order online, track preparation live with your PMZ code, and skip the queue opposite Eta Palace Hotel.",
  },
];

export function ClinicalPillars() {
  return (
    <section className="border-b border-slate-200/80 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-[#F8FAFC] p-6 transition hover:border-[#065F46]/30 hover:bg-white hover:shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#065F46]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-editorial text-lg font-semibold text-[#0F172A]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
