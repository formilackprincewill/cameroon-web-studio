import { Flame, GlassWater, Crown, CalendarClock } from "lucide-react";
import { WEEKLY_NIGHTS } from "@/lib/catalog";

const PILLARS = [
  {
    icon: GlassWater,
    eyebrow: "Bar & Mixologie",
    title: "Cocktails Signatures & Spiritueux Rares",
    description:
      "Des grands classiques fumés au bois précieux jusqu'aux créations infusées au foléré, gingembre et poivre de Penja, servis sur glace cristalline.",
  },
  {
    icon: Flame,
    eyebrow: "Cuisine au Charbon",
    title: "Grillades Fines & Plateaux Partage",
    description:
      "Gambas géantes de Kribi, brochettes suya de filet de bœuf, ailes glacées au miel et alloco dorés préparés minute pour accompagner vos verres.",
  },
  {
    icon: Crown,
    eyebrow: "Art de Recevoir",
    title: "Carrés VIP Velours & Service Bouteilles",
    description:
      "Hôtesses dédiées, seaux lumineux, champagne prestige et acoustique calibrée pour vos afterworks, anniversaires et soirées entre initiés.",
  },
];

export function ExperienceHighlights() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/10 bg-[#09090D] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#EAB308]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#EAB308]">
            L&apos;Atmosphère Opiom
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF9F6] sm:text-5xl">
            Une signature nocturne pensée pour les connaisseurs.
          </h2>
        </div>

        {/* 3 Editorial Pillars */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#12121A] p-7 transition-all hover:border-[#EAB308]/40"
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#9F1239]/20 blur-3xl transition-opacity group-hover:opacity-100 opacity-60" />
              <div className="relative">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#EAB308]/30 bg-[#EAB308]/10 text-[#EAB308]">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EAB308]">
                  {pillar.eyebrow}
                </p>
                <h3 className="font-display mt-2 text-xl font-bold text-[#FAF9F6]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF9F6]/70">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Weekly DJ & Afterwork Program */}
        <div className="mt-16 rounded-3xl border border-white/10 bg-gradient-to-br from-[#161620] via-[#12121A] to-[#1C0B13] p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EAB308]">
                <CalendarClock className="h-4 w-4" />
                <span>Programmation de la Semaine</span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-bold text-[#FAF9F6] sm:text-3xl">
                Du Jeudi Afterwork au Dimanche Chill &amp; Grill
              </h3>
            </div>
            <a
              href="#reserver"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB308] hover:underline"
            >
              Bloquer votre table →
            </a>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WEEKLY_NIGHTS.map((night) => (
              <div
                key={night.day}
                className="rounded-2xl border border-white/10 bg-[#09090D]/70 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#EAB308]">
                    {night.day}
                  </span>
                  <span className="rounded-full bg-[#9F1239]/30 px-2.5 py-0.5 text-[11px] font-medium text-[#FAF9F6]/90">
                    {night.hours}
                  </span>
                </div>
                <h4 className="mt-3 text-base font-bold text-[#FAF9F6]">
                  {night.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#FAF9F6]/65">
                  {night.vibe}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
