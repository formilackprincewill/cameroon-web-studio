"use client";

import React from "react";

interface ClinicLogoProps {
  subtitle?: string;
  inverted?: boolean;
}

export function ClinicLogo({ subtitle, inverted = false }: ClinicLogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border shadow-xs ${
          inverted
            ? "border-white/20 bg-white/10 text-white"
            : "border-[#0E7C7B]/20 bg-[#0B2545] text-white"
        }`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-6 w-6"
        >
          <path
            d="M12 2L4 5.2V11.4C4 16.4 7.4 20.9 12 22C16.6 20.9 20 16.4 20 11.4V5.2L12 2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            className={inverted ? "text-teal-300" : "text-[#5EEAD4]"}
          />
          <path
            d="M12 7.5V16.5M7.5 12H16.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="text-white"
          />
        </svg>
        <span
          className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#C83E3B]"
          aria-hidden="true"
        />
      </div>
      <div className="min-w-0">
        <p
          className={`font-serif-display truncate text-sm font-bold leading-tight tracking-tight sm:text-base ${
            inverted ? "text-white" : "text-[#0B2545]"
          }`}
        >
          Polyclinique du Rond-Point Maetur
        </p>
        {subtitle && (
          <p
            className={`truncate text-[11px] font-semibold uppercase tracking-[0.12em] ${
              inverted ? "text-sky-200/80" : "text-[#0E7C7B]"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
