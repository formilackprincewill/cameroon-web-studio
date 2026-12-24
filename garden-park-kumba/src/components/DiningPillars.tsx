import { Flame, Sparkles, Sun } from "lucide-react";

const PILLARS = [
  {
    icon: Sun,
    eyebrow: "01 · All-Day Garden Sanctuary",
    title: "Sunrise Breakfast to 11 PM Al Fresco",
    description:
      "Begin at 6:00 AM with warm Cameroonian coffee and local breakfast platters, unwind over shaded midday lunches, or gather under warm courtyard lights well into the evening.",
  },
  {
    icon: Flame,
    eyebrow: "02 · Open-Flame Kitchen",
    title: "Authentic Kumba Spice & Charcoal Grill",
    description:
      "Every plate is prepared to order using fresh South West market produce — smoky Jollof rice, suya-rubbed grilled beef and pork, and whole charcoal-roasted fish with herb potatoes.",
  },
  {
    icon: Sparkles,
    eyebrow: "03 · Private Garden Hosting",
    title: "Celebrations & Catering for 40+ Guests",
    description:
      "Host birthdays, receptions, family reunions, and corporate luncheons on our lush courtyard lawn with dedicated buffet catering, live grill service, and attentive waitstaff.",
  },
];

export function DiningPillars() {
  return (
    <section id="pillars" className="border-b border-[#1A3B2B]/10 bg-[#FAF8F3] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C67A2E]">
              The Garden Park Way
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#1A3B2B] sm:text-4xl">
              Crafted for Kumba&apos;s Everyday Tables &amp; Milestone Gatherings
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C5851]">
            Whether you are picking up a hot takeaway plate beside the Post
            Office or reserving the entire garden courtyard, our kitchen delivers
            consistent warmth and flavor.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-3xl border border-[#1A3B2B]/10 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#C67A2E]/40 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1A3B2B] text-[#F7E8D4] transition-colors group-hover:bg-[#C67A2E]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C67A2E]">
                  {pillar.eyebrow}
                </p>
                <h3 className="font-display mt-2 text-xl font-semibold text-[#1A3B2B]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5851]">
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
