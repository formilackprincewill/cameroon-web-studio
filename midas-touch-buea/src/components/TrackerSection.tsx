"use client";

import { useState, type FormEvent } from "react";
import {
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  Sparkles,
  Calendar,
  User,
  MessageCircle,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  formatXaf,
  OPTIC_INFO,
} from "@/lib/optic-data";

interface LookedUpRecord {
  booking_code: string;
  customer_name: string;
  customer_phone?: string;
  selection_title: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  status: string;
  notes?: string | null;
  created_at?: string;
}

const STATUS_STYLES: Record<
  string,
  { label: string; bg: string; text: string; border: string }
> = {
  pending: {
    label: "Pending Confirmation",
    bg: "bg-amber-50",
    text: "text-amber-800",
    border: "border-amber-200",
  },
  confirmed: {
    label: "Confirmed",
    bg: "bg-[#E8F3F5]",
    text: "text-[#16697A]",
    border: "border-[#16697A]/30",
  },
  completed: {
    label: "Completed / Ready",
    bg: "bg-emerald-50",
    text: "text-emerald-800",
    border: "border-emerald-200",
  },
  cancelled: {
    label: "Cancelled",
    bg: "bg-rose-50",
    text: "text-rose-800",
    border: "border-rose-200",
  },
};

export function TrackerSection() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookedUpRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError("Please enter your booking reference code (e.g., MTO-2026-2501).");
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error ?? "No matching optical record found.");
      } else {
        setRecord(data.record);
      }
    } catch {
      setError("Network error while checking your reference code. Please retry.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  function handleDemoChip() {
    setCode(OPTIC_INFO.demoTrackerCode);
    void runLookup(OPTIC_INFO.demoTrackerCode);
  }

  const statusMeta =
    STATUS_STYLES[(record?.status ?? "pending").toLowerCase()] ??
    STATUS_STYLES.pending;

  return (
    <section
      id="track"
      className="relative border-y border-[#101D2C]/10 bg-[#101D2C] py-20 text-[#FAFBFD]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#C4933F]/40 bg-[#C4933F]/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB76B]">
            <Sparkles className="h-3.5 w-3.5" />
            Live Optical Tracker
          </p>
          <h2 className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-[#FAFBFD] sm:text-4xl">
            Check Your Eye Exam or Eyewear Order Status
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#FAFBFD]/70 sm:text-base">
            Enter your <span className="font-semibold text-[#DFB76B]">MTO-2026-XXXX</span>{" "}
            reference code to check appointment confirmation or prescription lens readiness in real time.
          </p>
        </div>

        {/* Search Card */}
        <div className="mt-10 rounded-2xl border border-white/15 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-sm sm:p-7">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FAFBFD]/45" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Enter reference code (e.g., MTO-2026-2501)"
                aria-label="Optical booking reference code"
                className="w-full rounded-xl border border-white/15 bg-[#0B1520] py-3.5 pl-11 pr-4 font-mono text-sm tracking-wider text-[#FAFBFD] placeholder:font-sans placeholder:tracking-normal placeholder:text-[#FAFBFD]/40 focus:border-[#C4933F] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C4933F] px-6 py-3.5 text-sm font-semibold text-[#101D2C] transition-all hover:bg-[#DFB76B] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  Track Reference
                </>
              )}
            </button>
          </form>

          {/* Demo Chip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FAFBFD]/65">
            <div className="flex flex-wrap items-center gap-2">
              <span>Try a live sample reference:</span>
              <button
                type="button"
                onClick={handleDemoChip}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C4933F]/45 bg-[#C4933F]/15 px-3 py-1 font-mono text-xs font-semibold text-[#DFB76B] transition-colors hover:bg-[#C4933F]/25"
              >
                {OPTIC_INFO.demoTrackerCode}
              </button>
            </div>
            <span className="text-[#FAFBFD]/50">
              Synced live with Midas Touch Reception Desk
            </span>
          </div>

          {/* Error State */}
          {error && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
              <p>{error}</p>
            </div>
          )}

          {/* Result Card */}
          {record && (
            <div className="mt-6 rounded-2xl border border-white/15 bg-[#FAFBFD] p-6 text-[#101D2C] shadow-lg">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#101D2C]/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#16697A]">
                    Verified Optical Record
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#101D2C]">
                    {record.booking_code}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${statusMeta.bg} ${statusMeta.text} ${statusMeta.border}`}
                >
                  {record.status === "completed" || record.status === "confirmed" ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : record.status === "cancelled" ? (
                    <XCircle className="h-3.5 w-3.5" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                  {statusMeta.label}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-[#101D2C]/[0.03] p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#101D2C]/55">
                    <User className="h-3.5 w-3.5 text-[#16697A]" />
                    Patient / Client
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#101D2C]">
                    {record.customer_name}
                  </p>
                </div>

                <div className="rounded-xl bg-[#101D2C]/[0.03] p-3.5 sm:col-span-2 lg:col-span-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#101D2C]/55">
                    Selected Service / Package
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#101D2C]">
                    {record.selection_title}
                  </p>
                </div>

                <div className="rounded-xl bg-[#101D2C]/[0.03] p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#101D2C]/55">
                    Fee Summary
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#16697A]">
                    {formatXaf(Number(record.total_xaf || 0))}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-[#101D2C]/70">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#C4933F]" />
                  <span>
                    Scheduled:{" "}
                    <strong className="text-[#101D2C]">
                      {record.scheduled_date}
                    </strong>{" "}
                    at{" "}
                    <strong className="text-[#101D2C]">
                      {record.scheduled_time}
                    </strong>
                  </span>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Midas Touch Optic Center, I am checking on my reference ${record.booking_code} (${record.selection_title}) scheduled for ${record.scheduled_date} at ${record.scheduled_time}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#16697A] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Message Desk on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
