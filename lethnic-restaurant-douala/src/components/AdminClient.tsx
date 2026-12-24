"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import {
  BUSINESS_PROFILE,
  formatXaf,
  type RecordKind,
  type RecordStatus,
} from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

interface AdminRecord {
  id: string;
  reference_code: string;
  record_kind: RecordKind;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  item_title: string;
  scheduled_date: string;
  scheduled_time: string;
  quantity: number;
  total_xaf: number;
  status: RecordStatus;
  notes?: string | null;
  created_at?: string;
}

interface AdminInquiry {
  id: string;
  full_name: string;
  phone: string;
  email?: string | null;
  subject: string;
  message: string;
  created_at?: string;
}

const STATUS_ACTIONS: readonly RecordStatus[] = [
  "confirmed",
  "completed",
  "cancelled",
  "pending",
];

function badgeClass(status: string): string {
  switch (status) {
    case "confirmed":
      return "bg-[#1F3B2C]/15 text-[#1F3B2C] border-[#1F3B2C]/30";
    case "completed":
      return "bg-emerald-900/15 text-emerald-900 border-emerald-900/25";
    case "cancelled":
      return "bg-red-900/10 text-red-800 border-red-800/25";
    default:
      return "bg-[#C27238]/15 text-[#9E5927] border-[#C27238]/35";
  }
}

export function AdminClient() {
  const { lang, setLang } = useLanguage();
  const t = getDictionary(lang);

  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [filterKind, setFilterKind] = useState<"all" | RecordKind>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadDashboard = async (pinCode: string) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinCode }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setAuthError(t.admin.invalidPin);
        setActivePin(null);
      } else {
        setActivePin(pinCode);
        setRecords(Array.isArray(json.records) ? json.records : []);
        setInquiries(Array.isArray(json.inquiries) ? json.inquiries : []);
      }
    } catch {
      setAuthError(t.admin.invalidPin);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) return;
    await loadDashboard(pin.trim());
  };

  const handleStatusUpdate = async (id: string, nextStatus: RecordStatus) => {
    if (!activePin) return;
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          id,
          status: nextStatus,
        }),
      });
      if (res.ok) {
        setRecords((prev) =>
          prev.map((rec) =>
            rec.id === id ? { ...rec, status: nextStatus } : rec
          )
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const kpis = useMemo(() => {
    const total = records.length;
    const tables = records.filter((r) => r.record_kind === "table").length;
    const orders = records.filter((r) => r.record_kind === "order").length;
    const revenue = records
      .filter((r) => r.status === "confirmed" || r.status === "completed")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
    return { total, tables, orders, revenue };
  }, [records]);

  const filteredRecords = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return records.filter((rec) => {
      if (filterKind !== "all" && rec.record_kind !== filterKind) return false;
      if (!q) return true;
      return (
        rec.reference_code?.toLowerCase().includes(q) ||
        rec.customer_name?.toLowerCase().includes(q) ||
        rec.customer_phone?.toLowerCase().includes(q) ||
        rec.item_title?.toLowerCase().includes(q)
      );
    });
  }, [records, filterKind, searchTerm]);

  return (
    <div className="min-h-screen bg-[#FAF7F1] text-[#181311]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#181311]/10 bg-[#181311] text-[#FAF7F1]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F1]/20 px-3 py-1.5 text-xs font-medium text-[#FAF7F1]/85 transition hover:border-[#C27238] hover:text-[#FAF7F1]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t.admin.backHome}
            </Link>
            <div className="hidden sm:block">
              <p className="font-serif text-lg font-semibold leading-none text-[#FAF7F1]">
                {t.admin.title}
              </p>
              <p className="mt-0.5 text-[11px] text-[#E7B183]">
                {BUSINESS_PROFILE.shortAddress}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center rounded-full border border-[#FAF7F1]/20 bg-[#FAF7F1]/10 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "fr"
                    ? "bg-[#C27238] text-[#FAF7F1]"
                    : "text-[#FAF7F1]/70"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "en"
                    ? "bg-[#C27238] text-[#FAF7F1]"
                    : "text-[#FAF7F1]/70"
                }`}
              >
                EN
              </button>
            </div>

            {activePin && (
              <>
                <button
                  type="button"
                  onClick={() => void loadDashboard(activePin)}
                  disabled={authLoading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F1]/20 px-3 py-1.5 text-xs font-semibold text-[#FAF7F1] transition hover:border-[#C27238]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${authLoading ? "animate-spin" : ""}`}
                  />
                  <span className="hidden sm:inline">{t.admin.refresh}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePin(null);
                    setPin("");
                    setRecords([]);
                    setInquiries([]);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C27238] px-3.5 py-1.5 text-xs font-semibold text-[#FAF7F1] transition hover:bg-[#9E5927]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.admin.logout}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {!activePin ? (
        <main className="mx-auto flex max-w-md flex-col justify-center px-4 py-20 sm:px-6">
          <div className="rounded-3xl border border-[#181311]/10 bg-white p-8 shadow-xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1F3B2C]/15 text-[#1F3B2C]">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-center font-serif text-3xl font-semibold text-[#181311]">
              {t.admin.pinTitle}
            </h1>
            <p className="mt-2 text-center text-sm text-[#4A3E38]">
              {t.admin.pinSubtitle}
            </p>
            <p className="mt-3 rounded-full bg-[#F3ECE0] py-1.5 text-center text-xs font-semibold text-[#9E5927]">
              {t.admin.pinHint}
            </p>

            <form onSubmit={handleUnlock} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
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
                  placeholder={t.admin.pinPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-[#FAF7F1] px-4 py-3 text-center font-mono text-xl tracking-[0.4em] text-[#181311] focus:border-[#C27238] focus:outline-none"
                />
              </div>

              {authError && (
                <p className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-center text-xs font-medium text-red-800">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full rounded-full bg-[#181311] py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FAF7F1] transition hover:bg-[#C27238] disabled:opacity-60"
              >
                {authLoading ? t.admin.unlocking : t.admin.unlock}
              </button>
            </form>
          </div>
        </main>
      ) : (
        <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-[#181311] sm:text-4xl">
              {t.admin.title}
            </h1>
            <p className="mt-1 text-sm text-[#4A3E38]">{t.admin.subtitle}</p>
          </div>

          {/* 4 KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#181311]/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-[#4A3E38]">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {t.admin.kpiTotal}
                </span>
                <ClipboardList className="h-4 w-4 text-[#C27238]" />
              </div>
              <p className="mt-2 font-serif text-4xl font-bold text-[#181311]">
                {kpis.total}
              </p>
            </div>

            <div className="rounded-2xl border border-[#181311]/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-[#4A3E38]">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {t.admin.kpiTables}
                </span>
                <Calendar className="h-4 w-4 text-[#1F3B2C]" />
              </div>
              <p className="mt-2 font-serif text-4xl font-bold text-[#1F3B2C]">
                {kpis.tables}
              </p>
            </div>

            <div className="rounded-2xl border border-[#181311]/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-[#4A3E38]">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {t.admin.kpiOrders}
                </span>
                <UtensilsCrossed className="h-4 w-4 text-[#C27238]" />
              </div>
              <p className="mt-2 font-serif text-4xl font-bold text-[#181311]">
                {kpis.orders}
              </p>
            </div>

            <div className="rounded-2xl border border-[#181311]/10 bg-[#1F3B2C] p-5 text-[#FAF7F1] shadow-sm">
              <div className="flex items-center justify-between text-[#E7B183]">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {t.admin.kpiRevenue}
                </span>
                <Wallet className="h-4 w-4" />
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-[#FAF7F1]">
                {formatXaf(kpis.revenue, lang)}
              </p>
            </div>
          </div>

          {/* Filterable Records Table */}
          <section className="rounded-3xl border border-[#181311]/10 bg-white p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-[#181311]/10 pb-5 md:flex-row md:items-center">
              <h2 className="font-serif text-2xl font-semibold text-[#181311]">
                {t.admin.recordsTitle}
              </h2>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex rounded-full border border-[#181311]/15 bg-[#FAF7F1] p-1 text-xs font-semibold">
                  {(["all", "table", "order"] as const).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => setFilterKind(kind)}
                      className={`rounded-full px-3.5 py-1.5 transition ${
                        filterKind === kind
                          ? "bg-[#181311] text-[#FAF7F1]"
                          : "text-[#4A3E38] hover:text-[#181311]"
                      }`}
                    >
                      {kind === "all"
                        ? t.admin.filterAll
                        : kind === "table"
                        ? t.admin.filterTable
                        : t.admin.filterOrder}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4A3E38]/60" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={t.admin.searchPlaceholder}
                    className="rounded-full border border-[#181311]/15 bg-[#FAF7F1] py-2 pl-9 pr-4 text-xs focus:border-[#C27238] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {filteredRecords.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#4A3E38]">
                {t.admin.noRecords}
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#181311]/10 text-[11px] font-semibold uppercase tracking-wider text-[#4A3E38]">
                      <th className="py-3 pr-3">{t.admin.colRef}</th>
                      <th className="py-3 pr-3">{t.admin.colClient}</th>
                      <th className="py-3 pr-3">{t.admin.colItem}</th>
                      <th className="py-3 pr-3">{t.admin.colSchedule}</th>
                      <th className="py-3 pr-3">{t.admin.colTotal}</th>
                      <th className="py-3 pr-3">{t.admin.colStatus}</th>
                      <th className="py-3">{t.admin.colActions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#181311]/10">
                    {filteredRecords.map((rec) => (
                      <tr key={rec.id} className="align-top hover:bg-[#FAF7F1]/70">
                        <td className="py-4 pr-3">
                          <p className="font-mono text-xs font-bold text-[#181311]">
                            {rec.reference_code}
                          </p>
                          <span className="mt-1 inline-block rounded-full bg-[#F3ECE0] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#9E5927]">
                            {rec.record_kind}
                          </span>
                        </td>
                        <td className="py-4 pr-3">
                          <p className="font-semibold text-[#181311]">
                            {rec.customer_name}
                          </p>
                          <p className="text-xs text-[#4A3E38]">
                            {rec.customer_phone}
                          </p>
                        </td>
                        <td className="max-w-xs py-4 pr-3">
                          <p className="font-medium text-[#181311]">
                            {rec.item_title}
                          </p>
                          <p className="text-xs text-[#4A3E38]">
                            × {rec.quantity}
                            {rec.notes ? ` · ${rec.notes}` : ""}
                          </p>
                        </td>
                        <td className="py-4 pr-3 text-xs text-[#181311]">
                          <p className="font-medium">{rec.scheduled_date}</p>
                          <p className="text-[#4A3E38]">{rec.scheduled_time}</p>
                        </td>
                        <td className="py-4 pr-3 font-semibold text-[#C27238]">
                          {formatXaf(Number(rec.total_xaf) || 0, lang)}
                        </td>
                        <td className="py-4 pr-3">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${badgeClass(
                              rec.status
                            )}`}
                          >
                            {rec.status in t.statuses
                              ? t.statuses[rec.status]
                              : rec.status}
                          </span>
                        </td>
                        <td className="py-4">
                          <div className="flex flex-wrap gap-1.5">
                            {STATUS_ACTIONS.filter((s) => s !== rec.status).map(
                              (nextStatus) => (
                                <button
                                  key={nextStatus}
                                  type="button"
                                  disabled={updatingId === rec.id}
                                  onClick={() =>
                                    void handleStatusUpdate(rec.id, nextStatus)
                                  }
                                  className="inline-flex items-center gap-1 rounded-full border border-[#181311]/15 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#181311] transition hover:border-[#C27238] hover:text-[#C27238] disabled:opacity-50"
                                >
                                  {nextStatus === "confirmed" && (
                                    <CheckCircle2 className="h-3 w-3 text-[#1F3B2C]" />
                                  )}
                                  {t.statuses[nextStatus]}
                                </button>
                              )
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Inquiries Inbox */}
          <section className="rounded-3xl border border-[#181311]/10 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 border-b border-[#181311]/10 pb-4">
              <Mail className="h-5 w-5 text-[#C27238]" />
              <h2 className="font-serif text-2xl font-semibold text-[#181311]">
                {t.admin.inquiriesTitle}
              </h2>
            </div>

            {inquiries.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#4A3E38]">
                {t.admin.noInquiries}
              </p>
            ) : (
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {inquiries.map((inq) => {
                  const digits = inq.phone.replace(/[^\d]/g, "");
                  return (
                    <article
                      key={inq.id}
                      className="rounded-2xl border border-[#181311]/10 bg-[#FAF7F1] p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-serif text-xl font-semibold text-[#181311]">
                            {inq.subject}
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-[#4A3E38]">
                            {inq.full_name} · {inq.phone}
                            {inq.email ? ` · ${inq.email}` : ""}
                          </p>
                        </div>
                        {digits.length >= 8 && (
                          <a
                            href={`https://wa.me/${digits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1F3B2C] px-3 py-1.5 text-[11px] font-semibold text-[#FAF7F1] transition hover:bg-[#C27238]"
                          >
                            <MessageCircle className="h-3 w-3" />
                            {t.admin.replyWhatsapp}
                          </a>
                        )}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#181311]/85">
                        {inq.message}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      )}
    </div>
  );
}
