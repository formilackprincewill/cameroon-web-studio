"use client";

import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { formatXaf, HOTEL_INFO } from "@/lib/hotel-data";
import type {
  AdminDashboardResponse,
  BusinessInquiry,
  InquiryStatus,
  StudioRecord,
  StudioRecordStatus,
} from "@/lib/types";

const RECORD_STATUS_OPTIONS: StudioRecordStatus[] = [
  "pending",
  "confirmed",
  "checked_in",
  "completed",
  "cancelled",
];

const INQUIRY_STATUS_OPTIONS: InquiryStatus[] = [
  "new",
  "read",
  "replied",
  "resolved",
  "archived",
];

function getStatusBadgeClass(status: string): string {
  switch (status) {
    case "confirmed":
    case "resolved":
      return "bg-emerald-100 text-emerald-900 border-emerald-300";
    case "checked_in":
    case "in_progress":
    case "replied":
      return "bg-sky-100 text-sky-900 border-sky-300";
    case "pending":
    case "new":
      return "bg-amber-100 text-amber-900 border-amber-300";
    case "cancelled":
    case "archived":
      return "bg-red-100 text-red-900 border-red-300";
    default:
      return "bg-slate-100 text-slate-800 border-slate-300";
  }
}

export default function AdminPortalPage() {
  const [pin, setPin] = useState<string>("");
  const [activePin, setActivePin] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<AdminDashboardResponse | null>(
    null
  );
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">("records");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const fetchDashboard = async (pinToUse: string) => {
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const data = (await response.json()) as AdminDashboardResponse;
      if (!response.ok || !data.authorized) {
        setErrorMsg(data.error || "Invalid Staff Portal PIN.");
        return;
      }

      setActivePin(pinToUse);
      setDashboard(data);
    } catch {
      setErrorMsg("Unable to connect to the hotel management server.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void fetchDashboard(pin);
  };

  const handleStatusUpdate = async (
    recordType: "record" | "inquiry",
    id: string | undefined,
    nextStatus: string
  ) => {
    if (!id || !activePin) return;
    setUpdatingId(id);
    setToastMsg(null);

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
        setErrorMsg(data.error || "Could not update status.");
        return;
      }

      setToastMsg(`Status updated to "${nextStatus}".`);
      await fetchDashboard(activePin);
    } catch {
      setErrorMsg("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const records: StudioRecord[] = dashboard?.records ?? [];
  const inquiries: BusinessInquiry[] = dashboard?.inquiries ?? [];

  const totalRevenue =
    dashboard?.stats?.total_revenue_xaf ??
    records.reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
  const pendingCount =
    dashboard?.stats?.pending_records ??
    records.filter((r) => r.status === "pending").length;
  const confirmedCount =
    dashboard?.stats?.confirmed_records ??
    records.filter(
      (r) => r.status === "confirmed" || r.status === "checked_in"
    ).length;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F1D33]">
      {/* Top Bar */}
      <header className="border-b border-[#0F1D33]/10 bg-[#0F1D33] text-[#FAF9F6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#C99A49]/60 bg-[#1A2D4D] font-display text-lg font-semibold text-[#C99A49]">
              M
            </div>
            <div>
              <p className="font-display text-xl font-semibold text-[#FAF9F6]">
                {HOTEL_INFO.fullName}
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C99A49]">
                Staff & Reception Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {dashboard && (
              <>
                <button
                  type="button"
                  onClick={() => void fetchDashboard(activePin)}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#FAF9F6]/20 px-3 py-1.5 text-xs font-semibold text-[#FAF9F6] transition-colors hover:border-[#C99A49] hover:text-[#C99A49]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDashboard(null);
                    setActivePin("");
                    setPin("");
                    setToastMsg(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#1A2D4D] px-3 py-1.5 text-xs font-semibold text-[#FAF9F6] hover:bg-red-900/70"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Lock
                </button>
              </>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#FAF9F6]/20 px-3 py-1.5 text-xs font-semibold text-[#FAF9F6]/85 hover:text-[#C99A49]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Website
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!dashboard ? (
          <div className="mx-auto mt-10 max-w-md rounded-sm border border-[#0F1D33]/15 bg-white p-8 shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#0F1D33] text-[#C99A49]">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-semibold text-[#0F1D33]">
              Front Desk Sign-In
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[#0F1D33]/70">
              Authorized Mondial Hotel — Bamenda staff only. Enter your
              management PIN to review bookings and conference inquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="staff-pin"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0F1D33]/75"
                >
                  Staff Portal PIN
                </label>
                <input
                  id="staff-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-4 py-3 font-mono text-base tracking-[0.3em] text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-sm border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-sm bg-[#0F1D33] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF9F6] transition-colors hover:bg-[#1A2D4D] disabled:opacity-60"
              >
                {loading ? "Verifying PIN..." : "Unlock Staff Dashboard"}
              </button>

              <div className="rounded-sm border border-[#C99A49]/40 bg-[#F3F0E8] px-3.5 py-2.5 text-xs text-[#0F1D33]/80">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F1D33]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C99A49]" />
                  Demo Access:
                </span>{" "}
                Use PIN <code className="font-mono font-bold">{HOTEL_INFO.demoAdminPin}</code>{" "}
                to preview live reception controls.
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {/* KPI Summary Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-sm border border-[#0F1D33]/12 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/60">
                  <span>Total Bookings</span>
                  <ClipboardList className="h-4 w-4 text-[#0F6E56]" />
                </div>
                <p className="mt-2 font-display text-4xl font-semibold text-[#0F1D33]">
                  {dashboard.stats?.total_records ?? records.length}
                </p>
                <p className="mt-1 text-xs text-[#0F1D33]/60">
                  {pendingCount} pending · {confirmedCount} active
                </p>
              </div>

              <div className="rounded-sm border border-[#0F1D33]/12 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/60">
                  <span>Pipeline Value</span>
                  <Wallet className="h-4 w-4 text-[#C99A49]" />
                </div>
                <p className="mt-2 font-display text-3xl font-semibold text-[#0F6E56]">
                  {formatXaf(totalRevenue)}
                </p>
                <p className="mt-1 text-xs text-[#0F1D33]/60">
                  Direct web reservations
                </p>
              </div>

              <div className="rounded-sm border border-[#0F1D33]/12 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/60">
                  <span>Group Inquiries</span>
                  <Mail className="h-4 w-4 text-[#0F6E56]" />
                </div>
                <p className="mt-2 font-display text-4xl font-semibold text-[#0F1D33]">
                  {dashboard.stats?.total_inquiries ?? inquiries.length}
                </p>
                <p className="mt-1 text-xs text-[#0F1D33]/60">
                  Conferences & NGO delegations
                </p>
              </div>

              <div className="rounded-sm border border-[#0F1D33]/12 bg-[#0F1D33] p-5 text-[#FAF9F6] shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#C99A49]">
                  <span>Property Status</span>
                  <ShieldCheck className="h-4 w-4 text-[#C99A49]" />
                </div>
                <p className="mt-2 font-display text-2xl font-semibold">
                  Mankon Desk Live
                </p>
                <p className="mt-1 text-xs text-[#FAF9F6]/70">
                  {HOTEL_INFO.shortAddress}
                </p>
              </div>
            </div>

            {toastMsg && (
              <div className="flex items-center gap-2 rounded-sm border border-[#0F6E56]/30 bg-[#0F6E56]/10 px-4 py-3 text-xs font-semibold text-[#0F6E56]">
                <CheckCircle2 className="h-4 w-4" />
                {toastMsg}
              </div>
            )}

            {errorMsg && (
              <div className="rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800">
                {errorMsg}
              </div>
            )}

            {/* Tabs */}
            <div className="flex items-center gap-2 border-b border-[#0F1D33]/15">
              <button
                type="button"
                onClick={() => setActiveTab("records")}
                className={`border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  activeTab === "records"
                    ? "border-[#0F6E56] text-[#0F1D33]"
                    : "border-transparent text-[#0F1D33]/55 hover:text-[#0F1D33]"
                }`}
              >
                Room Reservations ({records.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  activeTab === "inquiries"
                    ? "border-[#0F6E56] text-[#0F1D33]"
                    : "border-transparent text-[#0F1D33]/55 hover:text-[#0F1D33]"
                }`}
              >
                Conference & Group Inquiries ({inquiries.length})
              </button>
            </div>

            {/* Records Table */}
            {activeTab === "records" ? (
              <div className="overflow-x-auto rounded-sm border border-[#0F1D33]/12 bg-white shadow-sm">
                <table className="min-w-full divide-y divide-[#0F1D33]/10 text-left text-xs">
                  <thead className="bg-[#F3F0E8] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/75">
                    <tr>
                      <th className="px-4 py-3.5">Code</th>
                      <th className="px-4 py-3.5">Guest</th>
                      <th className="px-4 py-3.5">Room & Dates</th>
                      <th className="px-4 py-3.5">Total</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5">Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0F1D33]/10">
                    {records.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-4 py-10 text-center text-sm text-[#0F1D33]/55"
                        >
                          No reservations recorded yet.
                        </td>
                      </tr>
                    ) : (
                      records.map((rec) => (
                        <tr
                          key={rec.id ?? rec.booking_code}
                          className="hover:bg-[#FAF9F6]"
                        >
                          <td className="whitespace-nowrap px-4 py-4 font-mono font-bold text-[#0F1D33]">
                            {rec.booking_code}
                          </td>
                          <td className="px-4 py-4">
                            <p className="font-semibold text-[#0F1D33]">
                              {rec.customer_name}
                            </p>
                            <p className="text-[#0F1D33]/65">
                              {rec.customer_phone}
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            <p className="font-semibold text-[#0F1D33]">
                              {rec.selection_title}
                            </p>
                            <p className="mt-0.5 inline-flex items-center gap-1 text-[#0F1D33]/65">
                              <Calendar className="h-3 w-3 text-[#0F6E56]" />
                              {rec.scheduled_date}
                              {rec.end_date ? ` → ${rec.end_date}` : ""} ·{" "}
                              {rec.quantity_or_guests} guest
                              {rec.quantity_or_guests > 1 ? "s" : ""}
                            </p>
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 font-semibold text-[#0F6E56]">
                            {formatXaf(rec.total_xaf)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-4">
                            <span
                              className={`inline-block rounded-xs border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${getStatusBadgeClass(
                                rec.status
                              )}`}
                            >
                              {rec.status}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-4">
                            <select
                              aria-label={`Update status for ${rec.booking_code}`}
                              value={rec.status}
                              disabled={!rec.id || updatingId === rec.id}
                              onChange={(e) =>
                                void handleStatusUpdate(
                                  "record",
                                  rec.id,
                                  e.target.value
                                )
                              }
                              className="rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none disabled:opacity-50"
                            >
                              {RECORD_STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-sm border border-[#0F1D33]/12 bg-white shadow-sm">
                <table className="min-w-full divide-y divide-[#0F1D33]/10 text-left text-xs">
                  <thead className="bg-[#F3F0E8] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/75">
                    <tr>
                      <th className="px-4 py-3.5">Contact</th>
                      <th className="px-4 py-3.5">Topic & Message</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5">Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0F1D33]/10">
                    {inquiries.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-4 py-10 text-center text-sm text-[#0F1D33]/55"
                        >
                          No conference or group inquiries yet.
                        </td>
                      </tr>
                    ) : (
                      inquiries.map((inq) => (
                        <tr
                          key={inq.id ?? `${inq.sender_phone}-${inq.subject}`}
                          className="hover:bg-[#FAF9F6]"
                        >
                          <td className="px-4 py-4 align-top">
                            <p className="font-semibold text-[#0F1D33]">
                              {inq.sender_name}
                            </p>
                            <p className="text-[#0F1D33]/65">
                              {inq.sender_phone}
                            </p>
                            {inq.sender_email && (
                              <p className="text-[#0F1D33]/55">
                                {inq.sender_email}
                              </p>
                            )}
                          </td>
                          <td className="max-w-md px-4 py-4 align-top">
                            <p className="font-semibold text-[#0F1D33]">
                              {inq.subject}
                            </p>
                            <p className="mt-1 whitespace-pre-line text-[#0F1D33]/75">
                              {inq.message}
                            </p>
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 align-top">
                            <span
                              className={`inline-block rounded-xs border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${getStatusBadgeClass(
                                inq.status
                              )}`}
                            >
                              {inq.status}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 align-top">
                            <select
                              aria-label={`Update status for inquiry from ${inq.sender_name}`}
                              value={inq.status}
                              disabled={!inq.id || updatingId === inq.id}
                              onChange={(e) =>
                                void handleStatusUpdate(
                                  "inquiry",
                                  inq.id,
                                  e.target.value
                                )
                              }
                              className="rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none disabled:opacity-50"
                            >
                              {INQUIRY_STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
