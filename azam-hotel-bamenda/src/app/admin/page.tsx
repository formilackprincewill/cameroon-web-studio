"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  KeyRound,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { formatXaf, HOTEL_INFO } from "@/lib/hotel-data";
import type {
  AdminDashboardResponse,
  BusinessInquiry,
  InquiryStatus,
  StudioRecord,
  StudioRecordStatus,
} from "@/lib/types";

const RECORD_STATUSES: StudioRecordStatus[] = [
  "pending",
  "confirmed",
  "checked_in",
  "completed",
  "cancelled",
];

const INQUIRY_STATUSES: InquiryStatus[] = [
  "new",
  "read",
  "replied",
  "resolved",
  "archived",
];

export default function AdminPortalPage() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<AdminDashboardResponse | null>(
    null
  );
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const data = (await response.json()) as AdminDashboardResponse;
      if (!response.ok || !data.authorized) {
        setError(data.error || "Invalid Staff Portal PIN.");
        setDashboard(null);
        setActivePin(null);
        return;
      }
      setDashboard(data);
      setActivePin(pinToUse);
    } catch {
      setError("Network error while connecting to the Staff Portal.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void fetchDashboard(pin);
  }

  async function handleStatusChange(
    recordType: "record" | "inquiry",
    id: string | undefined,
    nextStatus: string
  ) {
    if (!activePin || !id) return;
    setUpdatingId(id);
    setError(null);

    try {
      const response = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: nextStatus,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || "Unable to update status.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        if (recordType === "record") {
          return {
            ...prev,
            records: (prev.records ?? []).map((rec) =>
              rec.id === id
                ? { ...rec, status: nextStatus as StudioRecordStatus }
                : rec
            ),
          };
        }
        return {
          ...prev,
          inquiries: (prev.inquiries ?? []).map((inq) =>
            inq.id === id
              ? { ...inq, status: nextStatus as InquiryStatus }
              : inq
          ),
        };
      });
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  const records: StudioRecord[] = dashboard?.records ?? [];
  const inquiries: BusinessInquiry[] = dashboard?.inquiries ?? [];

  const totalRevenue =
    dashboard?.stats?.total_revenue_xaf ??
    records.reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
  const pendingCount =
    dashboard?.stats?.pending_records ??
    records.filter((r) => r.status === "pending").length;
  const newInquiriesCount =
    dashboard?.stats?.new_inquiries ??
    inquiries.filter((i) => i.status === "new").length;

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <header className="border-b border-emerald-deep/10 bg-emerald-deep text-ivory">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-emerald-mid font-editorial text-lg font-semibold text-gold-light">
              AH
            </div>
            <div>
              <p className="font-editorial text-2xl font-semibold leading-none">
                Azam Hotel Staff Portal
              </p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-gold-light">
                Bamenda Front Desk &amp; Missions Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {activePin && (
              <>
                <button
                  type="button"
                  onClick={() => void fetchDashboard(activePin)}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-4 py-2 text-xs font-semibold text-ivory transition hover:bg-ivory/10"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePin(null);
                    setDashboard(null);
                    setPin("");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-ivory transition hover:bg-terracotta-soft"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Lock Portal
                </button>
              </>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold text-gold-light transition hover:bg-gold hover:text-emerald-deep"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Website
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-6">
        {!dashboard?.authorized ? (
          <div className="mx-auto max-w-md rounded-3xl border border-emerald-deep/15 bg-white p-8 shadow-xl shadow-emerald-deep/5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-deep text-gold-light">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="mt-5 text-center font-editorial text-3xl font-semibold text-emerald-deep">
              Reception &amp; Admin Access
            </h1>
            <p className="mt-2 text-center text-sm text-muted">
              Enter your Azam Hotel Staff PIN to manage guest bookings and NGO
              mission inquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-7 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                >
                  Staff PIN
                </label>
                <div className="relative mt-1.5">
                  <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    id="admin-pin"
                    type="password"
                    inputMode="numeric"
                    required
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Enter 4-digit PIN"
                    className="w-full rounded-xl border border-emerald-deep/20 bg-ivory py-3 pl-11 pr-4 text-sm font-semibold tracking-widest text-emerald-deep focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-2.5 text-sm font-medium text-terracotta">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-emerald-deep px-6 py-3.5 text-sm font-semibold text-ivory transition hover:bg-emerald-mid disabled:opacity-60"
              >
                {loading ? "Verifying PIN..." : "Unlock Staff Portal"}
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-gold/40 bg-ivory p-4 text-center text-xs text-muted">
              Demo Staff PIN:{" "}
              <button
                type="button"
                onClick={() => setPin(HOTEL_INFO.demoAdminPin)}
                className="font-bold text-emerald-deep underline decoration-gold underline-offset-2"
              >
                {HOTEL_INFO.demoAdminPin}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {error && (
              <div className="rounded-2xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm font-medium text-terracotta">
                {error}
              </div>
            )}

            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-emerald-deep/10 bg-white p-5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
                  <span>Total Bookings</span>
                  <CalendarDays className="h-4 w-4 text-gold" />
                </div>
                <p className="mt-2 font-editorial text-4xl font-semibold text-emerald-deep">
                  {records.length}
                </p>
                <p className="mt-1 text-xs text-terracotta">
                  {pendingCount} pending review
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-deep/10 bg-white p-5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
                  <span>Estimated Revenue</span>
                  <Wallet className="h-4 w-4 text-gold" />
                </div>
                <p className="mt-2 font-editorial text-3xl font-semibold text-emerald-deep">
                  {formatXaf(totalRevenue)}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Across logged direct stays
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-deep/10 bg-white p-5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
                  <span>Mission Inquiries</span>
                  <Mail className="h-4 w-4 text-gold" />
                </div>
                <p className="mt-2 font-editorial text-4xl font-semibold text-emerald-deep">
                  {inquiries.length}
                </p>
                <p className="mt-1 text-xs text-terracotta">
                  {newInquiriesCount} unread
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-deep/10 bg-emerald-deep p-5 text-ivory">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                  Property
                </p>
                <p className="mt-2 font-editorial text-2xl font-semibold">
                  {HOTEL_INFO.name}
                </p>
                <p className="mt-1 text-xs text-ivory/75">
                  {HOTEL_INFO.shortAddress}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 border-b border-emerald-deep/10 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab("bookings")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  activeTab === "bookings"
                    ? "bg-emerald-deep text-ivory"
                    : "bg-white text-emerald-deep hover:bg-ivory-soft"
                }`}
              >
                Reservations ({records.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  activeTab === "inquiries"
                    ? "bg-emerald-deep text-ivory"
                    : "bg-white text-emerald-deep hover:bg-ivory-soft"
                }`}
              >
                NGO &amp; Group Inquiries ({inquiries.length})
              </button>
            </div>

            {/* Bookings Table */}
            {activeTab === "bookings" ? (
              <div className="overflow-hidden rounded-3xl border border-emerald-deep/15 bg-white shadow-sm">
                {records.length === 0 ? (
                  <p className="p-10 text-center text-sm text-muted">
                    No reservations recorded yet.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-emerald-deep/10 bg-ivory-soft text-xs uppercase tracking-wider text-muted">
                        <tr>
                          <th className="px-5 py-3.5">Code</th>
                          <th className="px-5 py-3.5">Guest</th>
                          <th className="px-5 py-3.5">Room &amp; Dates</th>
                          <th className="px-5 py-3.5">Total</th>
                          <th className="px-5 py-3.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-emerald-deep/10">
                        {records.map((rec) => (
                          <tr key={rec.id ?? rec.booking_code}>
                            <td className="px-5 py-4 font-mono text-xs font-bold text-emerald-deep">
                              {rec.booking_code}
                            </td>
                            <td className="px-5 py-4">
                              <p className="font-semibold text-emerald-deep">
                                {rec.customer_name}
                              </p>
                              <p className="text-xs text-muted">
                                {rec.customer_phone}
                              </p>
                            </td>
                            <td className="px-5 py-4">
                              <p className="font-medium text-ink">
                                {rec.selection_title}
                              </p>
                              <p className="text-xs text-muted">
                                {rec.scheduled_date}
                                {rec.end_date ? ` → ${rec.end_date}` : ""} ·{" "}
                                {rec.quantity_or_guests} guest(s)
                              </p>
                            </td>
                            <td className="px-5 py-4 font-semibold text-terracotta">
                              {formatXaf(rec.total_xaf)}
                            </td>
                            <td className="px-5 py-4">
                              <select
                                value={rec.status}
                                disabled={updatingId === rec.id}
                                onChange={(e) =>
                                  void handleStatusChange(
                                    "record",
                                    rec.id,
                                    e.target.value
                                  )
                                }
                                className="rounded-lg border border-emerald-deep/20 bg-ivory px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-deep focus:border-gold focus:outline-none"
                              >
                                {RECORD_STATUSES.map((st) => (
                                  <option key={st} value={st}>
                                    {st.replace("_", " ")}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ) : (
              <div className="overflow-hidden rounded-3xl border border-emerald-deep/15 bg-white shadow-sm">
                {inquiries.length === 0 ? (
                  <p className="p-10 text-center text-sm text-muted">
                    No mission or group inquiries yet.
                  </p>
                ) : (
                  <div className="divide-y divide-emerald-deep/10">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id ?? `${inq.sender_name}-${inq.created_at}`}
                        className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-start"
                      >
                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                            {inq.subject}
                          </p>
                          <p className="font-semibold text-emerald-deep">
                            {inq.sender_name}{" "}
                            <span className="font-normal text-muted">
                              · {inq.sender_phone}
                              {inq.sender_email ? ` · ${inq.sender_email}` : ""}
                            </span>
                          </p>
                          <p className="whitespace-pre-line text-sm text-muted">
                            {inq.message}
                          </p>
                        </div>

                        <div className="shrink-0">
                          <select
                            value={inq.status}
                            disabled={updatingId === inq.id}
                            onChange={(e) =>
                              void handleStatusChange(
                                "inquiry",
                                inq.id,
                                e.target.value
                              )
                            }
                            className="rounded-lg border border-emerald-deep/20 bg-ivory px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-deep focus:border-gold focus:outline-none"
                          >
                            {INQUIRY_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
