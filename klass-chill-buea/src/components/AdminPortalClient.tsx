"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Flame,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mic2,
  RefreshCw,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { LOUNGE_PROFILE, formatXaf } from "@/lib/catalog";
import type { BusinessInquiry, StudioRecord } from "@/lib/types";

type FilterTab = "all" | "table" | "order";

function normalizeDashboard(raw: unknown): {
  records: StudioRecord[];
  inquiries: BusinessInquiry[];
} {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const records = Array.isArray(obj.records)
    ? (obj.records as StudioRecord[])
    : Array.isArray(obj.bookings)
    ? (obj.bookings as StudioRecord[])
    : [];
  const inquiries = Array.isArray(obj.inquiries)
    ? (obj.inquiries as BusinessInquiry[])
    : [];
  return { records, inquiries };
}

const STATUS_STYLE: Record<string, string> = {
  pending: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  confirmed: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
  in_progress: "border-sky-400/40 bg-sky-500/15 text-sky-200",
  checked_in: "border-teal-400/40 bg-teal-500/15 text-teal-200",
  completed: "border-emerald-300/50 bg-emerald-600/20 text-emerald-100",
  delivered: "border-emerald-300/50 bg-emerald-600/20 text-emerald-100",
  cancelled: "border-red-400/40 bg-red-500/15 text-red-200",
  new: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  replied: "border-sky-400/40 bg-sky-500/15 text-sky-200",
  resolved: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
};

export default function AdminPortalClient() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [records, setRecords] = useState<StudioRecord[]>([]);
  const [inquiries, setInquiries] = useState<BusinessInquiry[]>([]);
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Invalid Lounge Portal PIN.");
        return;
      }
      const normalized = normalizeDashboard(json.data);
      setRecords(normalized.records);
      setInquiries(normalized.inquiries);
      setActivePin(pinToUse);
    } catch {
      setErrorMsg("Network error while unlocking the Lounge Portal.");
    } finally {
      setLoading(false);
    }
  }

  function handleUnlock(e: FormEvent) {
    e.preventDefault();
    if (!pinInput.trim()) return;
    void fetchDashboard(pinInput.trim());
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    status: string
  ) {
    if (!activePin) return;
    setUpdatingId(id);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Failed to update status.");
        return;
      }

      if (recordType === "record") {
        setRecords((prev) =>
          prev.map((rec) => (rec.id === id ? { ...rec, status } : rec))
        );
      } else {
        setInquiries((prev) =>
          prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
        );
      }
    } catch {
      setErrorMsg("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  const tableRecords = records.filter((r) => r.record_kind === "table");
  const orderRecords = records.filter((r) => r.record_kind === "order");
  const filteredRecords =
    filterTab === "all"
      ? records
      : records.filter((r) => r.record_kind === filterTab);

  const activeRevenueXaf = records
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);

  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#101914] px-4 py-12 text-[#F6F3EC]">
        <div className="w-full max-w-md rounded-3xl border border-[#D9933C]/35 bg-[#15221B]/95 p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9933C]/45 bg-[#1C3D2E] text-[#D9933C]">
              <Flame className="h-5 w-5" />
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9C3B6] hover:text-[#D9933C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Klass Chill
            </Link>
          </div>

          <h1 className="font-editorial mt-6 text-3xl font-semibold text-[#F6F3EC]">
            Klass Chill Lounge Portal
          </h1>
          <p className="mt-2 text-sm text-[#C9C3B6]">
            Enter the owner/manager PIN to manage VIP Karaoke tables, grill &amp;
            cocktail orders, and private event inquiries.
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E7AE62]">
                <Lock className="h-3.5 w-3.5" />
                Manager PIN
              </label>
              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter PIN"
                className="mt-2 w-full rounded-xl border border-[#F6F3EC]/20 bg-[#101914] px-4 py-3.5 text-center font-mono text-lg tracking-[0.35em] text-[#F6F3EC] outline-none focus:border-[#D9933C]"
                required
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-xs text-red-200">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="ember-glow flex w-full items-center justify-center gap-2 rounded-full bg-[#D9933C] px-6 py-3.5 text-sm font-bold text-[#101914] transition hover:bg-[#E7AE62] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Unlocking Portal...
                </>
              ) : (
                "Unlock Lounge Portal"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#C9C3B6]/80">
            Demo PIN:{" "}
            <button
              type="button"
              onClick={() => setPinInput(LOUNGE_PROFILE.demoPin)}
              className="font-mono font-bold text-[#D9933C] underline underline-offset-2"
            >
              {LOUNGE_PROFILE.demoPin}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101914] text-[#F6F3EC]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#F6F3EC]/10 bg-[#101914]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9933C]/40 bg-[#1C3D2E] text-[#D9933C]">
              <Flame className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-[#F6F3EC]">
                Klass Chill · Lounge Operations Portal
              </h1>
              <p className="text-xs text-[#C9C3B6]">
                Malingo Street, Molyko, Buea · Live Supabase Sync
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F3EC]/15 bg-[#1C3D2E]/60 px-4 py-2 text-xs font-semibold text-[#F6F3EC] hover:border-[#D9933C]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              className="rounded-full border border-[#F6F3EC]/15 px-4 py-2 text-xs font-semibold text-[#C9C3B6] hover:text-[#F6F3EC]"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPinInput("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-950/30 px-4 py-2 text-xs font-semibold text-red-200 hover:bg-red-900/40"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        {errorMsg && (
          <div className="rounded-2xl border border-red-400/40 bg-red-950/50 px-5 py-3.5 text-sm text-red-200">
            {errorMsg}
          </div>
        )}

        {/* 4 KPI Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="botanical-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#C9C3B6]">
              <span>Total Reservations &amp; Orders</span>
              <CheckCircle2 className="h-4 w-4 text-[#D9933C]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#F6F3EC]">
              {records.length}
            </p>
            <p className="mt-1 text-xs text-[#C9C3B6]">
              {records.filter((r) => r.status === "pending").length} pending
              action
            </p>
          </div>

          <div className="botanical-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#C9C3B6]">
              <span>VIP Karaoke &amp; VR Tables</span>
              <Mic2 className="h-4 w-4 text-[#D9933C]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#F6F3EC]">
              {tableRecords.length}
            </p>
            <p className="mt-1 text-xs text-[#C9C3B6]">
              Lounge, Karaoke &amp; Birthday booths
            </p>
          </div>

          <div className="botanical-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#C9C3B6]">
              <span>Grill &amp; Cocktail Orders</span>
              <ShoppingBag className="h-4 w-4 text-[#D9933C]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#F6F3EC]">
              {orderRecords.length}
            </p>
            <p className="mt-1 text-xs text-[#C9C3B6]">
              Takeout &amp; Buea delivery tickets
            </p>
          </div>

          <div className="botanical-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#C9C3B6]">
              <span>Active Volume (XAF)</span>
              <TrendingUp className="h-4 w-4 text-[#D9933C]" />
            </div>
            <p className="mt-3 text-2xl font-bold text-[#D9933C]">
              {formatXaf(activeRevenueXaf)}
            </p>
            <p className="mt-1 text-xs text-[#C9C3B6]">
              {inquiries.length} private event{" "}
              {inquiries.length === 1 ? "inquiry" : "inquiries"}
            </p>
          </div>
        </section>

        {/* Filterable Records Table */}
        <section className="rounded-3xl border border-[#F6F3EC]/12 bg-[#15221B]/90 p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#F6F3EC]">
                Live Tables &amp; Grill Tickets
              </h2>
              <p className="text-xs text-[#C9C3B6]">
                1-click status updates sync immediately with customer Live
                Tracker.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: `All (${records.length})` },
                  { id: "table", label: `VIP Tables (${tableRecords.length})` },
                  { id: "order", label: `Grill Orders (${orderRecords.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterTab(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    filterTab === tab.id
                      ? "bg-[#D9933C] text-[#101914]"
                      : "border border-[#F6F3EC]/15 bg-[#101914] text-[#C9C3B6] hover:text-[#F6F3EC]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            {filteredRecords.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#C9C3B6]">
                No records in this view yet.
              </p>
            ) : (
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#F6F3EC]/10 text-xs uppercase tracking-wider text-[#C9C3B6]">
                    <th className="pb-3 pr-4">Code &amp; Type</th>
                    <th className="pb-3 pr-4">Guest</th>
                    <th className="pb-3 pr-4">Selection</th>
                    <th className="pb-3 pr-4">Schedule</th>
                    <th className="pb-3 pr-4">Total</th>
                    <th className="pb-3 pr-4">Status</th>
                    <th className="pb-3">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F6F3EC]/8">
                  {filteredRecords.map((rec) => (
                    <tr key={rec.id || rec.booking_code} className="align-top">
                      <td className="py-4 pr-4">
                        <p className="font-mono text-xs font-bold text-[#D9933C]">
                          {rec.booking_code}
                        </p>
                        <span className="mt-1 inline-block rounded-full bg-[#1C3D2E] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#E7AE62]">
                          {rec.record_kind}
                        </span>
                      </td>
                      <td className="py-4 pr-4">
                        <p className="font-semibold text-[#F6F3EC]">
                          {rec.customer_name}
                        </p>
                        <p className="text-xs text-[#C9C3B6]">
                          {rec.customer_phone}
                        </p>
                      </td>
                      <td className="py-4 pr-4 max-w-xs">
                        <p className="text-[#F6F3EC]">{rec.selection_title}</p>
                        {rec.notes && (
                          <p className="mt-1 text-xs text-[#C9C3B6]">
                            Note: {rec.notes}
                          </p>
                        )}
                      </td>
                      <td className="py-4 pr-4 text-xs text-[#C9C3B6]">
                        <p className="font-semibold text-[#F6F3EC]">
                          {rec.scheduled_date}
                        </p>
                        <p>{rec.scheduled_time || "—"}</p>
                      </td>
                      <td className="py-4 pr-4 font-bold text-[#E7AE62]">
                        {rec.total_xaf === 0
                          ? "0 XAF"
                          : formatXaf(rec.total_xaf)}
                      </td>
                      <td className="py-4 pr-4">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase ${
                            STATUS_STYLE[rec.status] ||
                            "border-[#F6F3EC]/20 bg-[#101914] text-[#F6F3EC]"
                          }`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-4">
                        {rec.id ? (
                          <div className="flex flex-wrap gap-1.5">
                            {(
                              [
                                "confirmed",
                                "in_progress",
                                "completed",
                                "cancelled",
                              ] as const
                            ).map((nextStatus) => (
                              <button
                                key={nextStatus}
                                type="button"
                                disabled={
                                  updatingId === rec.id ||
                                  rec.status === nextStatus
                                }
                                onClick={() =>
                                  void handleStatusUpdate(
                                    "record",
                                    rec.id!,
                                    nextStatus
                                  )
                                }
                                className="rounded-lg border border-[#F6F3EC]/15 bg-[#101914] px-2.5 py-1 text-[11px] font-semibold text-[#F6F3EC] transition hover:border-[#D9933C] hover:text-[#D9933C] disabled:opacity-40"
                              >
                                {nextStatus.replace("_", " ")}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-[#C9C3B6]">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Private Event Inquiries Inbox */}
        <section className="rounded-3xl border border-[#F6F3EC]/12 bg-[#15221B]/90 p-6">
          <div className="flex items-center gap-2.5">
            <Inbox className="h-5 w-5 text-[#D9933C]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#F6F3EC]">
              Private Events &amp; Group Inquiries Inbox
            </h2>
          </div>

          {inquiries.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#C9C3B6]">
              No private event inquiries yet.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-[#F6F3EC]/10 bg-[#101914]/80 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#D9933C]">
                        {inq.subject}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#F6F3EC]">
                        {inq.sender_name} · {inq.sender_phone}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        STATUS_STYLE[inq.status] ||
                        "border-[#F6F3EC]/20 text-[#C9C3B6]"
                      }`}
                    >
                      {inq.status}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#C9C3B6]">
                    {inq.message}
                  </p>

                  <div className="mt-4 flex items-center gap-2 border-t border-[#F6F3EC]/8 pt-3">
                    {(["replied", "resolved"] as const).map((nextStatus) => (
                      <button
                        key={nextStatus}
                        type="button"
                        disabled={
                          updatingId === inq.id || inq.status === nextStatus
                        }
                        onClick={() =>
                          void handleStatusUpdate("inquiry", inq.id, nextStatus)
                        }
                        className="rounded-lg border border-[#F6F3EC]/15 bg-[#15221B] px-3 py-1.5 text-xs font-semibold text-[#F6F3EC] hover:border-[#D9933C] hover:text-[#D9933C] disabled:opacity-40"
                      >
                        Mark {nextStatus}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
