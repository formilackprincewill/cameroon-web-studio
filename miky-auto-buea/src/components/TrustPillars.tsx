import {
  Compass,
  FileSpreadsheet,
  Repeat2,
  Wrench,
} from "lucide-react";

const PILLARS = [
  {
    icon: Wrench,
    title: "Zero-Surprise Mechanical Audit",
    description:
      "Every unit undergoes engine compression, gearbox, suspension, AC, and OBD-II diagnostic checks before entering our Buea yard.",
    accent: "text-[#DC2626] bg-red-50",
  },
  {
    icon: FileSpreadsheet,
    title: "Transparent Customs & Title",
    description:
      "Inspect original export certificates, Douala Port customs liquidation receipts, and clean VIN history reports before paying a franc.",
    accent: "text-[#D97706] bg-amber-50",
  },
  {
    icon: Compass,
    title: "Bespoke Import Sourcing",
    description:
      "Want a specific trim or color? We source directly from US, Canadian, European, and Dubai auctions with milestone-tracked shipping.",
    accent: "text-[#0C1118] bg-slate-100",
  },
  {
    icon: Repeat2,
    title: "Trade-In & Upgrade Desk",
    description:
      "Bring your current registered vehicle in Buea for a fair same-day appraisal and apply its value directly toward a newer model.",
    accent: "text-[#DC2626] bg-red-50",
  },
];

export function TrustPillars() {
  return (
    <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${pillar.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-[#0C1118]">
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
