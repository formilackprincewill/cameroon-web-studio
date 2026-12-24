"use client";

import { useState, useEffect, useCallback } from "react";
import {
  CheckCircle2,
  Clock,
  Flame,
  Loader2,
  MessageCircle,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl, formatXAF } from "@/lib/catalog";

interface LiveTrackerSectionProps {
  externalCode: string | null;
}

interface LookupRecord {
  booking_code?: string;
  record_kind?: string;
  customer_name?: string;
  selection_title?: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  quantity_or_guests?: number | null;
  total_xaf?: number | null;
  status?: string;
  notes?: string | null;
  created_at?: string | null;
}

const STATUS_META: Record<
  string,
  { label: string; step: number; badgeClass: string; description: string }
> = {
  pending: {
    label: "Pending Confirmation",
    step: 1,
    badgeClass: "bg-[#D68838]/20 text-[#E7A55B] border-[#D68838]/40",
    description:
      "Received by our Chief Street host desk. Confirmation is underway.",
  },
  confirmed: {
    label: "Confirmed",
    step: 2,
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
    description:
      "Locked in! Your grill order is scheduled or your VIP AC table is reserved.",
  },
  in_progress: {
    label: "On The Charcoal Grill / Preparing",
    step: 3,
    badgeClass: "bg-amber-500/20 text-amber-200 border-amber-400/50",
    description:
      "Our pitmasters and mixologists are actively preparing your order or table setup.",
  },
  completed: {
    label: "Completed",
    step: 4,
    badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/50",
    description:
      "Service completed. Thank you for dining with Network Restaurant & Lounge!",
  },
  delivered: {
    label: "Delivered",
    step: 4,
    badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/50",
    description:
      "Delivered hot across Molyko. Enjoy your charcoal grill feast!",
  },
  cancelled: {
    label: "Cancelled",
    step: 0,
    badgeClass: "bg-[#9E2A2B]/30 text-red-200 border-[#9E2A2B]",
    description:
      "This reservation or order was cancelled. Reach us on WhatsApp to rebook anytime.",
  },
};

export default function LiveTrackerSection({
  externalCode,
}: LiveTrackerSectionProps) {
  const [codeInput, setCodeInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LookupRecord | null>(null);

  const performLookup = useCallback(async (rawCode: string) => {
    const cleaned = rawCode.trim().toUpperCase();
    if (!cleaned) {
      setError("Please enter a booking code such as NET-2026-1601.");
      return;
    }

    setCodeInput(cleaned);
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Booking code not found.");
        return;
      }
      setResult(data.record as LookupRecord);
    } catch {
      setError("Could not reach the live tracker. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (externalCode) {
      performLookup(externalCode);
    }
  }, [externalCode, performLookup]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    performLookup(codeInput);
  }

  const statusKey = (result?.status ?? "pending").toLowerCase();
  const statusInfo = STATUS_META[statusKey] ?? STATUS_META.pending;

  return (
    <section
      id="track"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#D68838]/15"
    >
      <div className="mx-auto max-w-4xl">
        <div className="velvet-card rounded-3xl p-6 sm:p-10">
          <div className="text-center max-w-xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#D68838] mb-3">
              <Clock className="w-3.5 h-3.5" />
              <span>Real-Time Kitchen & Lounge Status</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F7F2EA]">
              Track Your Grill Order or VIP Table
            </h2>
            <p className="mt-2.5 text-sm text-[#C8BEB2]">
              Enter your <span className="text-[#F7F2EA] font-mono">NET-2026-XXXX</span>{" "}
              code to check live status directly from our Chief Street database.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#D68838] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                placeholder="Enter code (e.g. NET-2026-1601)"
                aria-label="Booking code"
                className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/30 pl-11 pr-4 py-3.5 text-sm font-mono uppercase tracking-wider text-[#F7F2EA] placeholder:text-[#C8BEB2]/45 focus:outline-none focus:border-[#D68838]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D68838] hover:bg-[#E7A55B] text-[#110F0E] font-bold text-sm transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Checking...</span>
                </>
              ) : (
                <span>Track Status</span>
              )}
            </button>
          </form>

          {/* Demo Code Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#C8BEB2]">
            <span>Try live demo codes:</span>
            {BUSINESS_INFO.demoCodes.map((demoCode) => (
              <button
                key={demoCode}
                type="button"
                onClick={() => performLookup(demoCode)}
                className="px-3 py-1.5 rounded-full bg-[#110F0E] hover:bg-[#D68838]/20 border border-[#D68838]/30 hover:border-[#D68838] font-mono font-semibold text-[#D68838] transition-colors cursor-pointer"
              >
                {demoCode}
              </button>
            ))}
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 max-w-2xl mx-auto rounded-2xl bg-[#9E2A2B]/20 border border-[#9E2A2B]/70 px-5 py-4 text-sm text-[#F7F2EA] flex items-start gap-3"
            >
              <XCircle className="w-5 h-5 text-[#E7A55B] shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="mt-8 rounded-2xl bg-[#110F0E] border border-[#D68838]/35 p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D68838]/15">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-lg font-bold text-[#D68838]">
                      {result.booking_code}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#1B1715] text-[#C8BEB2] border border-[#D68838]/20">
                      {result.record_kind === "table"
                        ? "VIP Lounge Table"
                        : "Charcoal Grill Order"}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#F7F2EA] mt-1">
                    {result.selection_title || "Network Lounge Booking"}
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border self-start sm:self-auto ${statusInfo.badgeClass}`}
                >
                  {statusKey === "cancelled" ? (
                    <XCircle className="w-3.5 h-3.5" />
                  ) : statusKey === "in_progress" ? (
                    <Flame className="w-3.5 h-3.5" />
                  ) : statusKey === "completed" || statusKey === "delivered" ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  {statusInfo.label}
                </span>
              </div>

              {/* 4-Step Visual Progress Bar */}
              {statusKey !== "cancelled" && (
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { step: 1, label: "Logged" },
                    { step: 2, label: "Confirmed" },
                    { step: 3, label: "Preparing" },
                    {
                      step: 4,
                      label:
                        result.record_kind === "table" ? "Seated" : "Delivered",
                    },
                  ].map((s) => {
                    const reached = statusInfo.step >= s.step;
                    return (
                      <div key={s.step} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full transition-colors ${
                            reached ? "bg-[#D68838]" : "bg-[#241E1B]"
                          }`}
                        />
                        <span
                          className={`block text-[11px] font-medium ${
                            reached ? "text-[#F7F2EA]" : "text-[#C8BEB2]/50"
                          }`}
                        >
                          {s.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              <p className="text-sm text-[#C8BEB2]">{statusInfo.description}</p>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div className="rounded-xl bg-[#1B1715] p-3 border border-[#D68838]/10">
                  <dt className="text-[11px] uppercase tracking-wider text-[#C8BEB2]">
                    Guest
                  </dt>
                  <dd className="font-semibold text-[#F7F2EA] mt-0.5 truncate">
                    {result.customer_name || "Valued Guest"}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#1B1715] p-3 border border-[#D68838]/10">
                  <dt className="text-[11px] uppercase tracking-wider text-[#C8BEB2]">
                    Schedule
                  </dt>
                  <dd className="font-semibold text-[#F7F2EA] mt-0.5">
                    {result.scheduled_date || "Today"}{" "}
                    {result.scheduled_time ? `· ${result.scheduled_time}` : ""}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#1B1715] p-3 border border-[#D68838]/10">
                  <dt className="text-[11px] uppercase tracking-wider text-[#C8BEB2]">
                    {result.record_kind === "table" ? "Party Size" : "Quantity"}
                  </dt>
                  <dd className="font-semibold text-[#F7F2EA] mt-0.5">
                    {result.quantity_or_guests ?? 1}{" "}
                    {result.record_kind === "table" ? "guests" : "item(s)"}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#1B1715] p-3 border border-[#D68838]/10">
                  <dt className="text-[11px] uppercase tracking-wider text-[#C8BEB2]">
                    Amount / Credit
                  </dt>
                  <dd className="font-bold text-[#D68838] mt-0.5">
                    {formatXAF(Number(result.total_xaf) || 0)}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs text-[#C8BEB2]">
                  Need an adjustment? Our Chief Street team responds quickly on WhatsApp.
                </span>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BUSINESS_INFO.name}! Checking in on my booking code ${result.booking_code}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-xs font-semibold text-[#F7F2EA] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Message Concierge</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
