import {
  HeartPulse,
  ShieldCheck,
  Snowflake,
  Timer,
} from "lucide-react";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Verified Authentic Medicines",
    description:
      "Every batch is sourced exclusively from approved national pharmaceutical wholesalers with full expiry and seal verification.",
  },
  {
    icon: HeartPulse,
    title: "Hypertension & BP Monitoring",
    description:
      "Walk in for calibrated blood pressure checks, blood sugar screening, and ongoing chronic-care refill support.",
  },
  {
    icon: Snowflake,
    title: "Strict Cold-Chain Integrity",
    description:
      "Continuous temperature monitoring for insulin, pediatric suspensions, and sensitive clinical formulations.",
  },
  {
    icon: Timer,
    title: "Express Online Refill Pickup",
    description:
      "Submit your refill or wellness pack online, receive your CPK reference code, and skip the queue at BP 215.",
  },
];

export function ClinicalPillars() {
  return (
    <section className="border-b border-slate-200/80 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 transition-all hover:border-[#0B4F6C]/35 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B4F6C]/10 text-[#0B4F6C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-editorial mt-4 text-base font-bold text-[#0F172A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
