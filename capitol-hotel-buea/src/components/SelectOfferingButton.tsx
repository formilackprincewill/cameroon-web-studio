"use client";

import { ArrowRight } from "lucide-react";

interface SelectOfferingButtonProps {
  recordKind: "room" | "banquet";
  offeringId: string;
  label: string;
  variant?: "dark" | "gold" | "outline";
}

export function SelectOfferingButton({
  recordKind,
  offeringId,
  label,
  variant = "dark",
}: SelectOfferingButtonProps) {
  function handleClick() {
    window.dispatchEvent(
      new CustomEvent("capitol:select-offering", {
        detail: { recordKind, offeringId },
      })
    );
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const styles =
    variant === "gold"
      ? "bg-gold text-mahogany hover:bg-gold-light"
      : variant === "outline"
      ? "border border-mahogany/25 bg-transparent text-mahogany hover:border-mahogany hover:bg-mahogany hover:text-ivory"
      : "bg-mahogany text-ivory hover:bg-forest";

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group inline-flex w-full items-center justify-center gap-2 rounded-sm px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition ${styles}`}
    >
      <span>{label}</span>
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}
