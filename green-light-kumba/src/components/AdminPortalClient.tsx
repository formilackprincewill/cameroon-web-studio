"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Eye,
  EyeOff,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import {
  BUSINESS_PROFILE,
  DIVISIONS,
  buildWhatsAppLink,
  formatXaf,
} from "@/lib/business";
import type {
  AdminDashboardStats,
  BusinessInquiryItem,
  StudioRecordItem,
} from "@/lib/types";
import { BrandMark } from "./BrandMark";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-[#F6ECDB] text-[#8A5A10] border-[#C99038]/40",
  confirmed: "bg-[#E8F3EE] text-[#0E6245] border-[#0E6245]/30",
  in_progress: "bg-sky-50 text-sky-800 border-sky-200",
  completed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  cancelled: "bg-red-50 text-red-700 border-red-200",
  new: "bg-[#F6ECDB] text-[#8A5A10] border-[#C99038]/40",
  replied: "bg-[#E8F3EE] text-[#0E6245] border-[#0E6245]/30",
  resolved: "bg-emerald-100 text-emerald-900 border-emerald-300",
};

const RECORD_ACTIONS = [
  {
    status: "confirmed",
    label: "Confirm",
    cls: "border-[#0E6245]/30 bg-[#E8F3EE] text-[#0E6245] hover:bg-[#0E6245] hover:text-white",
  },
  {
    status: "in_progress",
    label: "In Progress",
    cls: "border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-700 hover:text-white",
  },
  {
    status: "completed",
    label: "Complete",
    cls: "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-700 hover:text-white",
  },
  {
    status: "cancelled",
    label: "Cancel",
    cls: "border-red-200 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white",
  },
] as const;

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [records, setRecords] = useState<StudioRecordItem[]>([]);
  const [inquiries, setInquiries] = useState<BusinessInquiryItem[]>([]);
  const [stats, setStats] = useState<AdminDashboardStats>({
    totalRecords: 0,
    pendingCount: 0,
    activeCount: 0,
    completedCount: 0,
    pipelineXaf: 0,
    totalInquiries: 0,
    newInquiriesCount: 0,
  });

  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [divisionFilter, setDivisionFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  function showToast(type: "success" | "error", text: string) {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  }

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setAuthError(null);

    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setAuthError(data.error || "Invalid Operations PIN.");
        return false;
      }

      setRecords(Array.isArray(data.records) ? data.records : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      if (data.stats) {
        setStats(data.stats);
      }
      setAuthenticatedPin(pinToUse);
      return true;
    } catch {
      setAuthError("Unable to reach the Operations Portal API.");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleUpdateStatus(
    recordType: "record" | "inquiry",
    id: string | undefined,
    nextStatus: string
  ) {
    if (!authenticatedPin || !id) return;
    const key = `${recordType}:${id}:${nextStatus}`;
    setUpdatingKey(key);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          recordType,
          id,
          status: nextStatus,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast("error", data.error || "Failed to update status.");
        return;
      }

      showToast(
        "success",
        `Updated ${recordType === "record" ? "request" : "inquiry"} to "${nextStatus.replace("_", " ")}".`
      );
      await fetchDashboard(authenticatedPin);
    } catch {
      showToast("error", "Network error while updating status.");
    } finally {
      setUpdatingKey(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      const recDivision = rec.metadata?.division ?? "";
      if (divisionFilter !== "all" && recDivision !== divisionFilter) {
        return false;
      }
      if (
        statusFilter !== "all" &&
        (rec.status || "pending").toLowerCase() !== statusFilter
      ) {
        return false;
      }
      if (q) {
        const hay = [
          rec.booking_code,
          rec.customer_name,
          rec.customer_phone,
          rec.selection_title,
          recDivision,
          rec.notes ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [records, divisionFilter, statusFilter, searchQuery]);

  if (!authenticatedPin) {
    return (
      <div className="emerald-grid-pattern flex min-h-screen flex-col justify-between bg-[#0F241D] px-4 py-8 text-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <Link href="/" className="focus:outline-none">
            <BrandMark tone="dark" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Website
          </Link>
        </div>

        <main className="mx-auto my-12 w-full max-w-md">
          <div className="rounded-3xl border border-white/15 bg-white p-7 text-[#0F241D] shadow-2xl sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F3EE] text-[#0E6245]">
              <ShieldCheck className="h-6 w-6" />
            </div>

            <span className="mt-5 inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#C99038]">
              Agency Operations Portal
            </span>
            <h1 className="font-editorial mt-1.5 text-3xl font-semibold text-[#0F241D]">
              Green Light Desk Access
            </h1>
            <p className="mt-2 text-sm text-[#0F241D]/70">
              Enter your authorized St. Anthony Business Center Operations PIN
              to manage real estate viewings, rentals, events, sanitation jobs,
              and client inquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="ops-pin"
                  className="block text-xs font-semibold text-[#0F241D]/80"
                >
                  Operations PIN
                </label>
                <div className="relative mt-1.5">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E6245]" />
                  <input
                    id="ops-pin"
                    type={showPin ? "text" : "password"}
                    required
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Enter Operations PIN"
                    className="w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] py-3 pl-10 pr-11 font-mono text-sm font-semibold tracking-widest text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0F241D]/50 hover:text-[#0E6245]"
                    aria-label={showPin ? "Hide PIN" : "Show PIN"}
                  >
                    {showPin ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
                >
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0E6245] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0E6245]/20 transition hover:bg-[#0A4D36] disabled:opacity-65"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying PIN...
                  </>
                ) : (
                  "Unlock Operations Dashboard"
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#D8E4DF] bg-[#F7F9F8] px-4 py-3 text-xs">
              <span className="text-[#0F241D]/70">
                Demo PIN:{" "}
                <strong className="font-mono text-[#0E6245]">2370</strong>
              </span>
              <button
                type="button"
                onClick={() => setPin("2370")}
                className="font-semibold text-[#0E6245] hover:underline"
              >
                Fill Demo PIN
              </button>
            </div>
          </div>
        </main>

        <footer className="text-center text-xs text-[#E8F3EE]/55">
          {BUSINESS_PROFILE.name} · {BUSINESS_PROFILE.locationShort}
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9F8] text-[#0F241D]">
      {/* Top Operations Header */}
      <header className="sticky top-0 z-30 border-b border-[#D8E4DF] bg-[#0F241D] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <BrandMark tone="dark" compact />
            <span className="hidden rounded-full border border-[#C99038]/40 bg-[#C99038]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C99038] sm:inline-block">
              Agency Operations Portal
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Website
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C99038] px-3.5 py-2 text-xs font-bold text-[#0F241D] transition hover:bg-[#d8a148]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {toast && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium shadow-sm ${
              toast.type === "success"
                ? "border-[#0E6245]/30 bg-[#E8F3EE] text-[#0E6245]"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {toast.text}
          </div>
        )}

        {/* 4 Executive KPI Cards */}
        <section
          aria-label="Operations Key Performance Indicators"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="rounded-2xl border border-[#D8E4DF] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F241D]/55">
                Total Requests
              </span>
              <ClipboardList className="h-5 w-5 text-[#0E6245]" />
            </div>
            <div className="font-editorial mt-3 text-3xl font-bold text-[#0F241D]">
              {stats.totalRecords}
            </div>
            <p className="mt-1 text-xs font-medium text-[#C99038]">
              {stats.pendingCount} awaiting confirmation
            </p>
          </div>

          <div className="rounded-2xl border border-[#D8E4DF] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F241D]/55">
                Active &amp; Confirmed
              </span>
              <Briefcase className="h-5 w-5 text-[#0E6245]" />
            </div>
            <div className="font-editorial mt-3 text-3xl font-bold text-[#0E6245]">
              {stats.activeCount}
            </div>
            <p className="mt-1 text-xs text-[#0F241D]/60">
              {stats.completedCount} completed jobs
            </p>
          </div>

          <div className="rounded-2xl border border-[#D8E4DF] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F241D]/55">
                Active Pipeline (XAF)
              </span>
              <Wallet className="h-5 w-5 text-[#C99038]" />
            </div>
            <div className="font-editorial mt-3 text-2xl font-bold text-[#0F241D] sm:text-3xl">
              {formatXaf(stats.pipelineXaf)}
            </div>
            <p className="mt-1 text-xs text-[#0F241D]/60">
              Excludes cancelled bookings
            </p>
          </div>

          <div className="rounded-2xl border border-[#D8E4DF] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F241D]/55">
                Client Inquiries
              </span>
              <Inbox className="h-5 w-5 text-[#0E6245]" />
            </div>
            <div className="font-editorial mt-3 text-3xl font-bold text-[#0F241D]">
              {stats.totalInquiries}
            </div>
            <p className="mt-1 text-xs font-medium text-[#0E6245]">
              {stats.newInquiriesCount} new unread messages
            </p>
          </div>
        </section>

        {/* Workspace Switcher */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D8E4DF] pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
                activeTab === "records"
                  ? "bg-[#0F241D] text-white shadow-sm"
                  : "border border-[#D8E4DF] bg-white text-[#0F241D]/75 hover:border-[#0E6245]"
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Service Requests ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
                activeTab === "inquiries"
                  ? "bg-[#0F241D] text-white shadow-sm"
                  : "border border-[#D8E4DF] bg-white text-[#0F241D]/75 hover:border-[#0E6245]"
              }`}
            >
              <Inbox className="h-4 w-4" />
              Inquiries Inbox ({inquiries.length})
            </button>
          </div>
        </div>

        {activeTab === "records" ? (
          <section className="mt-6 space-y-5">
            {/* Filters Bar */}
            <div className="flex flex-col gap-4 rounded-2xl border border-[#D8E4DF] bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setDivisionFilter("all")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    divisionFilter === "all"
                      ? "bg-[#0E6245] text-white"
                      : "bg-[#F7F9F8] text-[#0F241D]/75 hover:bg-[#E8F3EE]"
                  }`}
                >
                  All Divisions
                </button>
                {DIVISIONS.map((div) => (
                  <button
                    key={div.id}
                    type="button"
                    onClick={() => setDivisionFilter(div.name)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      divisionFilter === div.name
                        ? "bg-[#0E6245] text-white"
                        : "bg-[#F7F9F8] text-[#0F241D]/75 hover:bg-[#E8F3EE]"
                    }`}
                  >
                    {div.shortName}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3 py-2 text-xs font-semibold text-[#0F241D] outline-none focus:border-[#0E6245]"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F241D]/45" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search code, client, service..."
                    className="w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] py-2 pl-9 pr-3 text-xs text-[#0F241D] outline-none focus:border-[#0E6245] focus:bg-white sm:w-56"
                  />
                </div>
              </div>
            </div>

            {/* Requests Table */}
            <div className="overflow-hidden rounded-3xl border border-[#D8E4DF] bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-left text-sm">
                  <thead className="border-b border-[#D8E4DF] bg-[#F7F9F8] text-[11px] font-bold uppercase tracking-wider text-[#0F241D]/60">
                    <tr>
                      <th className="px-5 py-3.5">Code &amp; Client</th>
                      <th className="px-5 py-3.5">Division &amp; Service</th>
                      <th className="px-5 py-3.5">Schedule</th>
                      <th className="px-5 py-3.5">Estimate</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">
                        1-Click Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8F3EE]">
                    {filteredRecords.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-12 text-center text-sm text-[#0F241D]/60"
                        >
                          No service requests match the current filter.
                        </td>
                      </tr>
                    ) : (
                      filteredRecords.map((rec) => {
                        const statusKey = (
                          rec.status || "pending"
                        ).toLowerCase();
                        const badgeCls =
                          STATUS_STYLES[statusKey] ?? STATUS_STYLES.pending;
                        return (
                          <tr
                            key={rec.id ?? rec.booking_code}
                            className="transition hover:bg-[#F7F9F8]/70"
                          >
                            <td className="px-5 py-4 align-top">
                              <div className="font-mono text-xs font-bold text-[#0E6245]">
                                {rec.booking_code}
                              </div>
                              <div className="mt-1 font-semibold text-[#0F241D]">
                                {rec.customer_name}
                              </div>
                              <a
                                href={buildWhatsAppLink(
                                  `Hello ${rec.customer_name}, this is Green Light Enterprise Kumba regarding your request ${rec.booking_code}.`
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#0F241D]/65 hover:text-[#0E6245]"
                              >
                                <MessageCircle className="h-3 w-3 text-[#0E6245]" />
                                {rec.customer_phone}
                              </a>
                            </td>

                            <td className="px-5 py-4 align-top">
                              <span className="inline-flex rounded-full bg-[#E8F3EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#0E6245]">
                                {rec.metadata?.division || rec.record_kind}
                              </span>
                              <div className="mt-1 max-w-xs font-medium text-[#0F241D]">
                                {rec.selection_title}
                              </div>
                              {rec.notes && (
                                <p className="mt-1 max-w-xs text-xs text-[#0F241D]/60">
                                  {rec.notes}
                                </p>
                              )}
                            </td>

                            <td className="px-5 py-4 align-top text-xs text-[#0F241D]/80">
                              <div className="font-semibold text-[#0F241D]">
                                {rec.scheduled_date || "—"}
                              </div>
                              {rec.end_date && (
                                <div className="text-[#0F241D]/60">
                                  to {rec.end_date}
                                </div>
                              )}
                              {rec.scheduled_time && (
                                <div className="mt-0.5 text-[#0F241D]/60">
                                  {rec.scheduled_time}
                                </div>
                              )}
                            </td>

                            <td className="px-5 py-4 align-top font-bold text-[#0F241D]">
                              {formatXaf(rec.total_xaf)}
                            </td>

                            <td className="px-5 py-4 align-top">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold capitalize ${badgeCls}`}
                              >
                                {statusKey.replace("_", " ")}
                              </span>
                            </td>

                            <td className="px-5 py-4 align-top">
                              <div className="flex flex-wrap justify-end gap-1.5">
                                {RECORD_ACTIONS.map((action) => {
                                  const isCurrent = statusKey === action.status;
                                  const key = `record:${rec.id}:${action.status}`;
                                  const isBusy = updatingKey === key;
                                  return (
                                    <button
                                      key={action.status}
                                      type="button"
                                      disabled={
                                        !rec.id || isCurrent || isBusy
                                      }
                                      onClick={() =>
                                        void handleUpdateStatus(
                                          "record",
                                          rec.id,
                                          action.status
                                        )
                                      }
                                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${action.cls}`}
                                    >
                                      {isBusy ? "..." : action.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : (
          /* Inquiries Inbox */
          <section className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-3xl border border-[#D8E4DF] bg-white p-12 text-center text-sm text-[#0F241D]/60">
                No client inquiries in the inbox yet.
              </div>
            ) : (
              inquiries.map((inq) => {
                const senderName =
                  inq.customer_name || inq.full_name || inq.name || "Client";
                const senderPhone = inq.customer_phone || inq.phone || "";
                const senderEmail = inq.customer_email || inq.email || "";
                const statusKey = (inq.status || "new").toLowerCase();
                const badgeCls =
                  STATUS_STYLES[statusKey] ?? STATUS_STYLES.new;

                return (
                  <article
                    key={inq.id}
                    className="rounded-2xl border border-[#D8E4DF] bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${badgeCls}`}
                          >
                            {statusKey}
                          </span>
                          <span className="text-xs font-semibold text-[#0E6245]">
                            {inq.subject || "General Inquiry"}
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-bold text-[#0F241D]">
                          {senderName}
                        </h3>
                        <p className="text-xs text-[#0F241D]/65">
                          {senderPhone}
                          {senderEmail ? ` · ${senderEmail}` : ""}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={
                            statusKey === "replied" ||
                            updatingKey === `inquiry:${inq.id}:replied`
                          }
                          onClick={() =>
                            void handleUpdateStatus("inquiry", inq.id, "replied")
                          }
                          className="rounded-lg border border-[#0E6245]/30 bg-[#E8F3EE] px-3 py-1.5 text-xs font-semibold text-[#0E6245] transition hover:bg-[#0E6245] hover:text-white disabled:opacity-40"
                        >
                          Mark Replied
                        </button>
                        <button
                          type="button"
                          disabled={
                            statusKey === "resolved" ||
                            updatingKey === `inquiry:${inq.id}:resolved`
                          }
                          onClick={() =>
                            void handleUpdateStatus(
                              "inquiry",
                              inq.id,
                              "resolved"
                            )
                          }
                          className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-700 hover:text-white disabled:opacity-40"
                        >
                          Resolve
                        </button>
                      </div>
                    </div>

                    <p className="mt-4 rounded-xl bg-[#F7F9F8] p-4 text-sm leading-relaxed text-[#0F241D]/85">
                      {inq.message}
                    </p>
                  </article>
                );
              })
            )}
          </section>
        )}
      </main>
    </div>
  );
}
