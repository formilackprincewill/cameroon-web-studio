"use client";

import React from "react";
import { useLanguage } from "./LanguageProvider";

interface LanguageToggleProps {
  dark?: boolean;
}

export function LanguageToggle({ dark = false }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-full p-0.5 text-xs font-semibold tracking-wide border ${
        dark
          ? "border-white/15 bg-white/10"
          : "border-[#13222E]/10 bg-[#ECF5F3]/80"
      }`}
    >
      <button
        type="button"
        onClick={() => setLang("fr")}
        aria-pressed={lang === "fr"}
        className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
          lang === "fr"
            ? "bg-[#0E6B6B] text-white shadow-xs"
            : dark
              ? "text-white/75 hover:text-white"
              : "text-[#4E606E] hover:text-[#13222E]"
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
            ? "bg-[#0E6B6B] text-white shadow-xs"
            : dark
              ? "text-white/75 hover:text-white"
              : "text-[#4E606E] hover:text-[#13222E]"
        }`}
      >
        EN
      </button>
    </div>
  );
}
