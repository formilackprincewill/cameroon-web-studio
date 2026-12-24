interface BrandMarkProps {
  tone?: "light" | "dark";
  compact?: boolean;
}

export function BrandMark({ tone = "light", compact = false }: BrandMarkProps) {
  const isDark = tone === "dark";

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-sm ${
          isDark
            ? "border-[#C99038]/50 bg-[#0E6245] text-white"
            : "border-[#0E6245]/20 bg-[#0F241D] text-white"
        }`}
        aria-hidden="true"
      >
        <span className="font-editorial text-base font-bold tracking-tight text-white">
          GL
        </span>
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#F7F9F8] bg-[#C99038]" />
      </div>
      <div className="leading-tight">
        <div
          className={`font-editorial text-lg font-semibold tracking-tight ${
            isDark ? "text-white" : "text-[#0F241D]"
          }`}
        >
          Green Light Enterprise
        </div>
        {!compact && (
          <div
            className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
              isDark ? "text-[#C99038]" : "text-[#0E6245]"
            }`}
          >
            Kumba · South West Cameroon
          </div>
        )}
      </div>
    </div>
  );
}
