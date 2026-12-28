"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Clock,
  Inbox,
  Lock,
  Plus,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string;
}

interface AdminInquiry {
  id?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminRecord[];
  bookings?: AdminRecord[];
  inquiries?: AdminInquiry[];
  stats?: Record<string, number>;
}

const STATUS_OPTIONS = [
  "pending",
  "confirmed",
  "ready",
  "completed",
  "cancelled",
] as const;

function statusBadgeClass(status: string): string {
  switch (status.toLowerCase()) {
    case "confirmed":
      return "bg-[#E6F7F7] text-[#0E7490] border-[#99F6E4]";
    case "ready":
      return "bg-[#E8F3EC] text-[#0F5132] border-[#BBF7D0]";
    case "completed":
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "cancelled":
      return "bg-rose-50 text-rose-700 border-rose-200";
    default:
      return "bg-amber-50 text-amber-800 border-amber-200";
  }
}

export function AdminDashboard() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">("records");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(staffPin: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: staffPin }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Unable to unlock pharmacy dashboard.");
        return;
      }
      setAuthenticatedPin(staffPin);
      setDashboard(json.data ?? {});
    } catch {
      setError("Network error while connecting to the pharmacy server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleUnlock(e: FormEvent) {
    e.preventDefault();
    if (!pin.trim()) {
      setError("Please enter the staff PIN.");
      return;
    }
    await fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(referenceCode: string, nextStatus: string) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          reference_code: referenceCode,
          status: nextStatus,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setToast(json.error || "Could not update status.");
        return;
      }
      setToast(`Updated ${referenceCode} to "${nextStatus}".`);
      await fetchDashboard(authenticatedPin);
    } catch {
      setToast("Network error updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const records: AdminRecord[] =
    dashboard?.records ?? dashboard?.bookings ?? [];
  const inquiries: AdminInquiry[] = dashboard?.inquiries ?? [];

  const filteredRecords =
    statusFilter === "all"
      ? records
      : records.filter((r) => r.status?.toLowerCase() === statusFilter);

  const pendingCount = records.filter(
    (r) => r.status?.toLowerCase() === "pending"
  ).length;
  const readyCount = records.filter((r) =>
    ["confirmed", "ready"].includes(r.status?.toLowerCase() ?? "")
  ).length;
  const completedCount = records.filter(
    (r) => r.status?.toLowerCase() === "completed"
  ).length;

  return (
    <div className="min-h-screen bg-[#F9FBF9] text-[#111827]">
      <header className="border-b border-[#DCE5DF] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F5132] text-white">
              <Plus className="h-5 w-5 stroke-[2.75]" />
            </div>
            <div>
              <h1 className="font-serif-editorial text-lg font-semibold text-[#111827]">
                {BUSINESS_NAME} · Staff Portal
              </h1>
              <p className="text-xs text-[#4B5563]">
                Dispensing Queue &amp; Institutional Inquiries
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#DCE5DF] bg-[#F9FBF9] px-4 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#0F5132] hover:text-[#0F5132]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Pharmacy
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!authenticatedPin ? (
          <div className="mx-auto max-w-md rounded-2xl border border-[#DCE5DF] bg-white p-8 shadow-sm">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F3EC] text-[#0F5132]">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="font-serif-editorial text-2xl font-semibold text-[#111827]">
              Pharmacist Staff Sign-In
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Enter your dispensing desk PIN to manage prescription reserves,
              consultation bookings, and clinic stock inquiries.
            </p>

            <form onSubmit={handleUnlock} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="staff-pin"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                >
                  Staff PIN
                </label>
                <input
                  id="staff-pin"
                  type="password"
                  inputMode="numeric"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN (Demo: 2370)"
                  className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-[#F9FBF9] px-4 py-3 text-base tracking-[0.2em] text-[#111827] outline-none transition focus:border-[#0F5132] focus:bg-white focus:ring-2 focus:ring-[#0F5132]/15"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F5132] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0A3B24] disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4" />
                {loading ? "Verifying PIN..." : "Unlock Staff Dashboard"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setPin("2370");
                  void fetchDashboard("2370");
                }}
                className="w-full rounded-xl border border-[#DCE5DF] bg-[#F9FBF9] px-4 py-2.5 text-xs font-semibold text-[#0F5132] transition hover:bg-[#E8F3EC]"
              >
                Quick Demo Access (PIN: 2370)
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-3 py-1 text-xs font-semibold text-[#0F5132]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Dispensing Desk Active
                </span>
                <h2 className="font-serif-editorial mt-2 text-3xl font-semibold text-[#111827]">
                  Live Pharmacy Operations
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => void fetchDashboard(authenticatedPin)}
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5DF] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] transition hover:border-[#0F5132]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  Refresh Queue
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthenticatedPin(null);
                    setDashboard(null);
                    setPin("");
                  }}
                  className="rounded-xl border border-[#DCE5DF] bg-[#F9FBF9] px-4 py-2.5 text-xs font-semibold text-[#4B5563] hover:text-[#111827]"
                >
                  Lock Portal
                </button>
              </div>
            </div>

            {toast && (
              <div className="flex items-center gap-2 rounded-xl border border-[#BBF7D0] bg-[#E8F3EC] px-4 py-3 text-sm font-medium text-[#0F5132]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {toast}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#DCE5DF] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                  Total Requests
                </p>
                <p className="font-serif-editorial mt-2 text-3xl font-semibold text-[#111827]">
                  {records.length}
                </p>
              </div>
              <div className="rounded-2xl border border-[#DCE5DF] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                  Pending Review
                </p>
                <p className="font-serif-editorial mt-2 text-3xl font-semibold text-[#111827]">
                  {pendingCount}
                </p>
              </div>
              <div className="rounded-2xl border border-[#DCE5DF] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0EA5A4]">
                  Confirmed / Ready
                </p>
                <p className="font-serif-editorial mt-2 text-3xl font-semibold text-[#111827]">
                  {readyCount}
                </p>
              </div>
              <div className="rounded-2xl border border-[#DCE5DF] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5132]">
                  Completed / Inquiries
                </p>
                <p className="font-serif-editorial mt-2 text-3xl font-semibold text-[#111827]">
                  {completedCount} / {inquiries.length}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE5DF] pb-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("records")}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeTab === "records"
                      ? "bg-[#0F5132] text-white"
                      : "bg-white text-[#4B5563] border border-[#DCE5DF] hover:text-[#111827]"
                  }`}
                >
                  <ClipboardList className="h-4 w-4" />
                  Refills &amp; Consultations ({records.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("inquiries")}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeTab === "inquiries"
                      ? "bg-[#0F5132] text-white"
                      : "bg-white text-[#4B5563] border border-[#DCE5DF] hover:text-[#111827]"
                  }`}
                >
                  <Inbox className="h-4 w-4" />
                  Stock &amp; Clinic Inquiries ({inquiries.length})
                </button>
              </div>

              {activeTab === "records" && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {["all", ...STATUS_OPTIONS].map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition ${
                        statusFilter === status
                          ? "bg-[#111827] text-white"
                          : "bg-white text-[#4B5563] border border-[#DCE5DF] hover:border-[#0F5132]"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {activeTab === "records" ? (
              filteredRecords.length === 0 ? (
                <div className="rounded-2xl border border-[#DCE5DF] bg-white p-10 text-center text-sm text-[#4B5563]">
                  No pharmacy records match this filter yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredRecords.map((rec) => (
                    <div
                      key={rec.reference_code}
                      className="rounded-2xl border border-[#DCE5DF] bg-white p-5 shadow-2xs"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-sm font-bold text-[#0F5132]">
                              {rec.reference_code}
                            </span>
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${statusBadgeClass(
                                rec.status || "pending"
                              )}`}
                            >
                              {rec.status || "pending"}
                            </span>
                            <span className="rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-xs font-medium capitalize text-[#374151]">
                              {rec.record_kind}
                            </span>
                          </div>
                          <h3 className="text-base font-semibold text-[#111827]">
                            {rec.customer_name} ·{" "}
                            <span className="font-normal text-[#4B5563]">
                              {rec.customer_phone}
                            </span>
                          </h3>
                          {rec.summary && (
                            <p className="text-sm text-[#374151]">
                              {rec.summary}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#4B5563]">
                            {rec.scheduled_date && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5 text-[#0EA5A4]" />
                                {rec.scheduled_date}
                                {rec.scheduled_time
                                  ? ` · ${rec.scheduled_time}`
                                  : ""}
                              </span>
                            )}
                            {typeof rec.total_xaf === "number" &&
                              rec.total_xaf > 0 && (
                                <span className="font-semibold text-[#111827]">
                                  Guide Total: {formatXaf(rec.total_xaf)}
                                </span>
                              )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          {STATUS_OPTIONS.map((st) => (
                            <button
                              key={st}
                              type="button"
                              disabled={
                                updatingCode === rec.reference_code ||
                                rec.status?.toLowerCase() === st
                              }
                              onClick={() =>
                                void handleStatusUpdate(rec.reference_code, st)
                              }
                              className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold capitalize transition ${
                                rec.status?.toLowerCase() === st
                                  ? "border-[#0F5132] bg-[#0F5132] text-white"
                                  : "border-[#DCE5DF] bg-[#F9FBF9] text-[#374151] hover:border-[#0F5132] hover:text-[#0F5132] disabled:opacity-50"
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#DCE5DF] bg-white p-10 text-center text-sm text-[#4B5563]">
                No stock or institutional supply inquiries yet.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {inquiries.map((inq, idx) => (
                  <div
                    key={inq.id ?? `${inq.customer_phone}-${idx}`}
                    className="rounded-2xl border border-[#DCE5DF] bg-white p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-[#111827]">
                          {inq.customer_name}
                        </h3>
                        <p className="text-xs font-medium text-[#0F5132]">
                          {inq.customer_phone}
                          {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                        </p>
                      </div>
                      {inq.created_at && (
                        <span className="text-[11px] text-[#6B7280]">
                          {new Date(inq.created_at).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 rounded-xl bg-[#F9FBF9] p-3.5 text-sm leading-relaxed text-[#374151]">
                      {inq.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
