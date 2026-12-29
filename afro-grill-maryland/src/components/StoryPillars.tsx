import { ChefHat, Flame, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Flame,
    eyebrow: "01 · Hardwood Charcoal",
    title: "Braised Over Open Embers",
    description:
      "Every whole tilapia, mackerel, and suya skewer is basted in aromatic herb-ginger oil and finished over real hardwood charcoal for that unmistakable Douala & Yaoundé grill aroma.",
  },
  {
    icon: ChefHat,
    eyebrow: "02 · Heritage Ingredients",
    title: "Uncompromising Cameroonian Craft",
    description:
      "We source authentic njangsa, rondelle, mbongo, bitterleaf, and wild eru — simmering our classics slowly from scratch without shortcuts.",
  },
  {
    icon: Sparkles,
    eyebrow: "03 · White-Glove DMV Catering",
    title: "Weddings, Galas & Graduations",
    description:
      "From banquet trays for family gatherings in Laurel & Bowie to full-service chafing setups for 300-guest weddings across Maryland, D.C., and Northern Virginia.",
  },
];

export default function StoryPillars() {
  return (
    <section className="border-b border-[#1F1814]/8 bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-2xl border border-[#1F1814]/10 bg-white/75 p-7 shadow-sm transition-all hover:border-[#C85A28]/35 hover:shadow-md"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C85A28]">
                    {pillar.eyebrow}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF7F2] text-[#C85A28] ring-1 ring-[#C85A28]/20 transition-colors group-hover:bg-[#C85A28] group-hover:text-[#FAF7F2]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h2 className="font-editorial text-xl font-semibold text-[#120E0C]">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#6E6259]">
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
