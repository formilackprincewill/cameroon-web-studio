import { Clock, Disc3, Flame, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Flame,
    title: "Charcoal Grill & Midnight Kitchen",
    description:
      "Our outdoor charcoal pit stays glowing past 2:00 AM — serving njangsa-marinated braised fish, smoky beef suya, roasted pork, and steaming goat pepper soup.",
  },
  {
    icon: Sparkles,
    title: "Plush Velvet VIP Booths",
    description:
      "Elevated obsidian-leather booths with private bottle chillers, sparkler table parades, and dedicated hosts for birthdays, reunions, and executive evenings.",
  },
  {
    icon: Disc3,
    title: "Resident DJs & Live Energy",
    description:
      "High-definition sound engineering, warm amber architectural lighting, and Kumba's finest selectors blending Afrobeats, Amapiano, Bikutsi & Hip-Hop.",
  },
  {
    icon: Clock,
    title: "Seamless Pre-Order & Table Ready",
    description:
      "Reserve your booth or pre-order charcoal platters online so your bottles are chilled and your grill hits the table the moment your crew arrives.",
  },
];

export default function ExperienceShowcase() {
  return (
    <section
      id="experience"
      className="relative border-b border-white/10 bg-[#0C0F17] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#EAB308]">
              The Platinum Standard
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Crafted for Smoke, Spirits &amp; Unforgettable Nights.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Whether you are stopping by Tavern Street for flame-grilled bar and a
              cold drink after work or hosting a 15-guest birthday takeover with
              Hennessy and sparklers, Platinum delivers effortless luxury every night
              of the week.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/10 bg-[#131722] p-5 transition hover:border-[#EAB308]/40"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAB308]/15 text-[#EAB308]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-4 text-base font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#131722] shadow-2xl">
              <img
                src="/images/grill.jpg"
                alt="Live-fire charcoal grill platters and braised fish at Platinum Snack Bar Kumba"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full bg-[#EAB308] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#090B10]">
                      Fresh Off The Coals
                    </span>
                    <h3 className="font-display mt-2 text-2xl font-extrabold text-white">
                      Signature Kumba Charcoal Grill
                    </h3>
                    <p className="mt-1 text-xs text-[#CBD5E1]">
                      Whole braised bar, mixed suya platters &amp; peppered pork paired
                      with ice-cold cocktails.
                    </p>
                  </div>
                  <a
                    href="#menu"
                    className="rounded-full border border-[#EAB308]/50 bg-[#090B10]/85 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#EAB308] transition hover:bg-[#EAB308] hover:text-[#090B10]"
                  >
                    Explore Menu
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
