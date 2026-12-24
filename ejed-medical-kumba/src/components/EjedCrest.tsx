import React from "react";

interface EjedCrestProps {
  className?: string;
  compact?: boolean;
}

export function EjedCrest({ className = "h-11 w-11", compact = false }: EjedCrestProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Institutional Shield */}
      <path
        d="M32 4L54 12.5V30.5C54 44.8 44.6 54.9 32 60C19.4 54.9 10 44.8 10 30.5V12.5L32 4Z"
        fill="#0D2440"
        stroke="#B98B3E"
        strokeWidth="2.4"
      />
      {/* Inner Gold Trim */}
      <path
        d="M32 8.5L49.5 15.3V30.2C49.5 41.9 42 50.4 32 54.8C22 50.4 14.5 41.9 14.5 30.2V15.3L32 8.5Z"
        fill="#112E52"
        stroke="#B98B3E"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Clinical Cross */}
      <rect x="28.2" y="16.5" width="7.6" height="22" rx="1.6" fill="#0E7C7B" />
      <rect x="21" y="23.7" width="22" height="7.6" rx="1.6" fill="#0E7C7B" />
      <rect x="29.8" y="18.2" width="4.4" height="18.6" rx="0.9" fill="#F8FAFC" />
      <rect x="22.7" y="25.3" width="18.6" height="4.4" rx="0.9" fill="#F8FAFC" />
      {/* Academic Open Book / Horizon Accent */}
      {!compact && (
        <>
          <path
            d="M20.5 43.2C24.2 41.3 28.4 41.5 32 43.7C35.6 41.5 39.8 41.3 43.5 43.2"
            stroke="#B98B3E"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M23.5 47.4C26.4 46.2 29.3 46.4 32 47.9C34.7 46.4 37.6 46.2 40.5 47.4"
            stroke="#B98B3E"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}
