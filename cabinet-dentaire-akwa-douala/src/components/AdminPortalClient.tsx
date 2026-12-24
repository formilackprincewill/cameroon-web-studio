"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Baby,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Inbox,
  KeyRound,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  User,
  XCircle,
} from "lucide-react";
import {
  CLINIC_INFO,
  formatXaf,
  type AppointmentRecord,
  type AppointmentStatus,
  type InquiryRecord,
} from "@/lib/clinic-data";
import { ClinicLogo } from "./ClinicLogo";
import { useLanguage } from "./LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

interface DashboardMetrics {
  totalAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  urgentAppointments: number;
  pediatricAppointments: number;
  totalInquiries: number;
  unreadInquiries: number;
  estimatedRevenueXaf: number;
}

const STATUS_BADGE_STYLES: Record<AppointmentStatus, string> = {
  pending: "border-[#B79056]/35 bg-[#FBF6EE] text-[#8B6428]",
  confirmed: "border-[#0E6B6B]/30 bg-[#ECF5F3] text-[#0E6B6B]",
  completed: "border-[#13222E]/20 bg-[#13222E] text-white",
  cancelled: "border-[#B8383B]/25 bg-[#FDF2F2] text-[#902528]",
};

function sanitizePhoneForWhatsApp(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.startsWith("237")) return digits;
  if (digits.length === 9 && digits.startsWith("6")) return `237${digits}`;
  return digits;
}

export function AdminPortalClient() {
  const { lang, t } = useLanguage();
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalAppointments: 0,
    pendingAppointments: 0,
    confirmedAppointments: 0,
    urgentAppointments: 0,
    pediatricAppointments: 0,
    totalInquiries: 0,
    unreadInquiries: 0,
    estimatedRevenueXaf: 0,
  });

  const [activeTab, setActiveTab] = useState<"appointments" | "inquiries">(
    "appointments"
  );
  const [statusFilter, setStatusFilter] = useState<"all" | AppointmentStatus>(
    "all"
  );
  const [profileFilter, setProfileFilter] = useState<
    "all" | "child" | "adult" | "urgent"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);

  const loadDashboard = async (pinToUse: string) => {
    setLoading(true);
    setAuthError(null);
    setActionError(null);
    try {
      const response = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const data = await response.json();
      if (!response.ok) {
        setAuthError(
          data.error ??
            (lang === "fr"
              ? "Code PIN invalide."
              : "Invalid PIN code.")
        );
        return false;
      }
      setActivePin(pinToUse);
      setAppointments(Array.isArray(data.appointments) ? data.appointments : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      if (data.metrics) {
        setMetrics(data.metrics);
      }
      return true;
    } catch {
      setAuthError(
        lang === "fr"
          ? "Erreur de connexion au serveur du cabinet."
          : "Unable to connect to the clinic server."
      );
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) return;
    await loadDashboard(pinInput.trim());
  };

  const handleSignOut = () => {
    setActivePin(null);
    setPinInput("");
    setAppointments([]);
    setInquiries([]);
    setAuthError(null);
    setActionError(null);
  };

  const handleUpdateStatus = async (
    recordType: "booking" | "inquiry",
    id: string,
    nextStatus: string
  ) => {
    if (!activePin || !id) return;
    const key = `${recordType}:${id}:${nextStatus}`;
    setUpdatingKey(key);
    setActionError(null);

    try {
      const response = await fetch("/api/admin/status", {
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
      if (!response.ok) {
        setActionError(data.error ?? "Impossible de mettre à jour le statut.");
        return;
      }

      // Refresh authoritative state from Supabase
      await loadDashboard(activePin);
    } catch {
      setActionError(
        lang === "fr"
          ? "Erreur réseau lors de la mise à jour."
          : "Network error while updating status."
      );
    } finally {
      setUpdatingKey(null);
    }
  };

  const filteredAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (profileFilter === "child" && item.patient_type !== "child")
        return false;
      if (profileFilter === "adult" && item.patient_type !== "adult")
        return false;
      if (profileFilter === "urgent" && !item.is_urgent) return false;
      if (q) {
        const haystack = [
          item.booking_code,
          item.patient_name,
          item.patient_phone,
          item.patient_email ?? "",
          item.treatment_name,
          item.notes ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [appointments, statusFilter, profileFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#FAFBFC] text-[#13222E]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#13222E]/8 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 min-w-0">
            <Link href="/" aria-label={CLINIC_INFO.name}>
              <ClinicLogo />
            </Link>
            <span className="hidden h-6 w-px bg-[#13222E]/12 sm:block" />
            <span className="hidden truncate text-xs font-semibold tracking-[0.16em] text-[#4E606E] uppercase sm:block">
              {t.admin.title}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <LanguageToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#13222E]/12 bg-[#FAFBFC] px-3.5 py-2 text-xs font-semibold text-[#13222E] transition hover:border-[#0E6B6B] hover:text-[#0E6B6B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.admin.backToSite}</span>
            </Link>
            {activePin && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#13222E] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#0E6B6B] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.admin.signOut}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!activePin ? (
          /* PIN Gate */
          <div className="mx-auto mt-6 max-w-md">
            <div className="overflow-hidden rounded-3xl border border-[#13222E]/10 bg-white shadow-[0_24px_65px_-30px_rgba(19,34,46,0.2)]">
              <div className="bg-[#13222E] px-7 py-8 text-white">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#F6DFB7]">
                  <KeyRound className="h-6 w-6" />
                </div>
                <h1 className="font-editorial mt-5 text-3xl font-semibold">
                  {t.admin.gateTitle}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {t.admin.gateSubtitle}
                </p>
              </div>

              <form onSubmit={handleUnlock} className="p-7">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="admin_pin"
                    className="text-xs font-semibold tracking-[0.14em] text-[#4E606E] uppercase"
                  >
                    {t.admin.pinLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => setPinInput(CLINIC_INFO.demoPin)}
                    className="rounded-full border border-[#B79056]/35 bg-[#FBF6EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#8B6428] transition hover:bg-[#F5EAD5] cursor-pointer"
                  >
                    {t.admin.demoHint}
                  </button>
                </div>

                <input
                  id="admin_pin"
                  type="password"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder={t.admin.pinPlaceholder}
                  className="mt-3 w-full rounded-2xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3.5 text-center font-mono text-2xl font-bold tracking-[0.35em] text-[#13222E] focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                />

                {authError && (
                  <div
                    role="alert"
                    className="mt-4 rounded-xl border border-[#B8383B]/25 bg-[#FDF2F2] px-4 py-3 text-xs font-medium text-[#902528]"
                  >
                    {authError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || !pinInput.trim()}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0E6B6B] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#094E4E] disabled:opacity-60 cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" />
                  {loading ? t.admin.unlocking : t.admin.unlock}
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Unlocked Dashboard */
          <div className="space-y-8">
            {/* Heading & Refresh */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-editorial text-3xl font-semibold text-[#13222E] sm:text-4xl">
                  {t.admin.title}
                </h1>
                <p className="mt-1 text-sm text-[#4E606E]">{t.admin.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => void loadDashboard(activePin)}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full border border-[#13222E]/12 bg-white px-4 py-2.5 text-xs font-semibold text-[#13222E] shadow-xs transition hover:border-[#0E6B6B] hover:text-[#0E6B6B] cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                {t.admin.refresh}
              </button>
            </div>

            {actionError && (
              <div
                role="alert"
                className="rounded-2xl border border-[#B8383B]/25 bg-[#FDF2F2] px-4 py-3 text-sm font-medium text-[#902528]"
              >
                {actionError}
              </div>
            )}

            {/* 4 KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#13222E]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#4E606E]">
                    {t.admin.kpiTotal}
                  </span>
                  <Calendar className="h-4 w-4 text-[#0E6B6B]" />
                </div>
                <p className="font-editorial mt-3 text-4xl font-semibold text-[#13222E]">
                  {metrics.totalAppointments}
                </p>
                <p className="mt-1 text-xs text-[#4E606E]">
                  {formatXaf(metrics.estimatedRevenueXaf, lang)}
                </p>
              </div>

              <div className="rounded-2xl border border-[#B79056]/30 bg-[#FBF6EE]/65 p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#8B6428]">
                    {t.admin.kpiPending}
                  </span>
                  <Clock className="h-4 w-4 text-[#B79056]" />
                </div>
                <p className="font-editorial mt-3 text-4xl font-semibold text-[#13222E]">
                  {metrics.pendingAppointments}
                </p>
                <p className="mt-1 text-xs text-[#8B6428]">
                  {t.admin.kpiSubPending}
                </p>
              </div>

              <div className="rounded-2xl border border-[#0E6B6B]/20 bg-[#ECF5F3]/70 p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0E6B6B]">
                    {t.admin.kpiUrgentPediatric}
                  </span>
                  <Baby className="h-4 w-4 text-[#0E6B6B]" />
                </div>
                <div className="mt-3 flex items-baseline gap-3">
                  <p className="font-editorial text-4xl font-semibold text-[#B8383B]">
                    {metrics.urgentAppointments}
                  </p>
                  <span className="text-xs font-semibold text-[#B8383B]">
                    {t.admin.kpiSubUrgent}
                  </span>
                  <span className="text-[#13222E]/25">·</span>
                  <p className="font-editorial text-4xl font-semibold text-[#0E6B6B]">
                    {metrics.pediatricAppointments}
                  </p>
                  <span className="text-xs font-semibold text-[#0E6B6B]">
                    {t.admin.kpiSubPediatric}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#13222E]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#4E606E]">
                    {t.admin.kpiInquiries}
                  </span>
                  <Inbox className="h-4 w-4 text-[#0E6B6B]" />
                </div>
                <p className="font-editorial mt-3 text-4xl font-semibold text-[#13222E]">
                  {metrics.totalInquiries}
                </p>
                <p className="mt-1 text-xs font-medium text-[#0E6B6B]">
                  {metrics.unreadInquiries} {t.admin.kpiSubUnread}
                </p>
              </div>
            </div>

            {/* Section Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-[#13222E]/10 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab("appointments")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                  activeTab === "appointments"
                    ? "bg-[#0E6B6B] text-white"
                    : "bg-white text-[#4E606E] border border-[#13222E]/10 hover:text-[#13222E]"
                }`}
              >
                <Calendar className="h-4 w-4" />
                {t.admin.tabAppointments} ({appointments.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                  activeTab === "inquiries"
                    ? "bg-[#0E6B6B] text-white"
                    : "bg-white text-[#4E606E] border border-[#13222E]/10 hover:text-[#13222E]"
                }`}
              >
                <Inbox className="h-4 w-4" />
                {t.admin.tabInquiries} ({inquiries.length})
              </button>
            </div>

            {activeTab === "appointments" ? (
              <div className="space-y-4">
                {/* Filter Bar */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[#13222E]/10 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4E606E]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.admin.searchPlaceholder}
                      className="w-full rounded-xl border border-[#13222E]/12 bg-[#FAFBFC] py-2.5 pr-4 pl-10 text-sm text-[#13222E] focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={t.admin.filterAllStatuses}
                      value={statusFilter}
                      onChange={(e) =>
                        setStatusFilter(e.target.value as "all" | AppointmentStatus)
                      }
                      className="rounded-xl border border-[#13222E]/12 bg-[#FAFBFC] px-3 py-2.5 text-xs font-semibold text-[#13222E] focus:border-[#0E6B6B] focus:outline-none"
                    >
                      <option value="all">{t.admin.filterAllStatuses}</option>
                      <option value="pending">{t.statuses.pending}</option>
                      <option value="confirmed">{t.statuses.confirmed}</option>
                      <option value="completed">{t.statuses.completed}</option>
                      <option value="cancelled">{t.statuses.cancelled}</option>
                    </select>

                    <select
                      aria-label={t.admin.filterAllProfiles}
                      value={profileFilter}
                      onChange={(e) =>
                        setProfileFilter(
                          e.target.value as "all" | "child" | "adult" | "urgent"
                        )
                      }
                      className="rounded-xl border border-[#13222E]/12 bg-[#FAFBFC] px-3 py-2.5 text-xs font-semibold text-[#13222E] focus:border-[#0E6B6B] focus:outline-none"
                    >
                      <option value="all">{t.admin.filterAllProfiles}</option>
                      <option value="child">{t.admin.filterPediatric}</option>
                      <option value="adult">{t.admin.filterAdult}</option>
                      <option value="urgent">{t.admin.filterUrgent}</option>
                    </select>
                  </div>
                </div>

                {/* Appointments Table */}
                <div className="overflow-hidden rounded-3xl border border-[#13222E]/10 bg-white shadow-xs">
                  {filteredAppointments.length === 0 ? (
                    <div className="p-12 text-center text-sm text-[#4E606E]">
                      {t.admin.emptyAppointments}
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[860px] text-left text-sm">
                        <thead className="border-b border-[#13222E]/8 bg-[#FAFBFC] text-[11px] font-semibold tracking-[0.12em] text-[#4E606E] uppercase">
                          <tr>
                            <th className="px-5 py-3.5">{t.admin.colRef}</th>
                            <th className="px-5 py-3.5">{t.admin.colPatient}</th>
                            <th className="px-5 py-3.5">{t.admin.colTreatment}</th>
                            <th className="px-5 py-3.5">{t.admin.colStatus}</th>
                            <th className="px-5 py-3.5 text-right">
                              {t.admin.colActions}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#13222E]/8">
                          {filteredAppointments.map((appt) => {
                            const rowId = appt.id ?? appt.booking_code;
                            return (
                              <tr
                                key={rowId}
                                className={`transition hover:bg-[#FAFBFC] ${
                                  appt.is_urgent ? "bg-[#FDF2F2]/40" : ""
                                }`}
                              >
                                <td className="px-5 py-4 align-top">
                                  <p className="font-mono text-xs font-bold tracking-wider text-[#13222E]">
                                    {appt.booking_code}
                                  </p>
                                  <p className="mt-1 text-xs font-semibold text-[#0E6B6B]">
                                    {appt.preferred_date} · {appt.preferred_time}
                                  </p>
                                </td>

                                <td className="px-5 py-4 align-top">
                                  <p className="font-semibold text-[#13222E]">
                                    {appt.patient_name}
                                  </p>
                                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                    {appt.patient_type === "child" ? (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-[#ECF5F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#0E6B6B]">
                                        <Baby className="h-3 w-3" />
                                        {t.admin.badgePediatric}
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-[#13222E]/6 px-2.5 py-0.5 text-[11px] font-semibold text-[#4E606E]">
                                        <User className="h-3 w-3" />
                                        {t.admin.badgeAdult}
                                      </span>
                                    )}
                                    {appt.is_urgent && (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-[#B8383B] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white">
                                        <AlertTriangle className="h-3 w-3" />
                                        {t.admin.badgeUrgent}
                                      </span>
                                    )}
                                  </div>
                                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#4E606E]">
                                    <a
                                      href={`tel:${appt.patient_phone}`}
                                      className="inline-flex items-center gap-1 hover:text-[#0E6B6B]"
                                    >
                                      <Phone className="h-3 w-3" />
                                      {appt.patient_phone}
                                    </a>
                                    {appt.patient_email && (
                                      <span className="inline-flex items-center gap-1">
                                        <Mail className="h-3 w-3" />
                                        {appt.patient_email}
                                      </span>
                                    )}
                                  </div>
                                </td>

                                <td className="px-5 py-4 align-top max-w-xs">
                                  <p className="font-medium text-[#13222E]">
                                    {appt.treatment_name}
                                  </p>
                                  <p className="mt-1 text-xs font-semibold text-[#8B6428]">
                                    {formatXaf(appt.estimated_fee_xaf, lang)}
                                  </p>
                                  {appt.notes && (
                                    <p className="mt-1.5 rounded-lg bg-[#FAFBFC] px-2.5 py-1.5 text-xs text-[#4E606E] border border-[#13222E]/6">
                                      <span className="font-semibold">
                                        {t.admin.notesPrefix}
                                      </span>{" "}
                                      {appt.notes}
                                    </p>
                                  )}
                                </td>

                                <td className="px-5 py-4 align-top">
                                  <span
                                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${
                                      STATUS_BADGE_STYLES[appt.status]
                                    }`}
                                  >
                                    {t.statuses[appt.status]}
                                  </span>
                                </td>

                                <td className="px-5 py-4 align-top text-right">
                                  <div className="inline-flex flex-wrap justify-end gap-1.5">
                                    <button
                                      type="button"
                                      disabled={
                                        !appt.id ||
                                        appt.status === "confirmed" ||
                                        updatingKey !== null
                                      }
                                      onClick={() =>
                                        appt.id &&
                                        void handleUpdateStatus(
                                          "booking",
                                          appt.id,
                                          "confirmed"
                                        )
                                      }
                                      className="inline-flex items-center gap-1 rounded-full border border-[#0E6B6B]/25 bg-[#ECF5F3] px-3 py-1.5 text-xs font-semibold text-[#0E6B6B] transition hover:bg-[#0E6B6B] hover:text-white disabled:opacity-45 cursor-pointer"
                                    >
                                      <Check className="h-3.5 w-3.5" />
                                      {t.admin.actionConfirm}
                                    </button>
                                    <button
                                      type="button"
                                      disabled={
                                        !appt.id ||
                                        appt.status === "completed" ||
                                        updatingKey !== null
                                      }
                                      onClick={() =>
                                        appt.id &&
                                        void handleUpdateStatus(
                                          "booking",
                                          appt.id,
                                          "completed"
                                        )
                                      }
                                      className="inline-flex items-center gap-1 rounded-full border border-[#13222E]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#13222E] transition hover:bg-[#13222E] hover:text-white disabled:opacity-45 cursor-pointer"
                                    >
                                      <CheckCircle2 className="h-3.5 w-3.5" />
                                      {t.admin.actionComplete}
                                    </button>
                                    <button
                                      type="button"
                                      disabled={
                                        !appt.id ||
                                        appt.status === "cancelled" ||
                                        updatingKey !== null
                                      }
                                      onClick={() =>
                                        appt.id &&
                                        void handleUpdateStatus(
                                          "booking",
                                          appt.id,
                                          "cancelled"
                                        )
                                      }
                                      className="inline-flex items-center gap-1 rounded-full border border-[#B8383B]/25 bg-[#FDF2F2] px-3 py-1.5 text-xs font-semibold text-[#902528] transition hover:bg-[#B8383B] hover:text-white disabled:opacity-45 cursor-pointer"
                                    >
                                      <XCircle className="h-3.5 w-3.5" />
                                      {t.admin.actionCancel}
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
                </div>
              </div>
            ) : (
              /* Inquiries Inbox */
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="rounded-3xl border border-[#13222E]/10 bg-white p-12 text-center text-sm text-[#4E606E]">
                    {t.admin.emptyInquiries}
                  </div>
                ) : (
                  inquiries.map((inquiry) => {
                    const waDigits = sanitizePhoneForWhatsApp(inquiry.sender_phone);
                    return (
                      <article
                        key={inquiry.id}
                        className="rounded-3xl border border-[#13222E]/10 bg-white p-6 shadow-xs"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3 className="text-base font-semibold text-[#13222E]">
                                {inquiry.subject}
                              </h3>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                                  inquiry.status === "new"
                                    ? "bg-[#FBF6EE] text-[#8B6428] border border-[#B79056]/30"
                                    : "bg-[#ECF5F3] text-[#0E6B6B]"
                                }`}
                              >
                                {inquiry.status}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#4E606E]">
                              <span className="font-semibold text-[#13222E]">
                                {inquiry.sender_name}
                              </span>{" "}
                              · {inquiry.sender_phone}
                              {inquiry.sender_email
                                ? ` · ${inquiry.sender_email}`
                                : ""}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {inquiry.status === "new" && (
                              <button
                                type="button"
                                disabled={updatingKey !== null}
                                onClick={() =>
                                  void handleUpdateStatus(
                                    "inquiry",
                                    inquiry.id,
                                    "read"
                                  )
                                }
                                className="rounded-full border border-[#13222E]/15 bg-[#FAFBFC] px-3.5 py-1.5 text-xs font-semibold text-[#13222E] transition hover:border-[#0E6B6B] hover:text-[#0E6B6B] cursor-pointer"
                              >
                                {t.admin.inquiryMarkRead}
                              </button>
                            )}
                            {inquiry.status !== "replied" && (
                              <button
                                type="button"
                                disabled={updatingKey !== null}
                                onClick={() =>
                                  void handleUpdateStatus(
                                    "inquiry",
                                    inquiry.id,
                                    "replied"
                                  )
                                }
                                className="rounded-full border border-[#0E6B6B]/25 bg-[#ECF5F3] px-3.5 py-1.5 text-xs font-semibold text-[#0E6B6B] transition hover:bg-[#0E6B6B] hover:text-white cursor-pointer"
                              >
                                {t.admin.inquiryMarkReplied}
                              </button>
                            )}
                            {waDigits && (
                              <a
                                href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                                  `Bonjour ${inquiry.sender_name}, suite à votre message au Cabinet Dentaire d'Akwa (Dr Tatiana Tayou) : `
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#0E6B6B] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#094E4E]"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                {t.admin.inquiryWhatsApp}
                              </a>
                            )}
                          </div>
                        </div>
                        <p className="mt-4 rounded-2xl bg-[#FAFBFC] p-4 text-sm leading-relaxed text-[#13222E] border border-[#13222E]/6">
                          {inquiry.message}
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
