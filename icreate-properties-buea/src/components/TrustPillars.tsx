import {
  Building2,
  CarFront,
  FileCheck2,
  Globe2,
} from "lucide-react";

const PILLARS = [
  {
    icon: FileCheck2,
    title: "Surveyor & Landlord Verification",
    description:
      "Every apartment, office, and titled plot is physically inspected by our Molyko–Buea Town team before listing — protecting residents and diaspora buyers.",
    accent: "text-[#047857] bg-[#047857]/10",
  },
  {
    icon: Building2,
    title: "Full Buea Corridor Coverage",
    description:
      "Deep local inventory across Molyko, GRA, Bonduma, Clerks Quarters, Sandpit, Bolifamba, Bokwango, and Mile 17 Bypass.",
    accent: "text-[#0F172A] bg-[#0F172A]/10",
  },
  {
    icon: CarFront,
    title: "Serviced, Road-Ready Fleet",
    description:
      "Air-conditioned 4x4s, sedans, and vans inspected before every handover — built for Mount Cameroon slopes and Douala airport runs.",
    accent: "text-[#D97706] bg-[#D97706]/12",
  },
  {
    icon: Globe2,
    title: "Diaspora & NGO Concierge",
    description:
      "Live WhatsApp video walkthroughs, notarized land documentation support, and combined housing + vehicle packages for incoming teams.",
    accent: "text-[#047857] bg-[#047857]/10",
  },
];

export function TrustPillars() {
  return (
    <section className="border-b border-[#0F172A]/10 bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#047857] uppercase">
            Why Clients Choose iCreate
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            Accountability you can visit in person on Molyko–Buea Town Road.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#0F172A]/10 bg-[#F8F7F4] p-6 transition hover:border-[#D97706]/50 hover:shadow-md"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${pillar.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#0F172A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/70">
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
