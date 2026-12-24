"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck2,
  CheckCircle2,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  BOOKING_STATUSES,
  HOTEL_INFO,
  type BookingStatus,
  formatXaf,
} from "@/lib/hotel-data";

interface DashboardRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  customer_name: string;
  customer_phone?: string;
  customer_email?: string | null;
  item_name: string;
  quantity?: number;
  guests?: number;
  check_in_date?: string;
  check_out_date?: string | null;
  total_xaf?: number;
  status: string;
  notes?: string | null;
  created_at?: string;
}

interface DashboardInquiry {
  id?: string;
  full_name: string;
  phone?: string;
  email?: string | null;
  subject?: string;
  message: string;
  status?: string;
  created_at?: string;
}

interface DashboardPayload {
  records: DashboardRecord[];
  inquiries: DashboardInquiry[];
}

function normalizeDashboardData(raw: unknown): DashboardPayload {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const records = Array.isArray(obj.records)
    ? (obj.records as DashboardRecord[])
    : Array.isArray(obj.bookings)
    ? (obj.bookings as DashboardRecord[])
    : [];
  const inquiries = Array.isArray(obj.inquiries)
    ? (obj.inquiries as DashboardInquiry[])
    : [];
  return { records, inquiries };
}

function badgeColor(status: string): string {
  switch (status.toLowerCase()) {
    case "confirmed":
      return "bg-emerald-900/15 text-emerald-900 border-emerald-700/30";
    case "checked_in":
      return "bg-gold/25 text-espresso border-gold/60";
    case "completed":
      return "bg-espresso text-alabaster border-espresso";
    case "cancelled":
      return "bg-burgundy/15 text-burgundy border-burgundy/30";
    default:
      return "bg-amber-900/10 text-amber-900 border-amber-700/30";
  }
}

export default function AdminPortalPage() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingRef, setUpdatingRef] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error ?? "Invalid Admin PIN.");
        setActivePin(null);
        setData(null);
      } else {
        setActivePin(pinToUse);
        setData(normalizeDashboardData(json.data));
      }
    } catch {
      setError("Network error while contacting the Hotel Portal.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(referenceCode: string, nextStatus: BookingStatus) {
    if (!activePin) return;
    setUpdatingRef(referenceCode);
    setToast(null);
    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          referenceCode,
          status: nextStatus,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setToast(json.error ?? "Status update failed.");
      } else {
        setData((prev) =>
          prev
            ? {
                ...prev,
                records: prev.records.map((rec) =>
                  rec.reference_code === referenceCode ? { ...rec, status: nextStatus } : rec
                ),
              }
            : prev
        );
        setToast(`Updated ${referenceCode} → ${nextStatus.toUpperCase()}`);
      }
    } catch {
      setToast("Network error while updating status.");
    } finally {
      setUpdatingRef(null);
    }
  }

  const filteredRecords = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return data.records;
    return data.records.filter(
      (r) =>
        r.reference_code.toLowerCase().includes(q) ||
        r.customer_name.toLowerCase().includes(q) ||
        r.item_name.toLowerCase().includes(q) ||
        (r.status ?? "").toLowerCase().includes(q)
    );
  }, [data, searchQuery]);

  const kpis = useMemo(() => {
    const records = data?.records ?? [];
    const inquiries = data?.inquiries ?? [];
    const totalBookings = records.length;
    const confirmedActive = records.filter((r) =>
      ["confirmed", "checked_in", "completed"].includes((r.status ?? "").toLowerCase())
    ).length;
    const totalVolumeXaf = records
      .filter((r) => (r.status ?? "").toLowerCase() !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
    const totalInquiries = inquiries.length;
    return { totalBookings, confirmedActive, totalVolumeXaf, totalInquiries };
  }, [data]);

  return (
    <div className="min-h-screen bg-alabaster text-espresso">
      {/* Top Bar */}
      <header className="border-b border-espresso/10 bg-espresso text-alabaster">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-alabaster/20 px-3.5 py-1.5 text-xs font-medium text-alabaster/85 transition hover:border-gold hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Website
            </Link>
            <div>
              <h1 className="font-display text-lg font-semibold leading-tight">
                Marcklords Hotel · Owner Portal
              </h1>
              <p className="text-[11px] uppercase tracking-[0.18em] text-gold">
                Sonac Street · Kumba Operations
              </p>
            </div>
          </div>

          {activePin && (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => fetchDashboard(activePin)}
                disabled={loading}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-alabaster/20 px-3.5 py-1.5 text-xs font-semibold text-alabaster transition hover:border-gold hover:text-gold"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </button>
              <button
                type="button"
                onClick={() => {
                  setActivePin(null);
                  setData(null);
                  setPinInput("");
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-burgundy px-3.5 py-1.5 text-xs font-semibold text-alabaster transition hover:bg-burgundy-deep"
              >
                <LogOut className="h-3.5 w-3.5" />
                Lock
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!activePin || !data ? (
          <div className="mx-auto max-w-md rounded-3xl border border-espresso/10 bg-white p-8 shadow-lg sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-espresso text-gold">
              <KeyRound className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-espresso">
              Hotel Management Sign-In
            </h2>
            <p className="mt-2 text-sm text-espresso/70">
              Enter your reception or owner PIN to access live bookings, room &amp; cabaret status
              controls, and guest inquiries.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchDashboard(pinInput.trim());
              }}
              className="mt-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                >
                  Management PIN
                </label>
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-3 text-center text-lg font-semibold tracking-[0.35em] text-espresso outline-none focus:border-gold"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-burgundy/30 bg-burgundy/10 px-4 py-3 text-sm text-burgundy">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-espresso px-6 py-3.5 text-sm font-semibold text-alabaster transition hover:bg-burgundy disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying PIN...
                  </>
                ) : (
                  "Unlock Hotel Portal"
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between rounded-xl bg-alabaster px-4 py-3 text-xs text-espresso/75">
              <span>Demo PIN:</span>
              <button
                type="button"
                onClick={() => {
                  setPinInput(HOTEL_INFO.demoPin);
                  fetchDashboard(HOTEL_INFO.demoPin);
                }}
                className="cursor-pointer rounded-full border border-gold/50 bg-white px-3 py-1 font-semibold text-espresso transition hover:bg-gold"
              >
                Use {HOTEL_INFO.demoPin}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {/* 4 KPI CARDS */}
            <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-espresso/10 bg-white p-6 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-espresso/60">
                  <span>Total Reservations</span>
                  <CalendarCheck2 className="h-4 w-4 text-gold" />
                </div>
                <p className="mt-3 font-display text-3xl font-bold text-espresso">
                  {kpis.totalBookings}
                </p>
                <p className="mt-1 text-xs text-espresso/60">Rooms, Conference &amp; Cabaret</p>
              </div>

              <div className="rounded-2xl border border-espresso/10 bg-white p-6 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-espresso/60">
                  <span>Confirmed / Active</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                </div>
                <p className="mt-3 font-display text-3xl font-bold text-espresso">
                  {kpis.confirmedActive}
                </p>
                <p className="mt-1 text-xs text-espresso/60">Confirmed, Checked-In &amp; Done</p>
              </div>

              <div className="rounded-2xl border border-espresso/10 bg-white p-6 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-espresso/60">
                  <span>Booked XAF Volume</span>
                  <TrendingUp className="h-4 w-4 text-burgundy" />
                </div>
                <p className="mt-3 font-display text-2xl font-bold text-burgundy">
                  {formatXaf(kpis.totalVolumeXaf)}
                </p>
                <p className="mt-1 text-xs text-espresso/60">Excluding cancelled entries</p>
              </div>

              <div className="rounded-2xl border border-espresso/10 bg-white p-6 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-espresso/60">
                  <span>Guest Inquiries</span>
                  <Inbox className="h-4 w-4 text-gold" />
                </div>
                <p className="mt-3 font-display text-3xl font-bold text-espresso">
                  {kpis.totalInquiries}
                </p>
                <p className="mt-1 text-xs text-espresso/60">Front Desk Inbox messages</p>
              </div>
            </section>

            {toast && (
              <div className="rounded-xl border border-gold/40 bg-white px-5 py-3 text-sm font-medium text-espresso shadow-xs">
                {toast}
              </div>
            )}

            {/* BOOKINGS TABLE */}
            <section className="rounded-3xl border border-espresso/10 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-espresso">
                    Reservations Ledger
                  </h2>
                  <p className="text-xs text-espresso/65">
                    Click any status button to update a reservation live in Supabase.
                  </p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/45" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by ref, guest, room..."
                    className="w-full rounded-xl border border-espresso/15 bg-alabaster py-2.5 pl-10 pr-3.5 text-xs text-espresso outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-espresso/10 text-[11px] font-semibold uppercase tracking-wider text-espresso/55">
                      <th className="pb-3 pr-4">Reference</th>
                      <th className="pb-3 pr-4">Guest</th>
                      <th className="pb-3 pr-4">Room / Package</th>
                      <th className="pb-3 pr-4">Dates</th>
                      <th className="pb-3 pr-4">Total XAF</th>
                      <th className="pb-3 pr-4">Status</th>
                      <th className="pb-3">1-Click Controls</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-espresso/10">
                    {filteredRecords.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-sm text-espresso/60">
                          No matching reservations found.
                        </td>
                      </tr>
                    ) : (
                      filteredRecords.map((rec) => (
                        <tr key={rec.reference_code} className="align-top">
                          <td className="py-4 pr-4 font-mono text-xs font-semibold text-espresso">
                            {rec.reference_code}
                            <span className="mt-1 block font-sans text-[10px] uppercase tracking-wider text-espresso/50">
                              {rec.record_kind ?? "room"}
                            </span>
                          </td>
                          <td className="py-4 pr-4">
                            <p className="font-semibold text-espresso">{rec.customer_name}</p>
                            <p className="text-xs text-espresso/65">{rec.customer_phone ?? "—"}</p>
                          </td>
                          <td className="py-4 pr-4">
                            <p className="font-medium text-espresso">{rec.item_name}</p>
                            <p className="inline-flex items-center gap-1 text-xs text-espresso/60">
                              <Users className="h-3 w-3 text-gold" />
                              {rec.guests ?? 1} guest(s) · Qty {rec.quantity ?? 1}
                            </p>
                          </td>
                          <td className="py-4 pr-4 text-xs text-espresso/80">
                            {rec.check_in_date ?? "—"}
                            {rec.check_out_date ? (
                              <span className="block text-espresso/55">
                                → {rec.check_out_date}
                              </span>
                            ) : null}
                          </td>
                          <td className="py-4 pr-4 font-semibold text-burgundy">
                            {typeof rec.total_xaf === "number" ? formatXaf(rec.total_xaf) : "—"}
                          </td>
                          <td className="py-4 pr-4">
                            <span
                              className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${badgeColor(
                                rec.status
                              )}`}
                            >
                              {rec.status}
                            </span>
                          </td>
                          <td className="py-4">
                            <div className="flex flex-wrap gap-1.5">
                              {BOOKING_STATUSES.map((st) => {
                                const isCurrent = rec.status.toLowerCase() === st;
                                return (
                                  <button
                                    key={st}
                                    type="button"
                                    disabled={isCurrent || updatingRef === rec.reference_code}
                                    onClick={() => handleStatusUpdate(rec.reference_code, st)}
                                    className={`cursor-pointer rounded-lg border px-2 py-1 text-[10px] font-semibold uppercase tracking-wider transition ${
                                      isCurrent
                                        ? "border-espresso bg-espresso text-alabaster opacity-90"
                                        : "border-espresso/15 bg-alabaster text-espresso/80 hover:border-gold hover:bg-gold/20"
                                    } disabled:cursor-default`}
                                  >
                                    {st.replace("_", " ")}
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* INQUIRIES INBOX */}
            <section className="rounded-3xl border border-espresso/10 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-espresso">
                    Front Desk Inquiries Inbox
                  </h2>
                  <p className="text-xs text-espresso/65">
                    Direct guest messages submitted from the Marcklords Hotel website.
                  </p>
                </div>
                <span className="rounded-full bg-stone-warm px-3 py-1 text-xs font-semibold text-espresso">
                  {data.inquiries.length} Messages
                </span>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {data.inquiries.length === 0 ? (
                  <p className="col-span-2 py-8 text-center text-sm text-espresso/60">
                    No guest inquiries logged yet.
                  </p>
                ) : (
                  data.inquiries.map((inq, idx) => (
                    <article
                      key={inq.id ?? `${inq.full_name}-${idx}`}
                      className="rounded-2xl border border-espresso/10 bg-alabaster/70 p-5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-sans text-sm font-semibold text-espresso">
                            {inq.subject ?? "General Inquiry"}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-burgundy">
                            {inq.full_name} · {inq.phone ?? "No phone"}
                          </p>
                        </div>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-espresso/70 border border-espresso/10">
                          {inq.status ?? "new"}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-espresso/80">{inq.message}</p>
                      {inq.email && (
                        <p className="mt-2 text-xs text-espresso/55">{inq.email}</p>
                      )}
                    </article>
                  ))
                )}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
