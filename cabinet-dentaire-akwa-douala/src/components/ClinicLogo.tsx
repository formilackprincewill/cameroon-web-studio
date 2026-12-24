"use client";

import React from "react";
import { CLINIC_INFO } from "@/lib/clinic-data";

interface ClinicLogoProps {
  dark?: boolean;
  compact?: boolean;
}

export function ClinicLogo({ dark = false, compact = false }: ClinicLogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
          dark
            ? "border-white/15 bg-white/10 text-[#ECF5F3]"
            : "border-[#0E6B6B]/20 bg-[#ECF5F3] text-[#0E6B6B]"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Minimalist Swiss clinical tooth & gentle cross motif */}
          <path
            d="M11.2 6.5C8.1 6.5 6 9.1 6 12.6C6 16.4 7.7 19.8 8.7 23.6C9.2 25.5 10.6 26.2 11.8 25.6C12.9 25 13.7 21.8 16 21.8C18.3 21.8 19.1 25 20.2 25.6C21.4 26.2 22.8 25.5 23.3 23.6C24.3 19.8 26 16.4 26 12.6C26 9.1 23.9 6.5 20.8 6.5C18.8 6.5 17.3 7.6 16 7.6C14.7 7.6 13.2 6.5 11.2 6.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 11.2V16.2M13.5 13.7H18.5"
            stroke="#B79056"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="min-w-0 leading-tight">
        <span
          className={`font-editorial block truncate text-lg font-semibold tracking-tight sm:text-xl ${
            dark ? "text-white" : "text-[#13222E]"
          }`}
        >
          {CLINIC_INFO.name}
        </span>
        {!compact && (
          <span
            className={`block truncate text-[11px] font-medium tracking-[0.14em] uppercase ${
              dark ? "text-[#B79056]" : "text-[#0E6B6B]"
            }`}
          >
            {CLINIC_INFO.doctor}
          </span>
        )}
      </div>
    </div>
  );
}
