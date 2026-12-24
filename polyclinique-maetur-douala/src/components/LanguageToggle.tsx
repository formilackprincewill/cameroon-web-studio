"use client";

import React from "react";
import { useLanguage } from "./LanguageContext";

interface LanguageToggleProps {
  compact?: boolean;
}

export function LanguageToggle({ compact = false }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-full border border-[#0B2545]/15 bg-[#EBF4F8] p-0.5 text-xs font-bold ${
        compact ? "text-[11px]" : ""
      }`}
    >
      <button
        type="button"
        onClick={() => setLang("fr")}
        aria-pressed={lang === "fr"}
        className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
          lang === "fr"
            ? "bg-[#0B2545] text-white shadow-xs"
            : "text-[#0B2545]/70 hover:text-[#0B2545]"
        }`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
          lang === "en"
            ? "bg-[#0B2545] text-white shadow-xs"
            : "text-[#0B2545]/70 hover:text-[#0B2545]"
        }`}
      >
        EN
      </button>
    </div>
  );
}
