"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { formatXaf, PHARMACY_INFO } from "@/lib/pharmacy-data";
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
  "in_progress",
  "checked_in",
  "completed",
  "delivered",
  "cancelled",
];

const INQUIRY_STATUS_OPTIONS: InquiryStatus[] = [
  "new",
  "read",
  "replied",
  "resolved",
  "archived",
];

function statusPillClasses(status: string): string {
  switch (status) {
    case "pending":
    case "new":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "confirmed":
    case "read":
    case "in_progress":
    case "checked_in":
      return "bg-emerald-50 text-[#064E3B] border-emerald-200";
    case "completed":
    case "delivered":
    case "replied":
    case "resolved":
      return "bg-[#064E3B] text-white border-[#064E3B]";
    case "cancelled":
    case "archived":
      return "bg-slate-100 text-slate-600 border-slate-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

export default function AdminDashboardClient() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<AdminDashboardResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<"records" | "inquiries">("records");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setAuthError(null);

    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const data = (await response.json()) as AdminDashboardResponse;
      if (!response.ok || !data.authorized) {
        setAuthError(data.error || "Invalid Staff Portal PIN.");
        setDashboard(null);
        setActivePin(null);
        return;
      }

      setDashboard(data);
      setActivePin(pinToUse);
    } catch {
      setAuthError("Unable to reach the pharmacy staff portal right now.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void fetchDashboard(pinInput);
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    nextStatus: string
  ) {
    if (!activePin || !id) return;
    setUpdatingId(id);
    setToast(null);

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
        setToast(data.error || "Could not update status.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        if (recordType === "record") {
          return {
            ...prev,
            records: (prev.records ?? []).map((r) =>
              r.id === id ? { ...r, status: nextStatus as StudioRecordStatus } : r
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

      setToast(`Status updated to "${nextStatus.replace("_", " ")}".`);
    } catch {
      setToast("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  const records = useMemo<StudioRecord[]>(
    () => dashboard?.records ?? [],
    [dashboard]
  );
  const inquiries = useMemo<BusinessInquiry[]>(
    () => dashboard?.inquiries ?? [],
    [dashboard]
  );

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return records;
    return records.filter(
      (r) =>
        r.booking_code.toLowerCase().includes(q) ||
        r.customer_name.toLowerCase().includes(q) ||
        r.customer_phone.toLowerCase().includes(q) ||
        r.selection_title.toLowerCase().includes(q)
    );
  }, [records, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return inquiries;
    return inquiries.filter(
      (i) =>
        i.sender_name.toLowerCase().includes(q) ||
        i.sender_phone.toLowerCase().includes(q) ||
        i.subject.toLowerCase().includes(q) ||
        i.message.toLowerCase().includes(q)
    );
  }, [inquiries, searchQuery]);

  const computedStats = useMemo(() => {
    const totalRecords = dashboard?.stats?.total_records ?? records.length;
    const pendingRecords =
      dashboard?.stats?.pending_records ??
      records.filter((r) => r.status === "pending").length;
    const confirmedRecords =
      dashboard?.stats?.confirmed_records ??
      records.filter((r) =>
        ["confirmed", "in_progress", "checked_in", "completed", "delivered"].includes(
          r.status
        )
      ).length;
    const totalRevenue =
      dashboard?.stats?.total_revenue_xaf ??
      records
        .filter((r) => r.status !== "cancelled")
        .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    const totalInquiries =
      dashboard?.stats?.total_inquiries ?? inquiries.length;
    const newInquiries =
      dashboard?.stats?.new_inquiries ??
      inquiries.filter((i) => i.status === "new").length;

    return {
      totalRecords,
      pendingRecords,
      confirmedRecords,
      totalRevenue,
      totalInquiries,
      newInquiries,
    };
  }, [dashboard, records, inquiries]);

  if (!dashboard || !activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#064E3B]/15 bg-white p-8 shadow-xl shadow-[#064E3B]/5">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-[#064E3B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Pharmacy
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-[#064E3B]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
              Staff Only
            </span>
          </div>

          <div className="mt-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#064E3B] text-[#C59B5F] shadow-sm">
              <KeyRound className="h-6 w-6" />
            </div>
            <h1 className="font-display mt-4 text-2xl font-bold text-[#064E3B]">
              City Chemist Staff Portal
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              {PHARMACY_INFO.shortAddress} · Manage prescription orders,
              wellness reservations, and stock inquiries.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="staff-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Pharmacy Staff PIN
              </label>
              <input
                id="staff-pin"
                type="password"
                inputMode="numeric"
                required
                placeholder="Enter 4-digit staff PIN"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-center text-lg font-bold tracking-[0.35em] text-[#064E3B] placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#059669] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                "Unlock Pharmacy Dashboard"
              )}
            </button>
          </form>

          <div className="mt-5 rounded-xl border border-[#C59B5F]/30 bg-[#FBF7F0] px-4 py-3 text-center text-xs text-[#8A652F]">
            Demo Staff PIN:{" "}
            <button
              type="button"
              onClick={() => setPinInput(PHARMACY_INFO.demoAdminPin)}
              className="font-bold underline decoration-[#C59B5F] underline-offset-2"
            >
              {PHARMACY_INFO.demoAdminPin}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Top Bar */}
      <header className="border-b border-[#064E3B]/10 bg-[#064E3B] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-[#C59B5F]/50">
              <span className="font-display text-lg font-bold text-[#C59B5F]">
                CC
              </span>
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-white">
                City Chemist Pharmacy — Staff Portal
              </h1>
              <p className="text-xs text-emerald-200/80">
                Commercial Avenue, Bamenda · Live Dispensing Operations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-emerald-100 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60"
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
                setActivePin(null);
                setPinInput("");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-emerald-100 transition hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Orders
            </p>
            <p className="font-display mt-2 text-3xl font-bold text-[#064E3B]">
              {computedStats.totalRecords}
            </p>
            <p className="mt-1 text-xs text-amber-700">
              {computedStats.pendingRecords} pending pharmacist review
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Confirmed / Active
            </p>
            <p className="font-display mt-2 text-3xl font-bold text-[#059669]">
              {computedStats.confirmedRecords}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Verified & dispensing orders
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Est. Order Value
            </p>
            <p className="font-display mt-2 text-2xl font-bold text-[#064E3B]">
              {formatXaf(computedStats.totalRevenue)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Excludes cancelled requests
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Stock & Insurance Inquiries
            </p>
            <p className="font-display mt-2 text-3xl font-bold text-[#064E3B]">
              {computedStats.totalInquiries}
            </p>
            <p className="mt-1 text-xs text-[#059669]">
              {computedStats.newInquiries} new unread messages
            </p>
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-[#064E3B]">
            <CheckCircle2 className="h-4 w-4 text-[#059669]" />
            {toast}
          </div>
        )}

        {/* Tabs & Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeTab === "records"
                  ? "bg-[#064E3B] text-white"
                  : "text-slate-600 hover:text-[#064E3B]"
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Prescription Orders ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeTab === "inquiries"
                  ? "bg-[#064E3B] text-white"
                  : "text-slate-600 hover:text-[#064E3B]"
              }`}
            >
              <Inbox className="h-4 w-4" />
              Stock & Insurance Inquiries ({inquiries.length})
            </button>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search code, patient, phone..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
            />
          </div>
        </div>

        {/* Table Content */}
        {activeTab === "records" ? (
          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {filteredRecords.length === 0 ? (
              <div className="p-12 text-center text-sm text-slate-500">
                No prescription or wellness orders match your filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3.5">Order Code</th>
                      <th className="px-5 py-3.5">Patient / Contact</th>
                      <th className="px-5 py-3.5">Selection & Notes</th>
                      <th className="px-5 py-3.5">Pickup Schedule</th>
                      <th className="px-5 py-3.5">Total</th>
                      <th className="px-5 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredRecords.map((rec) => {
                      const recId = rec.id ?? rec.booking_code;
                      return (
                        <tr key={recId} className="hover:bg-slate-50/70">
                          <td className="whitespace-nowrap px-5 py-4 font-bold text-[#064E3B]">
                            {rec.booking_code}
                          </td>
                          <td className="px-5 py-4">
                            <p className="font-semibold text-slate-900">
                              {rec.customer_name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {rec.customer_phone}
                            </p>
                          </td>
                          <td className="max-w-xs px-5 py-4">
                            <p className="font-medium text-slate-800">
                              {rec.selection_title}
                            </p>
                            {rec.notes && (
                              <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                                {rec.notes}
                              </p>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">
                            <p className="font-semibold text-slate-800">
                              {rec.scheduled_date}
                            </p>
                            <p>{rec.scheduled_time}</p>
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#059669]">
                            {formatXaf(rec.total_xaf)}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4">
                            <select
                              aria-label={`Update status for ${rec.booking_code}`}
                              value={rec.status}
                              disabled={!rec.id || updatingId === rec.id}
                              onChange={(e) => {
                                if (rec.id) {
                                  void handleStatusUpdate(
                                    "record",
                                    rec.id,
                                    e.target.value
                                  );
                                }
                              }}
                              className={`rounded-full border px-3 py-1.5 text-xs font-semibold capitalize focus:outline-none ${statusPillClasses(
                                rec.status
                              )}`}
                            >
                              {RECORD_STATUS_OPTIONS.map((statusOpt) => (
                                <option
                                  key={statusOpt}
                                  value={statusOpt}
                                  className="bg-white text-slate-900"
                                >
                                  {statusOpt.replace("_", " ")}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {filteredInquiries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
                No medication stock or insurance inquiries match your filter.
              </div>
            ) : (
              filteredInquiries.map((inq, index) => {
                const inqKey = inq.id ?? `${inq.sender_phone}-${index}`;
                return (
                  <div
                    key={inqKey}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#064E3B]">
                          {inq.subject}
                        </span>
                        <h3 className="mt-2 text-base font-bold text-slate-900">
                          {inq.sender_name}{" "}
                          <span className="font-normal text-slate-500">
                            · {inq.sender_phone}
                          </span>
                        </h3>
                        {inq.sender_email && (
                          <p className="text-xs text-slate-500">
                            {inq.sender_email}
                          </p>
                        )}
                      </div>

                      <select
                        aria-label={`Update inquiry status for ${inq.sender_name}`}
                        value={inq.status}
                        disabled={!inq.id || updatingId === inq.id}
                        onChange={(e) => {
                          if (inq.id) {
                            void handleStatusUpdate(
                              "inquiry",
                              inq.id,
                              e.target.value
                            );
                          }
                        }}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold capitalize focus:outline-none ${statusPillClasses(
                          inq.status
                        )}`}
                      >
                        {INQUIRY_STATUS_OPTIONS.map((statusOpt) => (
                          <option
                            key={statusOpt}
                            value={statusOpt}
                            className="bg-white text-slate-900"
                          >
                            {statusOpt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="mt-3 whitespace-pre-line rounded-xl bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-700">
                      {inq.message}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        )}
      </main>
    </div>
  );
}
