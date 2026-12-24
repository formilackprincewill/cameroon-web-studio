"use client";

import React, { useMemo, useState } from "react";
import { Calendar, Clock, MapPin, User, Flame, ArrowUpRight } from "lucide-react";
import {
  WEEKLY_SCHEDULE,
  type DayKey,
  type ScheduleCategory,
} from "@/lib/catalog";
import { DAY_LABELS, SCHEDULE_CATEGORY_LABELS } from "@/lib/i18n";
import { useLanguage } from "./LanguageContext";

interface ScheduleSectionProps {
  onSelectGoal: (fitnessGoal: string) => void;
}

const DAYS: DayKey[] = ["all", "lun", "mar", "mer", "jeu", "ven", "sam", "dim"];
const CATEGORIES: ScheduleCategory[] = [
  "all",
  "boxe",
  "hiit",
  "cardio",
  "musculation",
  "hammam",
];

const CATEGORY_BADGE_STYLES: Record<Exclude<ScheduleCategory, "all">, string> = {
  boxe: "border-rose-500/40 bg-rose-500/12 text-rose-300",
  hiit: "border-amber-500/40 bg-amber-500/12 text-amber-300",
  cardio: "border-sky-500/40 bg-sky-500/12 text-sky-300",
  musculation: "border-[#D4A44A]/45 bg-[#D4A44A]/12 text-[#E8C57B]",
  hammam: "border-emerald-500/40 bg-emerald-500/12 text-emerald-300",
};

function mapCategoryToGoal(cat: Exclude<ScheduleCategory, "all">): string {
  switch (cat) {
    case "boxe":
    case "cardio":
    case "hiit":
      return "Boxe & Cardio";
    case "musculation":
      return "Prise de masse";
    case "hammam":
      return "Remise en forme & Hammam";
  }
}

export function ScheduleSection({ onSelectGoal }: ScheduleSectionProps) {
  const { lang, t } = useLanguage();
  const [selectedDay, setSelectedDay] = useState<DayKey>("all");
  const [selectedCat, setSelectedCat] = useState<ScheduleCategory>("all");

  const filteredSessions = useMemo(() => {
    return WEEKLY_SCHEDULE.filter((s) => {
      const matchDay = selectedDay === "all" || s.day === selectedDay;
      const matchCat = selectedCat === "all" || s.category === selectedCat;
      return matchDay && matchCat;
    });
  }, [selectedDay, selectedCat]);

  return (
    <section
      id="planning"
      className="scroll-mt-20 border-t border-[#262A32] bg-[#0F1115] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A44A]">
              <Calendar className="h-4 w-4" />
              <span>{t.schedule.eyebrow}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide text-[#F6F7F9] sm:text-5xl">
              {t.schedule.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A5ACB8] sm:text-base">
              {t.schedule.subtitle}
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-10 space-y-4">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                    active
                      ? "bg-[#D4A44A] text-[#0B0C0E]"
                      : "border border-[#262A32] bg-[#14161A] text-[#C8CDD6] hover:border-[#D4A44A]/50 hover:text-[#F6F7F9]"
                  }`}
                >
                  {SCHEDULE_CATEGORY_LABELS[cat][lang]}
                </button>
              );
            })}
          </div>

          {/* Day Filters */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#262A32] bg-[#14161A] p-1.5">
            {DAYS.map((day) => {
              const active = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    active
                      ? "bg-[#262A32] text-[#D4A44A] ring-1 ring-[#D4A44A]/50"
                      : "text-[#A5ACB8] hover:text-[#F6F7F9]"
                  }`}
                >
                  {DAY_LABELS[day][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sessions Grid */}
        {filteredSessions.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#262A32] bg-[#14161A] p-10 text-center text-sm text-[#A5ACB8]">
            {t.schedule.emptyState}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSessions.map((session) => (
              <div
                key={session.id}
                className="club-card group flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#262A32] px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#F6F7F9]">
                        {DAY_LABELS[session.day][lang]}
                      </span>
                      <span className="inline-flex items-center gap-1 font-display text-sm font-bold text-[#D4A44A] tabular-nums">
                        <Clock className="h-3.5 w-3.5" />
                        {session.time}
                      </span>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        CATEGORY_BADGE_STYLES[session.category]
                      }`}
                    >
                      {SCHEDULE_CATEGORY_LABELS[session.category][lang]}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-[#F6F7F9] transition group-hover:text-[#D4A44A]">
                    {lang === "fr" ? session.titleFr : session.titleEn}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-xs text-[#A5ACB8]">
                    <div className="flex items-center gap-2">
                      <User className="h-3.5 w-3.5 text-[#D4A44A]" />
                      <span>{session.coach}</span>
                      <span className="text-[#262A32]">•</span>
                      <span>
                        {session.durationMin} {t.schedule.durationSuffix}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#D4A44A]" />
                      <span>
                        {lang === "fr" ? session.zoneFr : session.zoneEn}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Flame className="h-3.5 w-3.5 text-[#D4A44A]" />
                      <span>
                        {t.schedule.intensityLabel} :{" "}
                        <strong className="text-[#E2E6ED]">
                          {lang === "fr"
                            ? session.intensityFr
                            : session.intensityEn}
                        </strong>
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSelectGoal(mapCategoryToGoal(session.category))
                  }
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D4A44A] transition hover:text-[#E8C57B]"
                >
                  <span>{t.schedule.reserveSpot}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
