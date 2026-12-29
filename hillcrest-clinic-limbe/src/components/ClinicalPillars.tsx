import {
  Baby,
  BriefcaseMedical,
  Microscope,
  ShieldPlus,
} from "lucide-react";

const PILLARS = [
  {
    icon: ShieldPlus,
    title: "24/7 Urgent & Acute Care",
    description:
      "Immediate nurse triage, physician stabilization, IV therapy, and observation bays available day and night in Limbe.",
    metric: "Open 24 Hours",
  },
  {
    icon: Microscope,
    title: "Quality-Controlled Diagnostics",
    description:
      "Automated hematology, clinical chemistry, malaria microscopy, resting 12-lead ECG, and diagnostic ultrasound.",
    metric: "90-Min Rapid Panels",
  },
  {
    icon: Baby,
    title: "Maternity & Pediatric Wellness",
    description:
      "Dedicated antenatal care with obstetric scans, newborn follow-up, child consultations, and cold-chain immunizations.",
    metric: "Family-Centered",
  },
  {
    icon: BriefcaseMedical,
    title: "Corporate & Maritime Health",
    description:
      "Pre-employment clearances, executive checkups, and HMO/corporate billing for Limbe port, energy, and business teams.",
    metric: "Same-Day Certificates",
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
                className="group rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 transition hover:border-[#0B4F6C]/35 hover:bg-white hover:shadow-md hover:shadow-slate-200/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B4F6C]/10 text-[#0B4F6C] transition group-hover:bg-[#0B4F6C] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-semibold text-[#059669]">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="font-editorial mt-5 text-xl font-semibold text-[#0F172A]">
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
