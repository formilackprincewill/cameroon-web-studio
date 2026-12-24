"use client";

import React, { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { CLINIC_INFO, formatXaf } from "@/lib/clinic-data";
import type { BusinessInquiry, StudioRecord } from "@/lib/types";
import { ClinicLogo } from "./ClinicLogo";
import { useLanguage } from "./LanguageContext";
import { LanguageToggle } from "./LanguageToggle";

export function AdminPortal() {
  const { lang, t } = useLanguage();

  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [records, setRecords] = useState<StudioRecord[]>([]);
  const [inquiries, setInquiries] = useState<BusinessInquiry[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);
  const [actionBanner, setActionBanner] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<"appointments" | "inquiries">("appointments");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchDashboard = useCallback(
    async (targetPin: string, isInitialLogin = false) => {
      if (isInitialLogin) {
        setAuthLoading(true);
        setAuthError(null);
      } else {
        setRefreshing(true);
      }

      try {
        const res = await fetch("/api/admin/dashboard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pin: targetPin }),
        });

        const payload = await res.json();
        if (!res.ok) {
          if (isInitialLogin) {
            setAuthError(t.admin.invalidPin);
          } else {
            setActionBanner(payload.error || t.admin.invalidPin);
          }
          return;
        }

        setAuthenticatedPin(targetPin);
        setRecords(Array.isArray(payload.records) ? payload.records : []);
        setInquiries(Array.isArray(payload.inquiries) ? payload.inquiries : []);
      } catch {
        if (isInitialLogin) {
          setAuthError(
            lang === "fr"
              ? "Connexion au serveur impossible. Vérifiez votre réseau."
              : "Unable to connect to the server. Please check your connection."
          );
        }
      } finally {
        setAuthLoading(false);
        setRefreshing(false);
      }
    },
    [lang, t.admin.invalidPin]
  );

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) return;
    void fetchDashboard(pin.trim(), true);
  };

  const handleStatusUpdate = async (
    recordType: "record" | "inquiry",
    id: string,
    nextStatus: string
  ) => {
    if (!authenticatedPin) return;
    const key = `${recordType}:${id}`;
    setUpdatingKey(key);
    setActionBanner(null);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: recordType,
          id,
          status: nextStatus,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setActionBanner(payload.error || "Update failed");
        return;
      }

      if (recordType === "record") {
        setRecords((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r))
        );
      } else {
        setInquiries((prev) =>
          prev.map((inq) => (inq.id === id ? { ...inq, status: nextStatus } : inq))
        );
      }
    } catch {
      setActionBanner(
        lang === "fr" ? "Erreur réseau lors de la mise à jour." : "Network error during update."
      );
    } finally {
      setUpdatingKey(null);
    }
  };

  const kpis = useMemo(() => {
    const totalAppointments = records.length;
    const pendingAppointments = records.filter((r) => r.status === "pending").length;
    const urgentCases = records.filter((r) => Boolean(r.metadata?.urgent)).length;
    const totalInquiries = inquiries.length;
    const newInquiries = inquiries.filter((i) => i.status === "new").length;
    return {
      totalAppointments,
      pendingAppointments,
      urgentCases,
      totalInquiries,
      newInquiries,
    };
  }, [records, inquiries]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        rec.booking_code,
        rec.customer_name,
        rec.customer_phone,
        rec.selection_title,
        rec.metadata?.department ?? "",
        rec.metadata?.insurance ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [records, statusFilter, searchQuery]);

  const statusBadgeClass = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-[#0E7C7B]/10 text-[#0E7C7B] border-[#0E7C7B]/20";
      case "in_progress":
        return "bg-sky-50 text-sky-800 border-sky-200";
      case "completed":
      case "replied":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "cancelled":
        return "bg-[#C83E3B]/10 text-[#C83E3B] border-[#C83E3B]/20";
      case "new":
        return "bg-amber-50 text-amber-800 border-amber-200";
      default:
        return "bg-amber-50 text-amber-800 border-amber-200";
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B2545]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#0B2545]/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="min-w-0">
              <ClinicLogo subtitle={t.admin.portalTitle} />
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <LanguageToggle compact />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B2545]/15 bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#0B2545] transition hover:bg-[#EBF4F8]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t.admin.backToSite}
            </Link>
            {authenticatedPin && (
              <>
                <button
                  type="button"
                  onClick={() => void fetchDashboard(authenticatedPin, false)}
                  disabled={refreshing}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0E7C7B]/30 bg-white px-3 py-1.5 text-xs font-bold text-[#0E7C7B] transition hover:bg-[#EBF4F8] cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
                  {t.admin.refresh}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthenticatedPin(null);
                    setPin("");
                    setRecords([]);
                    setInquiries([]);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2545] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#C83E3B] cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t.admin.logout}
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!authenticatedPin ? (
          /* PIN Gate */
          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-[#0B2545]/12 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2545] text-[#5EEAD4]">
              <KeyRound className="h-6 w-6" />
            </div>
            <h1 className="mt-5 font-serif-display text-2xl font-bold text-[#0B2545]">
              {t.admin.loginTitle}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t.admin.loginSubtitle}
            </p>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-[#0E7C7B]/25 bg-[#EBF4F8] px-4 py-2.5 text-xs">
              <span className="font-bold text-[#0B2545]">{t.admin.pinHint}</span>
              <button
                type="button"
                onClick={() => setPin(CLINIC_INFO.demoPin)}
                className="rounded-md bg-[#0E7C7B] px-2.5 py-1 font-bold text-white hover:bg-[#0A6160] cursor-pointer"
              >
                {t.admin.fillDemoPin}
              </button>
            </div>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                >
                  {t.admin.pinLabel}
                </label>
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-lg tracking-[0.35em] text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                />
              </div>

              {authError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#C83E3B]/30 bg-[#C83E3B]/10 px-4 py-3 text-xs font-semibold text-[#C83E3B]"
                >
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B2545] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#0E7C7B] disabled:opacity-60 cursor-pointer"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t.admin.verifying}
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4 text-[#5EEAD4]" />
                    {t.admin.loginBtn}
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="space-y-8">
            <div>
              <h1 className="font-serif-display text-2xl font-bold text-[#0B2545] sm:text-3xl">
                {t.admin.portalTitle}
              </h1>
              <p className="mt-1 text-sm text-slate-600">{t.admin.portalSubtitle}</p>
            </div>

            {/* 4 KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#0B2545]/10 bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.admin.kpis.totalAppointments}
                  </p>
                  <ClipboardList className="h-5 w-5 text-[#0E7C7B]" />
                </div>
                <p className="mt-3 font-serif-display text-3xl font-bold text-[#0B2545]">
                  {kpis.totalAppointments}
                </p>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.admin.kpis.pendingAppointments}
                  </p>
                  <Clock className="h-5 w-5 text-amber-600" />
                </div>
                <p className="mt-3 font-serif-display text-3xl font-bold text-amber-700">
                  {kpis.pendingAppointments}
                </p>
              </div>

              <div className="rounded-2xl border border-[#C83E3B]/25 bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.admin.kpis.urgentCases}
                  </p>
                  <AlertTriangle className="h-5 w-5 text-[#C83E3B]" />
                </div>
                <p className="mt-3 font-serif-display text-3xl font-bold text-[#C83E3B]">
                  {kpis.urgentCases}
                </p>
              </div>

              <div className="rounded-2xl border border-[#0B2545]/10 bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.admin.kpis.inquiries}
                  </p>
                  <Inbox className="h-5 w-5 text-[#0B2545]" />
                </div>
                <p className="mt-3 font-serif-display text-3xl font-bold text-[#0B2545]">
                  {kpis.totalInquiries}
                  {kpis.newInquiries > 0 && (
                    <span className="ml-2 rounded-full bg-[#0E7C7B]/10 px-2 py-0.5 font-sans text-xs font-bold text-[#0E7C7B]">
                      {kpis.newInquiries} {t.statuses.new}
                    </span>
                  )}
                </p>
              </div>
            </div>

            {actionBanner && (
              <div
                role="alert"
                className="rounded-xl border border-[#C83E3B]/30 bg-[#C83E3B]/10 px-4 py-3 text-sm font-medium text-[#C83E3B]"
              >
                {actionBanner}
              </div>
            )}

            {/* Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("appointments")}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition cursor-pointer ${
                    activeTab === "appointments"
                      ? "bg-[#0B2545] text-white"
                      : "bg-white text-slate-600 hover:bg-[#EBF4F8]"
                  }`}
                >
                  <CalendarClock className="h-4 w-4" />
                  {t.admin.tabs.appointments} ({records.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("inquiries")}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition cursor-pointer ${
                    activeTab === "inquiries"
                      ? "bg-[#0B2545] text-white"
                      : "bg-white text-slate-600 hover:bg-[#EBF4F8]"
                  }`}
                >
                  <Inbox className="h-4 w-4" />
                  {t.admin.tabs.inquiries} ({inquiries.length})
                </button>
              </div>

              {activeTab === "appointments" && (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.admin.searchPlaceholder}
                      className="w-64 rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none"
                  >
                    <option value="all">{t.admin.allStatuses}</option>
                    <option value="pending">{t.statuses.pending}</option>
                    <option value="confirmed">{t.statuses.confirmed}</option>
                    <option value="in_progress">{t.statuses.in_progress}</option>
                    <option value="completed">{t.statuses.completed}</option>
                    <option value="cancelled">{t.statuses.cancelled}</option>
                  </select>
                </div>
              )}
            </div>

            {activeTab === "appointments" ? (
              /* Appointments Table */
              <div className="overflow-hidden rounded-2xl border border-[#0B2545]/10 bg-white shadow-2xs">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                    <thead className="bg-[#EBF4F8] text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                      <tr>
                        <th className="px-4 py-3.5">{t.admin.tableHeaders.code}</th>
                        <th className="px-4 py-3.5">{t.admin.tableHeaders.patient}</th>
                        <th className="px-4 py-3.5">{t.admin.tableHeaders.clinical}</th>
                        <th className="px-4 py-3.5">{t.admin.tableHeaders.coverage}</th>
                        <th className="px-4 py-3.5">{t.admin.tableHeaders.status}</th>
                        <th className="px-4 py-3.5">{t.admin.tableHeaders.actions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredRecords.length === 0 ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-6 py-12 text-center text-sm text-slate-500"
                          >
                            {t.admin.emptyAppointments}
                          </td>
                        </tr>
                      ) : (
                        filteredRecords.map((rec) => {
                          const recId = rec.id ?? rec.booking_code;
                          const isBusy = updatingKey === `record:${recId}`;
                          const statusKey = rec.status as keyof typeof t.statuses;
                          const insurance =
                            rec.metadata?.insurance || "Paiement Direct";
                          const isUrgent = Boolean(rec.metadata?.urgent);

                          return (
                            <tr key={recId} className="hover:bg-slate-50/70">
                              <td className="px-4 py-4 align-top">
                                <p className="font-mono text-xs font-extrabold text-[#0B2545]">
                                  {rec.booking_code}
                                </p>
                                <p className="mt-1 font-medium text-slate-600">
                                  {rec.scheduled_date}
                                </p>
                                <p className="text-slate-500">{rec.scheduled_time}</p>
                              </td>

                              <td className="px-4 py-4 align-top">
                                <p className="font-bold text-[#0B2545]">
                                  {rec.customer_name}
                                </p>
                                <p className="mt-0.5 text-slate-600">
                                  {rec.customer_phone}
                                </p>
                                {rec.customer_email && (
                                  <p className="text-slate-400">{rec.customer_email}</p>
                                )}
                              </td>

                              <td className="px-4 py-4 align-top max-w-xs">
                                <p className="font-bold text-[#0B2545]">
                                  {rec.metadata?.department || rec.selection_title}
                                </p>
                                <p className="mt-0.5 text-slate-600">
                                  {rec.selection_title}
                                </p>
                                <p className="mt-1 font-bold text-[#0E7C7B]">
                                  {formatXaf(Number(rec.total_xaf || 0), lang)}
                                </p>
                                {rec.notes && (
                                  <p className="mt-1 rounded bg-slate-100 px-2 py-1 text-[11px] text-slate-600">
                                    {rec.notes}
                                  </p>
                                )}
                              </td>

                              <td className="px-4 py-4 align-top">
                                <div className="flex flex-col items-start gap-1.5">
                                  <span className="inline-flex items-center gap-1 rounded-md border border-[#0E7C7B]/25 bg-[#EBF4F8] px-2.5 py-0.5 text-[11px] font-bold text-[#0B2545]">
                                    <ShieldCheck className="h-3 w-3 text-[#0E7C7B]" />
                                    {insurance}
                                  </span>
                                  {isUrgent && (
                                    <span className="inline-flex items-center gap-1 rounded-md bg-[#C83E3B] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                                      <AlertTriangle className="h-3 w-3" />
                                      {t.admin.urgentBadge}
                                    </span>
                                  )}
                                </div>
                              </td>

                              <td className="px-4 py-4 align-top">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold ${statusBadgeClass(
                                    rec.status
                                  )}`}
                                >
                                  <CheckCircle2 className="h-3 w-3" />
                                  {t.statuses[statusKey] ?? rec.status}
                                </span>
                              </td>

                              <td className="px-4 py-4 align-top">
                                <div className="flex flex-wrap gap-1.5">
                                  <button
                                    type="button"
                                    disabled={isBusy || !rec.id}
                                    onClick={() =>
                                      rec.id &&
                                      void handleStatusUpdate("record", rec.id, "confirmed")
                                    }
                                    className="rounded-lg bg-[#0E7C7B] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#0A6160] disabled:opacity-50 cursor-pointer"
                                  >
                                    {t.admin.actions.confirm}
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusy || !rec.id}
                                    onClick={() =>
                                      rec.id &&
                                      void handleStatusUpdate("record", rec.id, "in_progress")
                                    }
                                    className="rounded-lg bg-sky-700 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-sky-800 disabled:opacity-50 cursor-pointer"
                                  >
                                    {t.admin.actions.inProgress}
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusy || !rec.id}
                                    onClick={() =>
                                      rec.id &&
                                      void handleStatusUpdate("record", rec.id, "completed")
                                    }
                                    className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
                                  >
                                    {t.admin.actions.complete}
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusy || !rec.id}
                                    onClick={() =>
                                      rec.id &&
                                      void handleStatusUpdate("record", rec.id, "cancelled")
                                    }
                                    className="rounded-lg border border-[#C83E3B]/30 bg-white px-2.5 py-1 text-[11px] font-bold text-[#C83E3B] transition hover:bg-[#C83E3B] hover:text-white disabled:opacity-50 cursor-pointer"
                                  >
                                    {t.admin.actions.cancel}
                                  </button>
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
            ) : (
              /* Inquiries Inbox */
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="rounded-2xl border border-[#0B2545]/10 bg-white px-6 py-12 text-center text-sm text-slate-500">
                    {t.admin.emptyInquiries}
                  </div>
                ) : (
                  inquiries.map((inq) => {
                    const isBusy = updatingKey === `inquiry:${inq.id}`;
                    const statusKey = inq.status as keyof typeof t.statuses;
                    return (
                      <article
                        key={inq.id}
                        className="rounded-2xl border border-[#0B2545]/10 bg-white p-5 shadow-2xs"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-[#EBF4F8] px-2.5 py-0.5 text-xs font-bold text-[#0B2545]">
                                {inq.subject}
                              </span>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${statusBadgeClass(
                                  inq.status
                                )}`}
                              >
                                {t.statuses[statusKey] ?? inq.status}
                              </span>
                            </div>
                            <h3 className="mt-2 font-serif-display text-base font-bold text-[#0B2545]">
                              {inq.customer_name}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                              <span className="inline-flex items-center gap-1">
                                <Phone className="h-3.5 w-3.5 text-[#0E7C7B]" />
                                {inq.customer_phone}
                              </span>
                              {inq.customer_email && (
                                <span className="inline-flex items-center gap-1">
                                  <Mail className="h-3.5 w-3.5 text-[#0E7C7B]" />
                                  {inq.customer_email}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleStatusUpdate("inquiry", inq.id, "read")
                              }
                              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-[#0B2545] hover:bg-[#EBF4F8] disabled:opacity-50 cursor-pointer"
                            >
                              {t.admin.actions.markRead}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleStatusUpdate("inquiry", inq.id, "replied")
                              }
                              className="rounded-lg bg-[#0E7C7B] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#0A6160] disabled:opacity-50 cursor-pointer"
                            >
                              {t.admin.actions.markReplied}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleStatusUpdate("inquiry", inq.id, "archived")
                              }
                              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200 disabled:opacity-50 cursor-pointer"
                            >
                              {t.admin.actions.archive}
                            </button>
                          </div>
                        </div>

                        <p className="mt-3 rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
                          {inq.message}
                        </p>
                      </article>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
