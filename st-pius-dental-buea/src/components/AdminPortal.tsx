"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Inbox,
  Lock,
  LogOut,
  Phone,
  RefreshCw,
  Stethoscope,
  Wallet,
  XCircle,
  ClipboardList,
} from "lucide-react";
import { CLINIC_INFO, formatXaf } from "@/lib/clinic-data";

interface AdminRecord {
  id: string;
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  selection_title: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  status: string;
  notes?: string | null;
  metadata?: { patient_type?: string } | null;
  created_at?: string;
}

interface AdminInquiry {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  subject: string;
  message: string;
  status: string;
  created_at?: string;
}

function badgeClasses(status: string): string {
  switch (status.toLowerCase()) {
    case "confirmed":
      return "bg-teal-50 text-[#0F766E] border-teal-200";
    case "completed":
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "cancelled":
      return "bg-rose-50 text-rose-700 border-rose-200";
    default:
      return "bg-amber-50 text-amber-800 border-amber-200";
  }
}

export default function AdminPortal() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"appointments" | "inquiries">(
    "appointments"
  );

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
        setError(json.error ?? "Authentication failed.");
        return;
      }
      setActivePin(pinToUse);
      setRecords(Array.isArray(json.records) ? json.records : []);
      setInquiries(Array.isArray(json.inquiries) ? json.inquiries : []);
    } catch {
      setError("Network error while connecting to the clinic dashboard.");
    } finally {
      setLoading(false);
    }
  }

  async function handlePinSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    recordId: string,
    nextStatus: "confirmed" | "completed" | "cancelled"
  ) {
    if (!activePin) return;
    setUpdatingId(recordId);
    setError(null);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_id: recordId,
          status: nextStatus,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error ?? "Failed to update appointment status.");
        return;
      }
      setRecords((prev) =>
        prev.map((rec) =>
          rec.id === recordId ? { ...rec, status: nextStatus } : rec
        )
      );
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  const kpis = useMemo(() => {
    const total = records.length;
    const pending = records.filter((r) => r.status === "pending").length;
    const confirmedOrDone = records.filter(
      (r) => r.status === "confirmed" || r.status === "completed"
    ).length;
    const revenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    return { total, pending, confirmedOrDone, revenue };
  }, [records]);

  const filteredRecords = useMemo(() => {
    if (statusFilter === "all") return records;
    return records.filter((r) => r.status === statusFilter);
  }, [records, statusFilter]);

  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0E2439] px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white p-8 text-[#0E2439] shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E2439] text-[#D4AB6A]">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-[#0E2439]">
                St. Pius Clinic Portal
              </h1>
              <p className="text-xs text-slate-500">
                Authorized Reception &amp; Dental Staff Only
              </p>
            </div>
          </div>

          <form onSubmit={handlePinSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="clinic-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Clinic Access PIN
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="clinic-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-3 pl-10 pr-4 text-sm tracking-widest text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Demo PIN:{" "}
                <button
                  type="button"
                  onClick={() => setPin("2370")}
                  className="font-mono font-semibold text-[#0F766E] underline"
                >
                  2370
                </button>
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0E2439] disabled:opacity-60"
            >
              {loading ? "Verifying PIN..." : "Unlock Clinic Portal"}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-100 pt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0E2439]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to {CLINIC_INFO.name} Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0E2439]">
      {/* Portal Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-[#0E2439] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F766E] text-white">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold leading-tight">
                St. Pius Dental Clinic — Portal
              </h1>
              <p className="text-[11px] text-slate-300">
                Mayor&apos;s Street, Molyko, Buea
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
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
                setPin("");
                setRecords([]);
                setInquiries([]);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        {/* 4 KPI Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total Appointments
              </span>
              <ClipboardList className="h-5 w-5 text-[#0E2439]" />
            </div>
            <p className="mt-3 font-editorial text-3xl font-semibold text-[#0E2439]">
              {kpis.total}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              All logged patient bookings
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Pending Review
              </span>
              <Clock className="h-5 w-5 text-amber-600" />
            </div>
            <p className="mt-3 font-editorial text-3xl font-semibold text-amber-700">
              {kpis.pending}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Awaiting reception confirmation
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Confirmed &amp; Completed
              </span>
              <CalendarCheck className="h-5 w-5 text-[#0F766E]" />
            </div>
            <p className="mt-3 font-editorial text-3xl font-semibold text-[#0F766E]">
              {kpis.confirmedOrDone}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Active &amp; completed visits
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Indicative Revenue
              </span>
              <Wallet className="h-5 w-5 text-[#B98A42]" />
            </div>
            <p className="mt-3 font-editorial text-2xl font-semibold text-[#0E2439]">
              {formatXaf(kpis.revenue)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Excluding cancelled bookings
            </p>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("appointments")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === "appointments"
                  ? "bg-[#0E2439] text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              <CalendarCheck className="h-4 w-4" />
              Appointments ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === "inquiries"
                  ? "bg-[#0E2439] text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Inbox className="h-4 w-4" />
              Inquiries Inbox ({inquiries.length})
            </button>
          </div>

          {activeTab === "appointments" && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {["all", "pending", "confirmed", "completed", "cancelled"].map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-lg px-3 py-1.5 font-semibold capitalize transition ${
                      statusFilter === st
                        ? "bg-[#0F766E] text-white"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        {/* Appointments Table */}
        {activeTab === "appointments" && (
          <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            {filteredRecords.length === 0 ? (
              <div className="p-12 text-center text-sm text-slate-500">
                No appointments found for this filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3.5">Ref &amp; Patient</th>
                      <th className="px-4 py-3.5">Clinical Service</th>
                      <th className="px-4 py-3.5">Schedule</th>
                      <th className="px-4 py-3.5">Fee (XAF)</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5 text-right">Quick Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredRecords.map((rec) => {
                      const busy = updatingId === rec.id;
                      return (
                        <tr key={rec.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-4 align-top">
                            <span className="font-mono text-xs font-bold text-[#0F766E]">
                              {rec.booking_code}
                            </span>
                            <p className="mt-0.5 font-semibold text-[#0E2439]">
                              {rec.customer_name}
                            </p>
                            <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500">
                              <Phone className="h-3 w-3" />
                              {rec.customer_phone}
                            </p>
                            {rec.metadata?.patient_type && (
                              <span className="mt-1 block text-[11px] text-slate-400">
                                {rec.metadata.patient_type}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-4 align-top">
                            <p className="font-medium text-[#0E2439]">
                              {rec.selection_title}
                            </p>
                            {rec.notes && (
                              <p className="mt-1 max-w-xs text-xs text-slate-500">
                                Note: {rec.notes}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-4 align-top text-xs text-slate-700">
                            <p className="font-semibold">{rec.scheduled_date}</p>
                            <p className="text-slate-500">
                              {rec.scheduled_time}
                            </p>
                          </td>
                          <td className="px-4 py-4 align-top font-semibold text-[#0E2439]">
                            {formatXaf(Number(rec.total_xaf) || 0)}
                          </td>
                          <td className="px-4 py-4 align-top">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${badgeClasses(
                                rec.status
                              )}`}
                            >
                              {rec.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 align-top text-right">
                            <div className="inline-flex flex-wrap justify-end gap-1.5">
                              <button
                                type="button"
                                disabled={busy || rec.status === "confirmed"}
                                onClick={() =>
                                  handleStatusUpdate(rec.id, "confirmed")
                                }
                                className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0E2439] disabled:opacity-40"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Confirm
                              </button>
                              <button
                                type="button"
                                disabled={busy || rec.status === "completed"}
                                onClick={() =>
                                  handleStatusUpdate(rec.id, "completed")
                                }
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-40"
                              >
                                Completed
                              </button>
                              <button
                                type="button"
                                disabled={busy || rec.status === "cancelled"}
                                onClick={() =>
                                  handleStatusUpdate(rec.id, "cancelled")
                                }
                                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-40"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                Cancelled
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* Inquiries Inbox */}
        {activeTab === "inquiries" && (
          <section className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
                No patient inquiries in the inbox yet.
              </div>
            ) : (
              inquiries.map((inq) => (
                <article
                  key={inq.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-editorial text-lg font-semibold text-[#0E2439]">
                        {inq.subject}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500">
                        From{" "}
                        <strong className="text-[#0E2439]">
                          {inq.customer_name}
                        </strong>{" "}
                        · {inq.customer_phone}
                        {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                      </p>
                    </div>
                    <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold capitalize text-[#0F766E]">
                      {inq.status || "new"}
                    </span>
                  </div>
                  <p className="mt-3 rounded-xl bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700">
                    {inq.message}
                  </p>
                </article>
              ))
            )}
          </section>
        )}
      </main>
    </div>
  );
}
