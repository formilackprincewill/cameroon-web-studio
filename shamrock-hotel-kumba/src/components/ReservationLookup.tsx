"use client";

import { Calendar, Loader2, Search, ShieldCheck, User } from "lucide-react";
import { useState } from "react";
import { SAMPLE_LOOKUP_CODE, formatXaf } from "@/lib/hotel";

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  record_kind?: string;
  created_at?: string;
}

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-200",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-200",
  checked_in: "bg-sky-100 text-sky-900 border-sky-200",
  completed: "bg-slate-100 text-slate-800 border-slate-200",
  cancelled: "bg-rose-100 text-rose-900 border-rose-200",
};

export default function ReservationLookup() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Please enter a booking code such as ${SAMPLE_LOOKUP_CODE}.`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Reservation not found.");
        return;
      }
      setRecord(data.record as LookupRecord);
    } catch {
      setError("Network error while looking up your reservation.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(code);
  }

  const statusKey = (record?.status || "pending").toLowerCase();

  return (
    <section id="lookup" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-shamrock/15 bg-white p-7 shadow-sm sm:p-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <ShieldCheck className="h-3.5 w-3.5" />
              Live Guest Lookup
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-shamrock">
              Check Your Reservation Status
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-muted">
              Enter your Shamrock Hotel reference code to verify check-in dates,
              room allocation, and confirmation status directly from our front
              desk system.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-muted" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Enter code (e.g. ${SAMPLE_LOOKUP_CODE})`}
                className="w-full rounded-full border border-shamrock/20 bg-ivory py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-charcoal outline-none focus:border-shamrock"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-shamrock px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-shamrock-deep disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Check Status"
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setCode(SAMPLE_LOOKUP_CODE);
                void runLookup(SAMPLE_LOOKUP_CODE);
              }}
              className="cursor-pointer text-xs font-medium text-shamrock underline decoration-gold underline-offset-4 hover:text-shamrock-deep"
            >
              Try live sample booking: {SAMPLE_LOOKUP_CODE}
            </button>
          </div>

          {error && (
            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-center text-sm text-rose-800">
              {error}
            </div>
          )}

          {record && (
            <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-shamrock/15 bg-ivory p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-shamrock/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-muted">
                    Reservation Reference
                  </p>
                  <p className="font-mono text-lg font-bold text-shamrock">
                    {record.reference_code || code.toUpperCase()}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
                    STATUS_STYLES[statusKey] ||
                    "border-shamrock/20 bg-shamrock/10 text-shamrock"
                  }`}
                >
                  {statusKey.replace("_", " ")}
                </span>
              </div>

              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                {record.customer_name && (
                  <div className="flex items-start gap-2.5">
                    <User className="mt-0.5 h-4 w-4 text-gold" />
                    <div>
                      <p className="text-xs text-slate-muted">Guest</p>
                      <p className="font-semibold text-charcoal">
                        {record.customer_name}
                      </p>
                    </div>
                  </div>
                )}
                {record.scheduled_date && (
                  <div className="flex items-start gap-2.5">
                    <Calendar className="mt-0.5 h-4 w-4 text-gold" />
                    <div>
                      <p className="text-xs text-slate-muted">
                        Scheduled Check-In
                      </p>
                      <p className="font-semibold text-charcoal">
                        {record.scheduled_date}
                        {record.scheduled_time
                          ? ` · ${record.scheduled_time}`
                          : ""}
                      </p>
                    </div>
                  </div>
                )}
                {record.summary && (
                  <div className="sm:col-span-2">
                    <p className="text-xs text-slate-muted">Stay Summary</p>
                    <p className="mt-0.5 font-medium text-charcoal">
                      {record.summary}
                    </p>
                  </div>
                )}
                {typeof record.total_xaf === "number" && (
                  <div className="sm:col-span-2 flex items-center justify-between rounded-xl bg-white px-4 py-3 border border-shamrock/10">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-muted">
                      Total Stay Estimate
                    </span>
                    <span className="font-editorial text-xl font-semibold text-shamrock">
                      {formatXaf(record.total_xaf)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
