import React from "react";

interface PalaceCrestProps {
  size?: number;
  variant?: "dark" | "light";
}

export function PalaceCrest({
  size = 42,
  variant = "dark",
}: PalaceCrestProps) {
  const strokeColor = "#B68938";
  const bgFill = variant === "dark" ? "#1D1417" : "#F8F6F2";
  const textFill = variant === "dark" ? "#F8F6F2" : "#1D1417";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Diplomatic Shield Frame */}
      <path
        d="M32 4L56 12V31C56 45.2 45.8 55.9 32 60C18.2 55.9 8 45.2 8 31V12L32 4Z"
        fill={bgFill}
        stroke={strokeColor}
        strokeWidth="2"
      />
      <path
        d="M32 8.5L51.5 15V30.8C51.5 42.4 43.1 51.3 32 54.9C20.9 51.3 12.5 42.4 12.5 30.8V15L32 8.5Z"
        stroke={strokeColor}
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Three-point Royal Crown */}
      <path
        d="M22 23L25 16L32 20L39 16L42 23H22Z"
        fill={strokeColor}
      />
      <circle cx="25" cy="14.5" r="1.3" fill={strokeColor} />
      <circle cx="32" cy="13.5" r="1.5" fill={strokeColor} />
      <circle cx="39" cy="14.5" r="1.3" fill={strokeColor} />
      {/* EPH Monogram */}
      <text
        x="32"
        y="39.5"
        textAnchor="middle"
        fill={textFill}
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="700"
        fontSize="14.5"
        letterSpacing="1.6"
      >
        EPH
      </text>
      {/* Gold Divider */}
      <line
        x1="21"
        y1="44.5"
        x2="43"
        y2="44.5"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
    </svg>
  );
}
