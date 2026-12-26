import {
  Activity,
  Building2,
  ClipboardCheck,
  HeartHandshake,
} from "lucide-react";

const PILLARS = [
  {
    icon: ClipboardCheck,
    title: "Genuine Licensed Medicines",
    description:
      "Every box, syrup, and chronic refill is sourced exclusively through approved Cameroonian pharmaceutical distributors with strict expiry checks.",
  },
  {
    icon: HeartHandshake,
    title: "Attentive Pharmacist Advice",
    description:
      "Speak privately with our dispensary team for clear dosing guidance, pediatric weight checks, and safe drug-interaction reviews.",
  },
  {
    icon: Activity,
    title: "Walk-In Health Screenings",
    description:
      "Monitor your blood pressure, check blood glucose, or take a clean 15-minute malaria rapid diagnostic test right at Bai Bikom.",
  },
  {
    icon: Building2,
    title: "Clinic & NGO Supply Partner",
    description:
      "Dedicated stock verification and reliable bulk fulfillment for health centers, schools, and community NGOs across Meme Division.",
  },
];

export function TrustPillars() {
  return (
    <section className="border-b border-[#0D4F4F]/10 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#0D4F4F]/10 bg-[#F9FBF9] p-6 transition hover:border-[#0D4F4F]/25 hover:shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D4F4F]/10 text-[#0D4F4F]">
                  <Icon className="h-5 w-5 text-[#16A34A]" />
                </div>
                <h2 className="font-editorial mt-4 text-lg font-semibold text-[#0D4F4F]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#111827]/70">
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
