"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_NAME,
  DEMO_ADMIN_PIN,
  formatXaf,
} from "@/lib/catalog";

interface StudioRecord {
  id: string;
  reference_code?: string;
  record_kind?: string;
  status: string;
  customer_name: string;
  customer_phone?: string;
  customer_email?: string | null;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string;
}

interface BusinessInquiry {
  id: string;
  status?: string;
  customer_name: string;
  customer_phone?: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: StudioRecord[];
  bookings?: StudioRecord[];
  inquiries?: BusinessInquiry[];
}

const BOOKING_STATUSES = [
  "pending",
  "confirmed",
  "checked_in",
  "completed",
  "cancelled",
] as const;

const INQUIRY_STATUSES = ["new", "contacted", "resolved"] as const;

function badgeClass(status: string): string {
  const s = status.toLowerCase();
  if (s === "confirmed" || s === "checked_in" || s === "resolved") {
    return "bg-[#E6F0EC] text-[#1B5E4A] border-[#1B5E4A]/30";
  }
  if (s === "pending" || s === "new" || s === "contacted") {
    return "bg-[#C89246]/15 text-[#9A6A22] border-[#C89246]/40";
  }
  if (s === "cancelled") {
    return "bg-red-50 text-red-700 border-red-200";
  }
  return "bg-[#F2ECE1] text-[#0F2537] border-[#0F2537]/15";
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );

  const [records, setRecords] = useState<StudioRecord[]>([]);
  const [inquiries, setInquiries] = useState<BusinessInquiry[]>([]);

  async function fetchDashboard(pinToUse: string, isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(payload.error || "Invalid staff PIN.");
        if (!isRefresh) {
          setActivePin(null);
        }
        return;
      }

      const data = (payload.data || {}) as DashboardPayload;
      const listRecords = Array.isArray(data.records)
        ? data.records
        : Array.isArray(data.bookings)
          ? data.bookings
          : Array.isArray(payload.data)
            ? (payload.data as StudioRecord[])
            : [];

      const listInquiries = Array.isArray(data.inquiries)
        ? data.inquiries
        : [];

      setRecords(listRecords);
      setInquiries(listInquiries);
      setActivePin(pinToUse);
    } catch {
      setErrorMsg("Unable to connect to the front-desk server.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    newStatus: string
  ) {
    if (!activePin) return;
    setUpdatingId(id);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: newStatus,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(payload.error || "Could not update status.");
        return;
      }

      if (recordType === "record") {
        setRecords((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: newStatus } : item
          )
        );
      } else {
        setInquiries((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: newStatus } : item
          )
        );
      }
    } catch {
      setErrorMsg("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  const pendingCount = records.filter(
    (r) => r.status?.toLowerCase() === "pending"
  ).length;
  const confirmedCount = records.filter((r) =>
    ["confirmed", "checked_in"].includes(r.status?.toLowerCase() || "")
  ).length;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#0F2537]">
      {/* Top Bar */}
      <header className="border-b border-[#0F2537]/10 bg-[#0F2537] text-[#FAF7F2]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C89246]/50 bg-[#091824] text-[#DFB16D]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold sm:text-2xl">
                {BUSINESS_NAME}
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#DFB16D]">
                Staff &amp; Front-Desk Portal · Limbe
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Website
            </Link>
            {activePin && (
              <button
                type="button"
                onClick={() => {
                  setActivePin(null);
                  setPin("");
                  setRecords([]);
                  setInquiries([]);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C89246] px-4 py-2 text-xs font-bold text-[#0F2537] transition-colors hover:bg-[#DFB16D]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Lock Portal
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!activePin ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#0F2537]/12 bg-white p-8 shadow-xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F2ECE1] text-[#C89246]">
              <KeyRound className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-center font-editorial text-3xl font-semibold text-[#0F2537]">
              Front-Desk Authentication
            </h2>
            <p className="mt-2 text-center text-sm text-[#0F2537]/70">
              Enter your staff PIN to manage direct bookings, check-ins, and
              group inquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0F2537]/75"
                >
                  Staff PIN
                </label>
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  className="mt-1.5 w-full rounded-xl border border-[#0F2537]/15 bg-[#FAF7F2] px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-[#0F2537] focus:border-[#C89246] focus:bg-white focus:outline-none"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F2537] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#1B5E4A] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying PIN...
                  </>
                ) : (
                  "Unlock Staff Dashboard"
                )}
              </button>
            </form>

            <div className="mt-5 rounded-xl border border-[#C89246]/30 bg-[#FAF7F2] p-3 text-center text-xs text-[#0F2537]/75">
              Demo Staff PIN:{" "}
              <button
                type="button"
                onClick={() => setPin(DEMO_ADMIN_PIN)}
                className="font-mono font-bold text-[#1B5E4A] underline decoration-dotted underline-offset-4"
              >
                {DEMO_ADMIN_PIN}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* KPI Row */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#0F2537]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/60">
                  <span>Total Bookings</span>
                  <CalendarCheck2 className="h-4 w-4 text-[#C89246]" />
                </div>
                <p className="mt-2 font-editorial text-4xl font-semibold text-[#0F2537]">
                  {records.length}
                </p>
              </div>

              <div className="rounded-2xl border border-[#0F2537]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/60">
                  <span>Pending Review</span>
                  <Clock className="h-4 w-4 text-[#C89246]" />
                </div>
                <p className="mt-2 font-editorial text-4xl font-semibold text-[#C89246]">
                  {pendingCount}
                </p>
              </div>

              <div className="rounded-2xl border border-[#0F2537]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/60">
                  <span>Confirmed / Active</span>
                  <CheckCircle2 className="h-4 w-4 text-[#1B5E4A]" />
                </div>
                <p className="mt-2 font-editorial text-4xl font-semibold text-[#1B5E4A]">
                  {confirmedCount}
                </p>
              </div>

              <div className="rounded-2xl border border-[#0F2537]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/60">
                  <span>Group Inquiries</span>
                  <Inbox className="h-4 w-4 text-[#0F2537]" />
                </div>
                <p className="mt-2 font-editorial text-4xl font-semibold text-[#0F2537]">
                  {inquiries.length}
                </p>
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {errorMsg}
              </div>
            )}

            {/* Tabs & Refresh */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex rounded-full border border-[#0F2537]/12 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("bookings")}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    activeTab === "bookings"
                      ? "bg-[#0F2537] text-[#FAF7F2]"
                      : "text-[#0F2537]/70 hover:text-[#0F2537]"
                  }`}
                >
                  Direct Bookings ({records.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("inquiries")}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    activeTab === "inquiries"
                      ? "bg-[#0F2537] text-[#FAF7F2]"
                      : "text-[#0F2537]/70 hover:text-[#0F2537]"
                  }`}
                >
                  Group &amp; Corporate Inquiries ({inquiries.length})
                </button>
              </div>

              <button
                type="button"
                onClick={() => void fetchDashboard(activePin, true)}
                disabled={refreshing}
                className="inline-flex items-center gap-2 rounded-full border border-[#0F2537]/15 bg-white px-4 py-2 text-xs font-semibold text-[#0F2537] hover:bg-[#F2ECE1] disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                />
                Refresh Data
              </button>
            </div>

            {/* Table / Cards */}
            {activeTab === "bookings" ? (
              <div className="overflow-hidden rounded-2xl border border-[#0F2537]/10 bg-white shadow-sm">
                {records.length === 0 ? (
                  <div className="p-12 text-center text-sm text-[#0F2537]/65">
                    No reservations recorded yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[#0F2537]/10 bg-[#F2ECE1]/70 text-[11px] uppercase tracking-[0.14em] text-[#0F2537]/70">
                        <tr>
                          <th className="px-5 py-3.5">Ref Code</th>
                          <th className="px-5 py-3.5">Guest</th>
                          <th className="px-5 py-3.5">Stay Details</th>
                          <th className="px-5 py-3.5">Total</th>
                          <th className="px-5 py-3.5">Status</th>
                          <th className="px-5 py-3.5">Update</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#0F2537]/10">
                        {records.map((rec) => (
                          <tr key={rec.id} className="hover:bg-[#FAF7F2]/60">
                            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-bold text-[#0F2537]">
                              {rec.reference_code || rec.id.slice(0, 8)}
                            </td>
                            <td className="px-5 py-4">
                              <p className="font-semibold text-[#0F2537]">
                                {rec.customer_name}
                              </p>
                              <p className="text-xs text-[#0F2537]/65">
                                {rec.customer_phone || "No phone"}
                              </p>
                            </td>
                            <td className="max-w-sm px-5 py-4 text-xs leading-relaxed text-[#0F2537]/80">
                              <p>{rec.summary || "Room Reservation"}</p>
                              {rec.scheduled_date && (
                                <p className="mt-0.5 text-[#0F2537]/55">
                                  Check-in: {rec.scheduled_date}{" "}
                                  {rec.scheduled_time
                                    ? `(${rec.scheduled_time})`
                                    : ""}
                                </p>
                              )}
                            </td>
                            <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#1B5E4A]">
                              {typeof rec.total_xaf === "number"
                                ? formatXaf(rec.total_xaf)
                                : "—"}
                            </td>
                            <td className="whitespace-nowrap px-5 py-4">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${badgeClass(
                                  rec.status || "pending"
                                )}`}
                              >
                                {(rec.status || "pending").replace("_", " ")}
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-5 py-4">
                              <select
                                aria-label={`Update status for ${rec.reference_code || rec.customer_name}`}
                                disabled={updatingId === rec.id}
                                value={rec.status || "pending"}
                                onChange={(e) =>
                                  void handleStatusUpdate(
                                    "record",
                                    rec.id,
                                    e.target.value
                                  )
                                }
                                className="rounded-lg border border-[#0F2537]/15 bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-medium text-[#0F2537] focus:border-[#C89246] focus:outline-none disabled:opacity-50"
                              >
                                {BOOKING_STATUSES.map((st) => (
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
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="rounded-2xl border border-[#0F2537]/10 bg-white p-12 text-center text-sm text-[#0F2537]/65">
                    No group or corporate inquiries yet.
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0F2537]/10 bg-white p-6 shadow-xs sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-semibold text-[#0F2537]">
                            {inq.customer_name}
                          </h3>
                          <span className="text-xs text-[#0F2537]/65">
                            {inq.customer_phone}
                          </span>
                          {inq.customer_email && (
                            <span className="text-xs text-[#0F2537]/55">
                              · {inq.customer_email}
                            </span>
                          )}
                        </div>
                        <p className="text-sm leading-relaxed text-[#0F2537]/80">
                          {inq.message}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 self-start sm:self-center">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${badgeClass(
                            inq.status || "new"
                          )}`}
                        >
                          {inq.status || "new"}
                        </span>
                        <select
                          aria-label={`Update status for inquiry from ${inq.customer_name}`}
                          disabled={updatingId === inq.id}
                          value={inq.status || "new"}
                          onChange={(e) =>
                            void handleStatusUpdate(
                              "inquiry",
                              inq.id,
                              e.target.value
                            )
                          }
                          className="rounded-lg border border-[#0F2537]/15 bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-medium text-[#0F2537] focus:border-[#C89246] focus:outline-none disabled:opacity-50"
                        >
                          {INQUIRY_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
