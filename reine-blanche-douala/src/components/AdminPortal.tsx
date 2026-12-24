"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Coins,
  Inbox,
  KeyRound,
  Layers,
  LogOut,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { formatXaf, type Locale, type RecordKind } from "@/lib/catalog";
import { DICTIONARIES } from "@/lib/i18n";

interface AdminRecord {
  id: string | number;
  ref_code?: string;
  record_kind?: RecordKind | string;
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  item_title?: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  quantity?: number;
  amount_xaf?: number;
  notes?: string | null;
  created_at?: string;
}

interface AdminInquiry {
  id: string | number;
  sender_name?: string;
  sender_phone?: string;
  sender_email?: string | null;
  subject?: string;
  message?: string;
  created_at?: string;
}

export default function AdminPortal() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [filter, setFilter] = useState<"all" | RecordKind>("all");
  const [updatingId, setUpdatingId] = useState<string | number | null>(null);

  const t = DICTIONARIES[locale];

  const loadDashboard = async (pinToUse: string) => {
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
        setError(
          json.error ??
            (locale === "fr"
              ? "Code PIN invalide."
              : "Invalid PIN code.")
        );
        return;
      }
      setActivePin(pinToUse);
      setRecords(Array.isArray(json.records) ? json.records : []);
      setInquiries(Array.isArray(json.inquiries) ? json.inquiries : []);
    } catch {
      setError(
        locale === "fr"
          ? "Erreur réseau lors de la connexion au portail."
          : "Network error while loading portal."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) return;
    void loadDashboard(pin.trim());
  };

  const handleUpdateStatus = async (
    id: string | number,
    status: "confirmed" | "completed" | "cancelled"
  ) => {
    if (!activePin) return;
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: activePin, id, status }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setRecords((prev) =>
          prev.map((rec) => (rec.id === id ? { ...rec, status } : rec))
        );
      } else {
        setError(json.error ?? "Impossible de mettre à jour le statut.");
      }
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredRecords = useMemo(() => {
    if (filter === "all") return records;
    return records.filter((r) => r.record_kind === filter);
  }, [records, filter]);

  const kpis = useMemo(() => {
    const totalRecords = records.length;
    const confirmedRevenue = records
      .filter((r) => r.status === "confirmed" || r.status === "completed")
      .reduce((acc, r) => acc + (Number(r.amount_xaf) || 0), 0);
    const pendingCount = records.filter(
      (r) => !r.status || r.status === "pending"
    ).length;
    const inquiriesCount = inquiries.length;
    return { totalRecords, confirmedRevenue, pendingCount, inquiriesCount };
  }, [records, inquiries]);

  const statusPillClass = (status?: string) => {
    switch (status) {
      case "confirmed":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "completed":
        return "bg-[#F4EAE4] text-[#1D1514] border-[#C28C65]/40";
      case "cancelled":
        return "bg-rose-50 text-rose-800 border-rose-200";
      default:
        return "bg-amber-50 text-amber-900 border-amber-200";
    }
  };

  return (
    <div className="min-h-screen bg-[#FCF9F5] text-[#1D1514]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1D1514]/10 bg-[#FCF9F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1D1514]/15 px-3.5 py-1.5 text-xs font-semibold text-[#1D1514] transition-colors hover:border-[#C28C65] hover:text-[#C28C65]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t.admin.backHome}
            </Link>
            <div className="hidden sm:block">
              <p className="font-display text-lg font-semibold leading-tight">
                Reine Blanche Officiel
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C28C65]">
                {t.admin.eyebrow}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center rounded-full border border-[#1D1514]/15 bg-[#F4EAE4]/80 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLocale("fr")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  locale === "fr"
                    ? "bg-[#1D1514] text-[#FCF9F5]"
                    : "text-[#1D1514]/70"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  locale === "en"
                    ? "bg-[#1D1514] text-[#FCF9F5]"
                    : "text-[#1D1514]/70"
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
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1D1514]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1D1514] hover:border-[#C28C65]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  {t.admin.refreshCta}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePin(null);
                    setPin("");
                    setRecords([]);
                    setInquiries([]);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1514] px-3.5 py-1.5 text-xs font-semibold text-[#FCF9F5] hover:bg-[#C28C65]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t.admin.logoutCta}
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!activePin ? (
          <div className="mx-auto max-w-md py-12">
            <div className="rounded-3xl border border-[#1D1514]/10 bg-white p-8 shadow-sm space-y-6">
              <div className="text-center space-y-2">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F4EAE4] text-[#C28C65]">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C28C65]">
                  {t.admin.eyebrow}
                </p>
                <h1 className="font-display text-3xl font-semibold text-[#1D1514]">
                  {t.admin.title}
                </h1>
                <p className="text-sm text-[#1D1514]/70">{t.admin.subtitle}</p>
              </div>

              <form onSubmit={handleUnlock} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                    {t.admin.pinLabel}
                  </label>
                  <div className="relative mt-2">
                    <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1D1514]/45" />
                    <input
                      type="password"
                      inputMode="numeric"
                      required
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      placeholder={t.admin.pinPlaceholder}
                      className="w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] py-3 pl-10 pr-4 text-sm font-medium tracking-widest text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                    />
                  </div>
                  <p className="mt-2 text-xs font-medium text-[#C28C65]">
                    {t.admin.pinHint}
                  </p>
                </div>

                {error && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-[#1D1514] px-6 py-3.5 text-sm font-semibold text-[#FCF9F5] transition-colors hover:bg-[#C28C65] disabled:opacity-60"
                >
                  {loading ? t.admin.unlocking : t.admin.unlockCta}
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <h1 className="font-display text-3xl font-semibold text-[#1D1514] sm:text-4xl">
                {t.admin.title}
              </h1>
              <p className="mt-1 text-sm text-[#1D1514]/70">{t.admin.subtitle}</p>
            </div>

            {error && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm text-rose-800">
                {error}
              </div>
            )}

            {/* 4 KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-3xl border border-[#1D1514]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1D1514]/60">
                    {t.admin.kpis.totalRecords}
                  </p>
                  <Layers className="h-4 w-4 text-[#C28C65]" />
                </div>
                <p className="mt-3 font-display text-3xl font-semibold text-[#1D1514]">
                  {kpis.totalRecords}
                </p>
              </div>

              <div className="rounded-3xl border border-[#1D1514]/10 bg-[#1D1514] p-5 text-[#FCF9F5] shadow-xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C28C65]">
                    {t.admin.kpis.confirmedRevenue}
                  </p>
                  <Coins className="h-4 w-4 text-[#C28C65]" />
                </div>
                <p className="mt-3 font-display text-3xl font-semibold">
                  {formatXaf(kpis.confirmedRevenue, locale)}
                </p>
              </div>

              <div className="rounded-3xl border border-[#1D1514]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1D1514]/60">
                    {t.admin.kpis.pendingCount}
                  </p>
                  <CalendarClock className="h-4 w-4 text-amber-600" />
                </div>
                <p className="mt-3 font-display text-3xl font-semibold text-[#1D1514]">
                  {kpis.pendingCount}
                </p>
              </div>

              <div className="rounded-3xl border border-[#1D1514]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1D1514]/60">
                    {t.admin.kpis.inquiriesCount}
                  </p>
                  <Inbox className="h-4 w-4 text-[#C28C65]" />
                </div>
                <p className="mt-3 font-display text-3xl font-semibold text-[#1D1514]">
                  {kpis.inquiriesCount}
                </p>
              </div>
            </div>

            {/* Filterable Records Table */}
            <section className="rounded-3xl border border-[#1D1514]/10 bg-white p-6 shadow-xs space-y-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <h2 className="font-display text-2xl font-semibold text-[#1D1514]">
                  {t.admin.recordsTitle}
                </h2>
                <div className="inline-flex flex-wrap gap-2">
                  {(["all", "appointment", "academy", "order"] as const).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setFilter(tab)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          filter === tab
                            ? "bg-[#1D1514] text-[#FCF9F5]"
                            : "border border-[#1D1514]/15 bg-[#FCF9F5] text-[#1D1514]/80 hover:border-[#C28C65]"
                        }`}
                      >
                        {t.admin.filters[tab]}
                      </button>
                    )
                  )}
                </div>
              </div>

              {filteredRecords.length === 0 ? (
                <p className="rounded-2xl bg-[#FCF9F5] py-10 text-center text-sm text-[#1D1514]/60">
                  {t.admin.noRecords}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#1D1514]/10 text-[11px] font-semibold uppercase tracking-wider text-[#1D1514]/60">
                        <th className="pb-3 pr-4">{t.admin.table.ref}</th>
                        <th className="pb-3 pr-4">{t.admin.table.client}</th>
                        <th className="pb-3 pr-4">{t.admin.table.service}</th>
                        <th className="pb-3 pr-4">{t.admin.table.schedule}</th>
                        <th className="pb-3 pr-4">{t.admin.table.amount}</th>
                        <th className="pb-3 pr-4">{t.admin.table.status}</th>
                        <th className="pb-3 text-right">
                          {t.admin.table.actions}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1D1514]/10">
                      {filteredRecords.map((rec) => (
                        <tr key={rec.id} className="align-top">
                          <td className="py-4 pr-4 font-mono text-xs font-semibold text-[#1D1514]">
                            {rec.ref_code ?? `#${rec.id}`}
                          </td>
                          <td className="py-4 pr-4">
                            <p className="font-medium text-[#1D1514]">
                              {rec.customer_name ?? "—"}
                            </p>
                            <p className="text-xs text-[#1D1514]/60">
                              {rec.customer_phone ?? ""}
                            </p>
                          </td>
                          <td className="py-4 pr-4">
                            <p className="font-medium text-[#1D1514]">
                              {rec.item_title ?? "—"}
                            </p>
                            <span className="mt-1 inline-block rounded-full bg-[#F4EAE4] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#1D1514]/75">
                              {rec.record_kind ?? "appointment"}
                            </span>
                          </td>
                          <td className="py-4 pr-4 text-xs text-[#1D1514]/75">
                            {rec.scheduled_date
                              ? `${rec.scheduled_date}${rec.scheduled_time ? ` · ${rec.scheduled_time}` : ""}`
                              : "—"}
                          </td>
                          <td className="py-4 pr-4 font-semibold text-[#1D1514]">
                            {typeof rec.amount_xaf === "number"
                              ? formatXaf(rec.amount_xaf, locale)
                              : "—"}
                          </td>
                          <td className="py-4 pr-4">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusPillClass(rec.status)}`}
                            >
                              {t.tracker.statusLabels[rec.status ?? "pending"] ??
                                rec.status}
                            </span>
                          </td>
                          <td className="py-4 text-right">
                            <div className="inline-flex flex-wrap justify-end gap-1.5">
                              <button
                                type="button"
                                disabled={updatingId === rec.id}
                                onClick={() =>
                                  void handleUpdateStatus(rec.id, "confirmed")
                                }
                                className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50"
                              >
                                <CheckCircle2 className="h-3 w-3" />
                                {t.admin.actions.confirm}
                              </button>
                              <button
                                type="button"
                                disabled={updatingId === rec.id}
                                onClick={() =>
                                  void handleUpdateStatus(rec.id, "completed")
                                }
                                className="inline-flex items-center gap-1 rounded-full border border-[#C28C65]/40 bg-[#F4EAE4] px-2.5 py-1 text-[11px] font-semibold text-[#1D1514] hover:bg-[#C28C65] hover:text-white disabled:opacity-50"
                              >
                                {t.admin.actions.complete}
                              </button>
                              <button
                                type="button"
                                disabled={updatingId === rec.id}
                                onClick={() =>
                                  void handleUpdateStatus(rec.id, "cancelled")
                                }
                                className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-800 hover:bg-rose-100 disabled:opacity-50"
                              >
                                <XCircle className="h-3 w-3" />
                                {t.admin.actions.cancel}
                              </button>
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
            <section className="rounded-3xl border border-[#1D1514]/10 bg-white p-6 shadow-xs space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#1D1514]">
                {t.admin.inquiriesTitle}
              </h2>

              {inquiries.length === 0 ? (
                <p className="rounded-2xl bg-[#FCF9F5] py-8 text-center text-sm text-[#1D1514]/60">
                  {t.admin.noInquiries}
                </p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="rounded-2xl border border-[#1D1514]/10 bg-[#FCF9F5] p-5 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-[#1D1514]">
                            {inq.subject ?? "Message"}
                          </p>
                          <p className="text-xs text-[#C28C65] font-medium">
                            {inq.sender_name} · {inq.sender_phone}
                          </p>
                        </div>
                        {inq.created_at && (
                          <span className="text-[11px] text-[#1D1514]/50">
                            {new Date(inq.created_at).toLocaleDateString(
                              locale === "fr" ? "fr-FR" : "en-US"
                            )}
                          </span>
                        )}
                      </div>
                      <p className="text-sm leading-relaxed text-[#1D1514]/80">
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
