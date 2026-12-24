"use client";

import React, { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  RefreshCw,
  LogOut,
  Users,
  Clock,
  TrendingUp,
  Mail,
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
} from "lucide-react";
import {
  formatXaf,
  type BillingCycle,
  type EnrollmentStatus,
} from "@/lib/catalog";
import { CYCLE_LABELS, STATUS_LABELS } from "@/lib/i18n";
import { useLanguage } from "./LanguageContext";

interface AdminEnrollment {
  id: string;
  booking_code: string;
  member_name: string;
  member_phone: string;
  member_email?: string | null;
  plan_tier: string;
  billing_cycle: BillingCycle;
  start_date: string;
  fitness_goal?: string | null;
  total_xaf: number;
  preferred_language?: string;
  notes?: string | null;
  status: EnrollmentStatus | string;
  created_at?: string;
}

interface AdminInquiry {
  id: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject: string;
  message: string;
  status: string;
  created_at?: string;
}

const STATUS_BADGE: Record<string, string> = {
  pending: "border-amber-500/45 bg-amber-500/15 text-amber-300",
  confirmed: "border-sky-500/45 bg-sky-500/15 text-sky-300",
  active: "border-emerald-500/45 bg-emerald-500/15 text-emerald-300",
  completed: "border-[#D4A44A]/50 bg-[#D4A44A]/15 text-[#E8C57B]",
  cancelled: "border-rose-500/45 bg-rose-500/15 text-rose-300",
  new: "border-[#D4A44A]/50 bg-[#D4A44A]/15 text-[#E8C57B]",
  read: "border-sky-500/45 bg-sky-500/15 text-sky-300",
  replied: "border-emerald-500/45 bg-emerald-500/15 text-emerald-300",
  archived: "border-[#262A32] bg-[#1B1E24] text-[#A5ACB8]",
};

export function AdminClient() {
  const { lang, setLang, t } = useLanguage();

  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [enrollments, setEnrollments] = useState<AdminEnrollment[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [activeTab, setActiveTab] = useState<"enrollments" | "inquiries">(
    "enrollments"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const fetchDashboard = useCallback(
    async (pinToUse: string) => {
      setAuthLoading(true);
      setAuthError(null);
      try {
        const res = await fetch("/api/admin/dashboard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pin: pinToUse }),
        });
        const data = await res.json();
        if (!res.ok || !data?.ok) {
          setAuthError(data?.error || t.admin.invalidPin);
          return false;
        }
        setEnrollments(
          Array.isArray(data.enrollments)
            ? (data.enrollments as AdminEnrollment[])
            : []
        );
        setInquiries(
          Array.isArray(data.inquiries)
            ? (data.inquiries as AdminInquiry[])
            : []
        );
        setActivePin(pinToUse);
        return true;
      } catch {
        setAuthError(t.admin.invalidPin);
        return false;
      } finally {
        setAuthLoading(false);
      }
    },
    [t.admin.invalidPin]
  );

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) return;
    await fetchDashboard(pinInput.trim());
  };

  const handleStatusUpdate = async (
    recordType: "booking" | "inquiry",
    id: string,
    nextStatus: string
  ) => {
    if (!activePin) return;
    setUpdatingId(id);
    setToast(null);
    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: nextStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setToast({
          type: "error",
          text: data?.error || t.admin.updateError,
        });
        return;
      }

      if (recordType === "booking") {
        setEnrollments((prev) =>
          prev.map((row) =>
            row.id === id ? { ...row, status: nextStatus } : row
          )
        );
      } else {
        setInquiries((prev) =>
          prev.map((row) =>
            row.id === id ? { ...row, status: nextStatus } : row
          )
        );
      }

      setToast({ type: "success", text: t.admin.updateSuccess });
      window.setTimeout(() => setToast(null), 3000);
    } catch {
      setToast({ type: "error", text: t.admin.updateError });
    } finally {
      setUpdatingId(null);
    }
  };

  const kpis = useMemo(() => {
    const projectedRevenueXaf = enrollments
      .filter((e) => e.status !== "cancelled")
      .reduce((sum, e) => sum + (Number(e.total_xaf) || 0), 0);
    const pendingCount = enrollments.filter(
      (e) => e.status === "pending"
    ).length;
    const confirmedActiveCount = enrollments.filter(
      (e) => e.status === "confirmed" || e.status === "active"
    ).length;
    return {
      projectedRevenueXaf,
      pendingCount,
      confirmedActiveCount,
      inquiriesCount: inquiries.length,
    };
  }, [enrollments, inquiries]);

  const filteredEnrollments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrollments.filter((item) => {
      const matchStatus =
        statusFilter === "all" || item.status === statusFilter;
      const matchQuery =
        !q ||
        (item.booking_code ?? "").toLowerCase().includes(q) ||
        (item.member_name ?? "").toLowerCase().includes(q) ||
        (item.member_phone ?? "").toLowerCase().includes(q) ||
        (item.plan_tier ?? "").toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [enrollments, statusFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F6F7F9]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#262A32] bg-[#0B0C0E]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4A44A]/50 bg-[#14161A]">
              <ShieldCheck className="h-5 w-5 text-[#D4A44A]" />
            </div>
            <div>
              <div className="font-display text-base font-bold uppercase tracking-wider text-[#F6F7F9] sm:text-lg">
                Mega Gym <span className="text-[#D4A44A]">Fitness</span> · Admin
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-[#A5ACB8]">
                B&apos;ssadi Galleries, Bonamoussadi
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* FR | EN Switcher */}
            <div className="flex items-center rounded-full border border-[#262A32] bg-[#14161A] p-0.5">
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase transition ${
                  lang === "fr"
                    ? "bg-[#D4A44A] text-[#0B0C0E]"
                    : "text-[#A5ACB8]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase transition ${
                  lang === "en"
                    ? "bg-[#D4A44A] text-[#0B0C0E]"
                    : "text-[#A5ACB8]"
                }`}
              >
                EN
              </button>
            </div>

            {activePin && (
              <>
                <button
                  type="button"
                  onClick={() => void fetchDashboard(activePin)}
                  disabled={authLoading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#262A32] bg-[#14161A] px-3 py-1.5 text-xs font-semibold text-[#C8CDD6] hover:border-[#D4A44A]/60 hover:text-[#F6F7F9]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 text-[#D4A44A] ${
                      authLoading ? "animate-spin" : ""
                    }`}
                  />
                  <span className="hidden sm:inline">{t.admin.refresh}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePin(null);
                    setPinInput("");
                    setEnrollments([]);
                    setInquiries([]);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.admin.logout}</span>
                </button>
              </>
            )}

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#262A32] bg-[#14161A] px-3.5 py-1.5 text-xs font-semibold text-[#C8CDD6] hover:border-[#D4A44A] hover:text-[#F6F7F9]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.admin.backToSite}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!activePin ? (
          /* PIN Gate */
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-[#D4A44A]/40 bg-gradient-to-b from-[#16191F] to-[#111317] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4A44A]/45 bg-[#D4A44A]/12 text-[#D4A44A]">
              <Lock className="h-6 w-6" />
            </div>
            <div className="mt-5 text-center">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#D4A44A]">
                {t.admin.eyebrow}
              </div>
              <h1 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-[#F6F7F9]">
                {t.admin.pinTitle}
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-[#A5ACB8] sm:text-sm">
                {t.admin.pinSubtitle}
              </p>
            </div>

            <form onSubmit={handleUnlock} className="mt-6 space-y-4">
              <input
                type="password"
                inputMode="numeric"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder={t.admin.pinPlaceholder}
                aria-label={t.admin.pinPlaceholder}
                className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3.5 text-center font-display text-2xl tracking-[0.35em] text-[#F6F7F9] placeholder:font-sans placeholder:text-sm placeholder:tracking-normal placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
              />

              <div className="flex items-center justify-between rounded-xl border border-[#D4A44A]/25 bg-[#D4A44A]/8 px-3.5 py-2 text-xs text-[#E8C57B]">
                <span>{t.admin.pinDemoHint}</span>
                <button
                  type="button"
                  onClick={() => setPinInput("2370")}
                  className="font-bold underline hover:text-[#F6F7F9]"
                >
                  2370
                </button>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4A44A] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B0C0E] transition hover:bg-[#E8C57B] disabled:opacity-60"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.admin.unlocking}</span>
                  </>
                ) : (
                  <span>{t.admin.unlockBtn}</span>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Unlocked Club Manager Dashboard */
          <div className="space-y-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A44A]">
                {t.admin.eyebrow}
              </div>
              <h1 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-[#F6F7F9] sm:text-4xl">
                {t.admin.title}
              </h1>
              <p className="mt-1 text-sm text-[#A5ACB8]">{t.admin.subtitle}</p>
            </div>

            {toast && (
              <div
                role="status"
                className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm ${
                  toast.type === "success"
                    ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-200"
                    : "border-rose-500/40 bg-rose-500/12 text-rose-200"
                }`}
              >
                {toast.type === "success" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-rose-400" />
                )}
                <span>{toast.text}</span>
              </div>
            )}

            {/* 4 KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="club-card rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A5ACB8]">
                    {t.admin.kpiRevenue}
                  </span>
                  <TrendingUp className="h-4 w-4 text-[#D4A44A]" />
                </div>
                <div className="mt-3 font-display text-3xl font-bold text-[#D4A44A] tabular-nums">
                  {formatXaf(kpis.projectedRevenueXaf, lang)}
                </div>
              </div>

              <div className="club-card rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A5ACB8]">
                    {t.admin.kpiPending}
                  </span>
                  <Clock className="h-4 w-4 text-amber-400" />
                </div>
                <div className="mt-3 font-display text-3xl font-bold text-[#F6F7F9] tabular-nums">
                  {kpis.pendingCount}
                </div>
              </div>

              <div className="club-card rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A5ACB8]">
                    {t.admin.kpiActive}
                  </span>
                  <Users className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="mt-3 font-display text-3xl font-bold text-[#F6F7F9] tabular-nums">
                  {kpis.confirmedActiveCount}
                </div>
              </div>

              <div className="club-card rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A5ACB8]">
                    {t.admin.kpiInquiries}
                  </span>
                  <Mail className="h-4 w-4 text-sky-400" />
                </div>
                <div className="mt-3 font-display text-3xl font-bold text-[#F6F7F9] tabular-nums">
                  {kpis.inquiriesCount}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262A32] pb-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("enrollments")}
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                    activeTab === "enrollments"
                      ? "bg-[#D4A44A] text-[#0B0C0E]"
                      : "border border-[#262A32] bg-[#14161A] text-[#C8CDD6] hover:text-[#F6F7F9]"
                  }`}
                >
                  {t.admin.tabEnrollments} ({enrollments.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("inquiries")}
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                    activeTab === "inquiries"
                      ? "bg-[#D4A44A] text-[#0B0C0E]"
                      : "border border-[#262A32] bg-[#14161A] text-[#C8CDD6] hover:text-[#F6F7F9]"
                  }`}
                >
                  {t.admin.tabInquiries} ({inquiries.length})
                </button>
              </div>
            </div>

            {activeTab === "enrollments" ? (
              <div className="space-y-4">
                {/* Filter & Search Bar */}
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        "all",
                        "pending",
                        "confirmed",
                        "active",
                        "completed",
                        "cancelled",
                      ] as const
                    ).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
                          statusFilter === st
                            ? "bg-[#D4A44A] text-[#0B0C0E]"
                            : "border border-[#262A32] bg-[#14161A] text-[#A5ACB8] hover:text-[#F6F7F9]"
                        }`}
                      >
                        {st === "all"
                          ? t.admin.filterAll
                          : STATUS_LABELS[st]?.[lang] ?? st}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full md:w-72">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A5ACB8]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.admin.searchPlaceholder}
                      className="w-full rounded-xl border border-[#262A32] bg-[#14161A] py-2.5 pl-10 pr-3.5 text-xs text-[#F6F7F9] placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Enrollments Table */}
                <div className="overflow-hidden rounded-2xl border border-[#262A32] bg-[#14161A]">
                  {filteredEnrollments.length === 0 ? (
                    <div className="p-10 text-center text-sm text-[#A5ACB8]">
                      {t.admin.noEnrollments}
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[920px] text-left text-xs">
                        <thead className="border-b border-[#262A32] bg-[#0F1115] text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5ACB8]">
                          <tr>
                            <th className="px-4 py-3.5">{t.admin.colCode}</th>
                            <th className="px-4 py-3.5">{t.admin.colMember}</th>
                            <th className="px-4 py-3.5">{t.admin.colPlan}</th>
                            <th className="px-4 py-3.5">{t.admin.colStart}</th>
                            <th className="px-4 py-3.5">{t.admin.colAmount}</th>
                            <th className="px-4 py-3.5">{t.admin.colStatus}</th>
                            <th className="px-4 py-3.5 text-right">
                              {t.admin.colActions}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#262A32]/70">
                          {filteredEnrollments.map((row) => {
                            const busy = updatingId === row.id;
                            const badge =
                              STATUS_BADGE[row.status] ??
                              "border-[#262A32] bg-[#1B1E24] text-[#C8CDD6]";
                            return (
                              <tr
                                key={row.id}
                                className="transition hover:bg-[#1B1E24]/50"
                              >
                                <td className="px-4 py-4 font-display text-sm font-bold tracking-wider text-[#D4A44A]">
                                  {row.booking_code}
                                </td>
                                <td className="px-4 py-4">
                                  <div className="font-semibold text-[#F6F7F9]">
                                    {row.member_name}
                                  </div>
                                  <div className="mt-0.5 text-[11px] text-[#A5ACB8]">
                                    {row.member_phone}
                                    {row.member_email
                                      ? ` · ${row.member_email}`
                                      : ""}
                                  </div>
                                  {row.fitness_goal && (
                                    <div className="mt-1 inline-block rounded bg-[#262A32] px-2 py-0.5 text-[10px] text-[#E2E6ED]">
                                      {row.fitness_goal}
                                    </div>
                                  )}
                                </td>
                                <td className="max-w-[260px] px-4 py-4">
                                  <div className="font-medium text-[#E2E6ED]">
                                    {row.plan_tier}
                                  </div>
                                  <span className="mt-1 inline-block rounded-full border border-[#D4A44A]/35 bg-[#D4A44A]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#E8C57B]">
                                    {CYCLE_LABELS[row.billing_cycle]?.[lang] ??
                                      row.billing_cycle}
                                  </span>
                                </td>
                                <td className="px-4 py-4 font-medium text-[#C8CDD6] tabular-nums">
                                  {row.start_date}
                                </td>
                                <td className="px-4 py-4 font-display text-sm font-bold text-[#F6F7F9] tabular-nums">
                                  {formatXaf(Number(row.total_xaf) || 0, lang)}
                                </td>
                                <td className="px-4 py-4">
                                  <span
                                    className={`inline-block rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${badge}`}
                                  >
                                    {STATUS_LABELS[row.status]?.[lang] ??
                                      row.status}
                                  </span>
                                </td>
                                <td className="px-4 py-4 text-right">
                                  <div className="inline-flex flex-wrap justify-end gap-1.5">
                                    {(
                                      [
                                        {
                                          status: "confirmed",
                                          label: t.admin.actionConfirm,
                                          cls: "border-sky-500/40 text-sky-300 hover:bg-sky-500/20",
                                        },
                                        {
                                          status: "active",
                                          label: t.admin.actionActivate,
                                          cls: "border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20",
                                        },
                                        {
                                          status: "completed",
                                          label: t.admin.actionComplete,
                                          cls: "border-[#D4A44A]/45 text-[#E8C57B] hover:bg-[#D4A44A]/20",
                                        },
                                        {
                                          status: "cancelled",
                                          label: t.admin.actionCancel,
                                          cls: "border-rose-500/40 text-rose-300 hover:bg-rose-500/20",
                                        },
                                      ] as const
                                    ).map((btn) => (
                                      <button
                                        key={btn.status}
                                        type="button"
                                        disabled={
                                          busy || row.status === btn.status
                                        }
                                        onClick={() =>
                                          void handleStatusUpdate(
                                            "booking",
                                            row.id,
                                            btn.status
                                          )
                                        }
                                        className={`rounded-lg border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition disabled:cursor-not-allowed disabled:opacity-35 ${btn.cls}`}
                                      >
                                        {btn.label}
                                      </button>
                                    ))}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Inquiries Inbox */
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="rounded-2xl border border-[#262A32] bg-[#14161A] p-10 text-center text-sm text-[#A5ACB8]">
                    {t.admin.noInquiries}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {inquiries.map((inq) => {
                      const busy = updatingId === inq.id;
                      const badge =
                        STATUS_BADGE[inq.status] ??
                        "border-[#262A32] bg-[#1B1E24] text-[#C8CDD6]";
                      return (
                        <div
                          key={inq.id}
                          className="club-card flex flex-col justify-between rounded-2xl p-5"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#F6F7F9]">
                                  {inq.subject}
                                </h3>
                                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#A5ACB8]">
                                  <span className="font-semibold text-[#D5DAE2]">
                                    {inq.sender_name}
                                  </span>
                                  <span>·</span>
                                  <span className="inline-flex items-center gap-1">
                                    <Phone className="h-3 w-3 text-[#D4A44A]" />
                                    {inq.sender_phone}
                                  </span>
                                  {inq.sender_email && (
                                    <>
                                      <span>·</span>
                                      <span>{inq.sender_email}</span>
                                    </>
                                  )}
                                </div>
                              </div>
                              <span
                                className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badge}`}
                              >
                                {STATUS_LABELS[inq.status]?.[lang] ?? inq.status}
                              </span>
                            </div>
                            <p className="mt-4 whitespace-pre-line rounded-xl border border-[#262A32] bg-[#0B0C0E] p-3.5 text-xs leading-relaxed text-[#D5DAE2]">
                              {inq.message}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap justify-end gap-2">
                            {(
                              [
                                {
                                  status: "read",
                                  label: t.admin.actionMarkRead,
                                },
                                {
                                  status: "replied",
                                  label: t.admin.actionMarkReplied,
                                },
                                {
                                  status: "archived",
                                  label: t.admin.actionArchive,
                                },
                              ] as const
                            ).map((act) => (
                              <button
                                key={act.status}
                                type="button"
                                disabled={busy || inq.status === act.status}
                                onClick={() =>
                                  void handleStatusUpdate(
                                    "inquiry",
                                    inq.id,
                                    act.status
                                  )
                                }
                                className="rounded-lg border border-[#262A32] bg-[#1B1E24] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#C8CDD6] transition hover:border-[#D4A44A] hover:text-[#D4A44A] disabled:opacity-35"
                              >
                                {act.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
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
