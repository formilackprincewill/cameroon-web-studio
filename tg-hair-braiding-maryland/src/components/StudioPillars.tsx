import { Clock, Feather, MapPin, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Feather,
    title: "Zero-Tension Knotless Method",
    description:
      "We protect your edges and hairline using gentle, gradual feed-in tension so you can style your braids in a high bun on day one.",
  },
  {
    icon: Sparkles,
    title: "Braiding Hair Included",
    description:
      "Premium pre-stretched Kanekalon hair in natural shades (1, 1B, 2, 4) is included on all full braid & twist packages—no extra supply runs.",
  },
  {
    icon: Clock,
    title: "Respect for Your Schedule",
    description:
      "Clean, organized Suite #4 appointments with transparent USD pricing, realistic session times, and live confirmation tracking.",
  },
  {
    icon: MapPin,
    title: "Heart of Downtown Silver Spring",
    description:
      "Steps from Fenton Street garages and a short walk from Silver Spring Metro (Red Line), serving Montgomery County & DC.",
  },
];

export function StudioPillars() {
  return (
    <section className="border-b border-[#1F1523]/10 bg-[#F3EFE9]/70 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#1F1523]/8 bg-[#FAF9F7] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C89B4F]/50 hover:shadow-md"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1F1523] text-[#C89B4F]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-editorial mt-4 text-lg font-semibold text-[#1F1523]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4E63]">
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
