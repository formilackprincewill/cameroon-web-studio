"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Inbox,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  Wallet,
  XCircle,
} from "lucide-react";
import { BUSINESS_INFO, formatXaf, type Locale } from "@/lib/catalog";
import { getCopy } from "@/lib/i18n";

interface AdminRecord {
  id?: string | number;
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  selection_title: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  status: "pending" | "confirmed" | "completed" | "cancelled" | string;
  notes?: string | null;
  metadata?: { urgent?: boolean; preferred_language?: string } | null;
  created_at?: string;
}

interface AdminInquiry {
  id?: string | number;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  subject: string;
  message: string;
  status?: string;
  created_at?: string;
}

interface DashboardStats {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  estimatedRevenueXaf: number;
}

type StatusFilter = "all" | "pending" | "confirmed" | "completed" | "cancelled";

export default function AdminPortalClient() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [pin, setPin] = useState("");
  const [unlockedPin, setUnlockedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
    estimatedRevenueXaf: 0,
  });

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);

  const t = getCopy(locale);

  async function loadDashboard(pinToUse: string) {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        records?: AdminRecord[];
        inquiries?: AdminInquiry[];
        stats?: DashboardStats;
      };

      if (!res.ok || !payload.ok) {
        setAuthError(t.admin.invalidPin);
        return;
      }

      setUnlockedPin(pinToUse);
      setRecords(payload.records ?? []);
      setInquiries(payload.inquiries ?? []);
      if (payload.stats) {
        setStats(payload.stats);
      }
    } catch {
      setAuthError(
        locale === "fr"
          ? "Erreur de connexion au serveur."
          : "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleUnlockSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await loadDashboard(pin);
  }

  async function handleStatusChange(
    record: AdminRecord,
    nextStatus: "confirmed" | "completed" | "cancelled"
  ) {
    if (!unlockedPin) return;
    const key = `${record.booking_code}-${nextStatus}`;
    setUpdatingKey(key);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: unlockedPin,
          record_id: record.id,
          booking_code: record.booking_code,
          status: nextStatus,
        }),
      });

      if (res.ok) {
        await loadDashboard(unlockedPin);
      }
    } finally {
      setUpdatingKey(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.booking_code?.toLowerCase().includes(q) ||
        r.customer_name?.toLowerCase().includes(q) ||
        r.customer_phone?.toLowerCase().includes(q) ||
        r.selection_title?.toLowerCase().includes(q)
      );
    });
  }, [records, statusFilter, searchQuery]);

  function badgeClass(status: string) {
    switch (status) {
      case "confirmed":
        return "bg-[#115E67]/12 text-[#115E67] border-[#115E67]/25";
      case "completed":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "cancelled":
        return "bg-rose-50 text-rose-800 border-rose-200";
      default:
        return "bg-[#F5EFE2] text-[#8E6D33] border-[#B89352]/40";
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFBF9] text-[#151E28]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#151E28]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#151E28]/15 px-3 py-1.5 text-xs font-semibold text-[#151E28] transition hover:bg-[#F2F4F0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t.admin.backHome}
            </Link>
            <div className="hidden sm:block">
              <p className="font-display text-lg font-semibold leading-none text-[#151E28]">
                {BUSINESS_INFO.name}
              </p>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#115E67]">
                {t.admin.badge}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center rounded-full border border-[#151E28]/15 bg-[#FAFBF9] p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLocale("fr")}
                className={`rounded-full px-2.5 py-1 ${
                  locale === "fr" ? "bg-[#151E28] text-white" : "text-[#151E28]/70"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-full px-2.5 py-1 ${
                  locale === "en" ? "bg-[#151E28] text-white" : "text-[#151E28]/70"
                }`}
              >
                EN
              </button>
            </div>

            {unlockedPin && (
              <>
                <button
                  type="button"
                  onClick={() => void loadDashboard(unlockedPin)}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#151E28]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#151E28] hover:bg-[#F2F4F0]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                  {t.admin.refreshBtn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUnlockedPin(null);
                    setPin("");
                    setRecords([]);
                    setInquiries([]);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#151E28] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#115E67]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t.admin.logoutBtn}
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!unlockedPin ? (
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-[#151E28]/10 bg-white p-8 shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#151E28] text-[#E7D4AF]">
              <Lock className="h-6 w-6" />
            </div>

            <h1 className="font-display mt-5 text-center text-3xl font-semibold text-[#151E28]">
              {t.admin.pinTitle}
            </h1>
            <p className="mt-2 text-center text-sm text-[#151E28]/65">{t.admin.pinDesc}</p>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setPin(BUSINESS_INFO.demoPin)}
                className="rounded-full border border-[#B89352]/40 bg-[#F5EFE2] px-3.5 py-1 text-xs font-semibold text-[#8E6D33] transition hover:bg-[#115E67] hover:text-white hover:border-[#115E67]"
              >
                {t.admin.pinDemo}
              </button>
            </div>

            <form onSubmit={handleUnlockSubmit} className="mt-6 space-y-4">
              {authError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-center text-xs font-medium text-rose-800">
                  {authError}
                </div>
              )}

              <input
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder={t.admin.pinPlaceholder}
                className="w-full rounded-xl border border-[#151E28]/15 bg-[#FAFBF9] px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-[#151E28] outline-none focus:border-[#115E67] focus:bg-white"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#115E67] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0C474E] disabled:opacity-60"
              >
                {loading ? t.admin.unlockingBtn : t.admin.unlockBtn}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Title */}
            <div>
              <h1 className="font-display text-3xl font-semibold text-[#151E28] sm:text-4xl">
                {t.admin.title}
              </h1>
              <p className="mt-1 text-sm text-[#151E28]/65">{t.admin.subtitle}</p>
            </div>

            {/* 4 KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#151E28]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold text-[#151E28]/60">
                  <span>{t.admin.kpis.total}</span>
                  <Calendar className="h-4 w-4 text-[#115E67]" />
                </div>
                <p className="font-display mt-3 text-4xl font-semibold text-[#151E28]">
                  {stats.total}
                </p>
              </div>

              <div className="rounded-2xl border border-[#B89352]/35 bg-[#F5EFE2]/45 p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold text-[#8E6D33]">
                  <span>{t.admin.kpis.pending}</span>
                  <Clock className="h-4 w-4 text-[#B89352]" />
                </div>
                <p className="font-display mt-3 text-4xl font-semibold text-[#151E28]">
                  {stats.pending}
                </p>
              </div>

              <div className="rounded-2xl border border-[#115E67]/25 bg-[#115E67]/6 p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold text-[#115E67]">
                  <span>{t.admin.kpis.confirmed}</span>
                  <CheckCircle2 className="h-4 w-4 text-[#115E67]" />
                </div>
                <p className="font-display mt-3 text-4xl font-semibold text-[#151E28]">
                  {stats.confirmed}
                </p>
              </div>

              <div className="rounded-2xl border border-[#151E28]/10 bg-[#151E28] p-5 text-white shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold text-[#E7D4AF]">
                  <span>{t.admin.kpis.revenue}</span>
                  <Wallet className="h-4 w-4 text-[#E7D4AF]" />
                </div>
                <p className="font-display mt-3 text-3xl font-semibold text-white">
                  {formatXaf(stats.estimatedRevenueXaf, locale)}
                </p>
              </div>
            </div>

            {/* Appointments Table */}
            <section className="rounded-3xl border border-[#151E28]/10 bg-white p-6 shadow-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-[#151E28]/10 pb-5 lg:flex-row lg:items-center">
                <h2 className="font-display text-2xl font-semibold text-[#151E28]">
                  {t.admin.tableTitle}
                </h2>

                <div className="flex flex-wrap items-center gap-2">
                  {(["all", "pending", "confirmed", "completed", "cancelled"] as StatusFilter[]).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setStatusFilter(tab)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          statusFilter === tab
                            ? "bg-[#151E28] text-white"
                            : "bg-[#F2F4F0] text-[#151E28]/75 hover:bg-[#151E28]/10"
                        }`}
                      >
                        {t.admin.tabs[tab]}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-full border border-[#151E28]/15 bg-[#FAFBF9] px-4 py-2 max-w-md">
                <Search className="h-4 w-4 text-[#151E28]/45" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.admin.searchPlaceholder}
                  className="w-full bg-transparent text-xs text-[#151E28] outline-none"
                />
              </div>

              {filteredRecords.length === 0 ? (
                <p className="py-12 text-center text-sm text-[#151E28]/55">
                  {t.admin.emptyRecords}
                </p>
              ) : (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#151E28]/10 text-[11px] uppercase tracking-wider text-[#151E28]/55">
                        <th className="py-3 pr-4">Code</th>
                        <th className="py-3 pr-4">{t.tracker.fields.patient}</th>
                        <th className="py-3 pr-4">{t.tracker.fields.treatment}</th>
                        <th className="py-3 pr-4">{t.tracker.fields.schedule}</th>
                        <th className="py-3 pr-4">{t.tracker.fields.tariff}</th>
                        <th className="py-3 pr-4">Statut</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#151E28]/8">
                      {filteredRecords.map((rec) => {
                        const isUrgent = Boolean(rec.metadata?.urgent);
                        const phoneClean = (rec.customer_phone || "").replace(/[^\d]/g, "");
                        return (
                          <tr key={rec.booking_code} className="hover:bg-[#FAFBF9]">
                            <td className="py-4 pr-4 font-mono text-xs font-bold text-[#151E28]">
                              {rec.booking_code}
                              {isUrgent && (
                                <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 font-sans text-[10px] font-semibold text-rose-800">
                                  <AlertTriangle className="h-2.5 w-2.5" />
                                  {t.admin.urgentTag}
                                </span>
                              )}
                            </td>
                            <td className="py-4 pr-4">
                              <p className="font-semibold text-[#151E28]">{rec.customer_name}</p>
                              <div className="mt-0.5 flex items-center gap-2 text-xs text-[#151E28]/60">
                                <span>{rec.customer_phone}</span>
                                {phoneClean.length >= 8 && (
                                  <a
                                    href={`https://wa.me/${phoneClean}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#115E67] hover:underline"
                                    title="WhatsApp"
                                  >
                                    <MessageCircle className="h-3.5 w-3.5" />
                                  </a>
                                )}
                              </div>
                            </td>
                            <td className="py-4 pr-4">
                              <p className="max-w-xs font-medium text-[#151E28]">
                                {rec.selection_title}
                              </p>
                              {rec.notes && (
                                <p className="mt-0.5 max-w-xs truncate text-xs text-[#151E28]/55">
                                  {rec.notes}
                                </p>
                              )}
                            </td>
                            <td className="py-4 pr-4 text-xs font-medium text-[#151E28]">
                              {rec.scheduled_date}
                              <br />
                              <span className="text-[#115E67]">{rec.scheduled_time}</span>
                            </td>
                            <td className="py-4 pr-4 text-xs font-semibold text-[#151E28]">
                              {formatXaf(Number(rec.total_xaf || 0), locale)}
                            </td>
                            <td className="py-4 pr-4">
                              <span
                                className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass(
                                  rec.status
                                )}`}
                              >
                                {rec.status}
                              </span>
                            </td>
                            <td className="py-4 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={
                                    rec.status === "confirmed" ||
                                    updatingKey === `${rec.booking_code}-confirmed`
                                  }
                                  onClick={() => void handleStatusChange(rec, "confirmed")}
                                  className="inline-flex items-center gap-1 rounded-full bg-[#115E67] px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-[#0C474E] disabled:opacity-35"
                                >
                                  <Check className="h-3 w-3" />
                                  {t.admin.actions.confirm}
                                </button>
                                <button
                                  type="button"
                                  disabled={
                                    rec.status === "completed" ||
                                    updatingKey === `${rec.booking_code}-completed`
                                  }
                                  onClick={() => void handleStatusChange(rec, "completed")}
                                  className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-600 hover:text-white disabled:opacity-35"
                                >
                                  {t.admin.actions.complete}
                                </button>
                                <button
                                  type="button"
                                  disabled={
                                    rec.status === "cancelled" ||
                                    updatingKey === `${rec.booking_code}-cancelled`
                                  }
                                  onClick={() => void handleStatusChange(rec, "cancelled")}
                                  className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 transition hover:bg-rose-600 hover:text-white disabled:opacity-35"
                                >
                                  <XCircle className="h-3 w-3" />
                                  {t.admin.actions.cancel}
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

            {/* Inquiries Inbox */}
            <section className="rounded-3xl border border-[#151E28]/10 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 border-b border-[#151E28]/10 pb-4">
                <Inbox className="h-5 w-5 text-[#B89352]" />
                <h2 className="font-display text-2xl font-semibold text-[#151E28]">
                  {t.admin.inquiriesTitle}
                </h2>
                <span className="rounded-full bg-[#F2F4F0] px-2.5 py-0.5 text-xs font-semibold text-[#151E28]">
                  {inquiries.length}
                </span>
              </div>

              {inquiries.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#151E28]/55">
                  {t.admin.emptyInquiries}
                </p>
              ) : (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {inquiries.map((inq, idx) => (
                    <div
                      key={inq.id ?? idx}
                      className="rounded-2xl border border-[#151E28]/10 bg-[#FAFBF9] p-5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-[#151E28]">{inq.subject}</p>
                          <p className="mt-0.5 text-xs text-[#151E28]/65">
                            {inq.customer_name} · {inq.customer_phone}
                            {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#115E67]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#115E67]">
                          {inq.status || "new"}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#151E28]/80">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
