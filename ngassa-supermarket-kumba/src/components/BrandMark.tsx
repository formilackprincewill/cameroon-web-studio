import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-9 w-9' }: BrandMarkProps) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl bg-[#1B4332] text-[#FAF8F4] shadow-sm ring-1 ring-[#1B4332]/15 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="h-5 w-5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9 27V10.5L22.5 24V9"
          stroke="#FAF8F4"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 9C27.5 11.5 28 15 26 18.5C24.5 16.5 24 13.2 25.5 9Z"
          fill="#E9A95C"
          stroke="#E9A95C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="11.5" cy="26.5" r="1.5" fill="#E9A95C" />
      </svg>
    </div>
  );
}
