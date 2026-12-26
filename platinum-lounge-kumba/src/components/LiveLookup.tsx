"use client";

import { useState } from "react";
import { Calendar, Clock, Loader2, Search, Sparkles, User } from "lucide-react";
import { DEMO_LOOKUP_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code: string;
  record_kind: string;
  status: string;
  customer_name: string;
  scheduled_date: string | null;
  scheduled_time: string | null;
  total_xaf: number | null;
  summary: string | null;
  created_at?: string;
}

const STATUS_STYLES: Record<string, string> = {
  pending: "border-amber-400/40 bg-amber-400/15 text-amber-300",
  confirmed: "border-emerald-400/40 bg-emerald-400/15 text-emerald-300",
  preparing: "border-sky-400/40 bg-sky-400/15 text-sky-300",
  completed: "border-slate-300/40 bg-slate-300/15 text-slate-200",
  cancelled: "border-red-400/40 bg-red-400/15 text-red-300",
};

export default function LiveLookup() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setCode(cleaned);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Reservation not found.");
        return;
      }
      setRecord(json.record as LookupRecord);
    } catch {
      setError("Network error while checking your reference code.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  return (
    <section
      id="lookup"
      className="border-b border-white/10 bg-[#0C0F17] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-[#131722] p-6 shadow-2xl sm:p-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAB308]/35 bg-[#EAB308]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FACC15]">
              <Sparkles className="h-3.5 w-3.5" />
              Live Guest Tracker
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold text-white sm:text-4xl">
              Track Your VIP Booth or Grill Order
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#94A3B8]">
              Enter your Platinum reference code to see real-time host confirmation,
              table readiness, and kitchen prep status.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Enter code (e.g. ${DEMO_LOOKUP_CODE})`}
                className="w-full rounded-full border border-white/15 bg-[#090B10] py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAB308] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#090B10] transition hover:bg-[#FACC15] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking...
                </>
              ) : (
                "Check Status"
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => void runLookup(DEMO_LOOKUP_CODE)}
              className="text-xs font-medium text-[#94A3B8] transition hover:text-[#FACC15]"
            >
              Try live sample booking:{" "}
              <span className="font-mono font-bold text-[#FACC15] underline">
                {DEMO_LOOKUP_CODE}
              </span>
            </button>
          </div>

          {error && (
            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-red-500/35 bg-red-500/10 px-4 py-3.5 text-center text-xs text-red-200">
              {error}
            </div>
          )}

          {record && (
            <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-[#EAB308]/40 bg-[#090B10] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#94A3B8]">
                    Reference Code
                  </span>
                  <p className="font-mono text-lg font-bold tracking-wider text-[#FACC15]">
                    {record.reference_code}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                    STATUS_STYLES[record.status?.toLowerCase()] ??
                    "border-white/20 bg-white/10 text-white"
                  }`}
                >
                  {record.status}
                </span>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <User className="mt-0.5 h-4 w-4 text-[#EAB308]" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
                      Guest
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {record.customer_name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="mt-0.5 h-4 w-4 text-[#EAB308]" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
                      Date
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {record.scheduled_date || "Tonight"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 text-[#EAB308]" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
                      Time
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {record.scheduled_time || "Evening"}
                    </p>
                  </div>
                </div>
              </div>

              {record.summary && (
                <div className="mt-4 rounded-xl border border-white/10 bg-[#131722] p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
                    Reservation Summary
                  </p>
                  <p className="mt-1 text-sm text-[#E2E8F0]">{record.summary}</p>
                </div>
              )}

              {typeof record.total_xaf === "number" && (
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-[#94A3B8]">Estimated Total</span>
                  <span className="tabular-nums font-display text-lg font-extrabold text-[#FACC15]">
                    {formatXaf(record.total_xaf)}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
