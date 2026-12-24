'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  ArrowLeft,
  RefreshCw,
  LogOut,
  FolderKanban,
  KeyRound,
  Compass,
  Mail,
  Loader2,
  AlertCircle,
  Globe2,
  Wallet,
  Check,
  Clock3,
  CheckCheck,
  XCircle,
  Phone,
} from 'lucide-react';
import { COPY } from '@/lib/i18n';
import { formatCurrency, type Currency, type Locale } from '@/lib/properties';

interface StudioRecordRow {
  id: string;
  booking_code?: string;
  record_kind?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string;
  selection_title?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  quantity_or_guests?: number;
  status?: string;
  notes?: string;
  created_at?: string;
  metadata?: {
    service?: string;
    origin?: string;
    budget_xaf?: number;
    property?: string;
    preferred_language?: string;
  } | null;
}

interface InquiryRow {
  id: string;
  customer_name?: string;
  name?: string;
  full_name?: string;
  customer_phone?: string;
  phone?: string;
  customer_email?: string;
  email?: string;
  subject?: string;
  message?: string;
  status?: string;
  created_at?: string;
}

function getStatusClasses(status?: string): string {
  switch (status) {
    case 'confirmed':
      return 'border-emerald-700/30 bg-emerald-50 text-emerald-800';
    case 'in_progress':
    case 'contacted':
      return 'border-[#A8834B]/45 bg-[#A8834B]/15 text-[#8A6A38]';
    case 'completed':
    case 'resolved':
      return 'border-[#141413]/25 bg-[#141413] text-[#F9F8F5]';
    case 'cancelled':
      return 'border-red-300 bg-red-50 text-red-700';
    default:
      return 'border-amber-600/30 bg-amber-50 text-amber-900';
  }
}

export function AdminPortal() {
  const [locale, setLocale] = useState<Locale>('fr');
  const [currency, setCurrency] = useState<Currency>('XAF');

  const [pinInput, setPinInput] = useState('');
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [records, setRecords] = useState<StudioRecordRow[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [activeSection, setActiveSection] = useState<'records' | 'inquiries'>('records');
  const [kindFilter, setKindFilter] = useState<'all' | 'viewing' | 'management'>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const copy = COPY[locale];
  const adminCopy = copy.admin;

  async function fetchDashboard(pin: string, isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setAuthError(null);
    setActionError(null);

    try {
      const res = await fetch('/api/admin/dashboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        records?: StudioRecordRow[];
        inquiries?: InquiryRow[];
        error?: string;
      };

      if (!res.ok || !data.ok) {
        if (!isRefresh) {
          setActivePin(null);
          setAuthError(data.error || adminCopy.invalidPin);
        } else {
          setActionError(data.error || adminCopy.invalidPin);
        }
        return;
      }

      setActivePin(pin);
      setRecords(Array.isArray(data.records) ? data.records : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
    } catch {
      const msg =
        locale === 'fr'
          ? 'Impossible de contacter le serveur Supabase.'
          : 'Unable to reach dashboard backend.';
      if (!isRefresh) {
        setAuthError(msg);
      } else {
        setActionError(msg);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  async function handleUnlock(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pinInput.trim()) return;
    await fetchDashboard(pinInput.trim(), false);
  }

  async function handleStatusChange(
    recordType: 'record' | 'inquiry',
    id: string,
    status: string
  ) {
    if (!activePin) return;
    setUpdatingId(`${recordType}:${id}`);
    setActionError(null);

    try {
      const res = await fetch('/api/admin/status', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setActionError(data.error || 'Status update failed.');
        return;
      }

      if (recordType === 'record') {
        setRecords((prev) =>
          prev.map((row) => (row.id === id ? { ...row, status } : row))
        );
      } else {
        setInquiries((prev) =>
          prev.map((row) => (row.id === id ? { ...row, status } : row))
        );
      }
    } catch {
      setActionError(
        locale === 'fr'
          ? 'Erreur réseau lors de la mise à jour du statut.'
          : 'Network error while updating status.'
      );
    } finally {
      setUpdatingId(null);
    }
  }

  const viewingCount = records.filter((r) => r.record_kind === 'viewing').length;
  const managementCount = records.filter(
    (r) => r.record_kind === 'management'
  ).length;
  const filteredRecords =
    kindFilter === 'all'
      ? records
      : records.filter((r) => r.record_kind === kindFilter);

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#141413]">
      {/* Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[#141413]/10 bg-[#141413] text-[#F9F8F5]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ECE8E0] transition-colors hover:border-[#A8834B] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {adminCopy.backToSite}
            </Link>
            <div>
              <p className="font-serif text-lg font-medium text-white sm:text-xl">
                Concept Immobilier{' '}
                <span className="italic text-[#A8834B]">&amp; Design</span>
              </p>
              <p className="flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#ECE8E0]/65">
                <ShieldCheck className="h-3 w-3 text-[#A8834B]" />
                {adminCopy.eyebrow}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* FR / EN Toggle */}
            <div className="flex items-center border border-white/15 bg-white/5 p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setLocale('fr')}
                className={`px-2.5 py-1 ${
                  locale === 'fr'
                    ? 'bg-[#F9F8F5] text-[#141413]'
                    : 'text-[#ECE8E0]/70 hover:text-white'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`px-2.5 py-1 ${
                  locale === 'en'
                    ? 'bg-[#F9F8F5] text-[#141413]'
                    : 'text-[#ECE8E0]/70 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* XAF / EUR Toggle */}
            <div className="flex items-center border border-white/15 bg-white/5 p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setCurrency('XAF')}
                className={`px-2.5 py-1 ${
                  currency === 'XAF'
                    ? 'bg-[#A8834B] text-[#F9F8F5]'
                    : 'text-[#ECE8E0]/70 hover:text-white'
                }`}
              >
                XAF
              </button>
              <button
                type="button"
                onClick={() => setCurrency('EUR')}
                className={`px-2.5 py-1 ${
                  currency === 'EUR'
                    ? 'bg-[#A8834B] text-[#F9F8F5]'
                    : 'text-[#ECE8E0]/70 hover:text-white'
                }`}
              >
                EUR
              </button>
            </div>

            {activePin && (
              <>
                <button
                  type="button"
                  onClick={() => void fetchDashboard(activePin, true)}
                  disabled={refreshing}
                  className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ECE8E0] hover:border-[#A8834B] hover:text-white disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                  />
                  <span className="hidden sm:inline">{adminCopy.refresh}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePin(null);
                    setPinInput('');
                    setRecords([]);
                    setInquiries([]);
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#A8834B] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F9F8F5] hover:bg-[#8A6A38]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{adminCopy.signOut}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!activePin ? (
          /* PIN Gate Screen */
          <div className="mx-auto max-w-md border border-[#141413]/15 bg-white p-8 shadow-sm sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center border border-[#A8834B]/45 bg-[#141413] text-[#A8834B]">
              <Lock className="h-5 w-5" />
            </div>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A8834B]">
              Bonapriso · MINHDU
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#141413]">
              {adminCopy.pinTitle}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#5D5850]">
              {adminCopy.pinSubtitle}
            </p>

            <div className="mt-5 border border-[#A8834B]/35 bg-[#ECE8E0]/75 px-4 py-2.5 font-mono text-xs font-semibold text-[#141413]">
              {adminCopy.demoPinNotice}
            </div>

            {authError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2 border border-red-300 bg-red-50 p-3 text-xs text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleUnlock} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#141413]">
                  {adminCopy.pinPlaceholder}
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="••••"
                  className="w-full border border-[#141413]/25 bg-[#F9F8F5] px-4 py-3 text-center font-mono text-lg tracking-[0.4em] text-[#141413] focus:border-[#A8834B] focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#141413] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F9F8F5] transition-colors hover:bg-[#A8834B] disabled:opacity-55"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {adminCopy.unlocking}
                  </>
                ) : (
                  adminCopy.unlockBtn
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Unlocked Agency Portal */
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-[#141413] sm:text-4xl">
                {adminCopy.title}
              </h1>
              <p className="mt-1.5 text-sm text-[#5D5850]">{adminCopy.subtitle}</p>
            </div>

            {actionError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-xs text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{actionError}</span>
              </div>
            )}

            {/* 4 KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="border border-[#141413]/12 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5D5850]">
                    {adminCopy.kpis.totalRecords}
                  </p>
                  <FolderKanban className="h-4 w-4 text-[#A8834B]" />
                </div>
                <p className="mt-3 font-serif text-4xl font-semibold text-[#141413]">
                  {records.length}
                </p>
              </div>

              <div className="border border-[#141413]/12 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5D5850]">
                    {adminCopy.kpis.viewings}
                  </p>
                  <KeyRound className="h-4 w-4 text-[#A8834B]" />
                </div>
                <p className="mt-3 font-serif text-4xl font-semibold text-[#141413]">
                  {viewingCount}
                </p>
              </div>

              <div className="border border-[#141413]/12 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5D5850]">
                    {adminCopy.kpis.management}
                  </p>
                  <Compass className="h-4 w-4 text-[#A8834B]" />
                </div>
                <p className="mt-3 font-serif text-4xl font-semibold text-[#141413]">
                  {managementCount}
                </p>
              </div>

              <div className="border border-[#141413]/12 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5D5850]">
                    {adminCopy.kpis.inquiries}
                  </p>
                  <Mail className="h-4 w-4 text-[#A8834B]" />
                </div>
                <p className="mt-3 font-serif text-4xl font-semibold text-[#141413]">
                  {inquiries.length}
                </p>
              </div>
            </div>

            {/* Section Switcher + Filters */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#141413]/12 pb-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveSection('records')}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    activeSection === 'records'
                      ? 'bg-[#141413] text-[#F9F8F5]'
                      : 'border border-[#141413]/15 bg-white text-[#5D5850] hover:text-[#141413]'
                  }`}
                >
                  {adminCopy.tabs.records} ({records.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('inquiries')}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    activeSection === 'inquiries'
                      ? 'bg-[#141413] text-[#F9F8F5]'
                      : 'border border-[#141413]/15 bg-white text-[#5D5850] hover:text-[#141413]'
                  }`}
                >
                  {adminCopy.tabs.inquiries} ({inquiries.length})
                </button>
              </div>

              {activeSection === 'records' && (
                <div className="flex flex-wrap gap-1.5 border border-[#141413]/12 bg-[#ECE8E0]/75 p-1">
                  {(['all', 'viewing', 'management'] as const).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setKindFilter(key)}
                      className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                        kindFilter === key
                          ? 'bg-[#A8834B] text-[#F9F8F5]'
                          : 'text-[#5D5850] hover:text-[#141413]'
                      }`}
                    >
                      {adminCopy.filters[key]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {activeSection === 'records' ? (
              /* Filterable Dossiers Table */
              <div className="overflow-x-auto border border-[#141413]/12 bg-white">
                {filteredRecords.length === 0 ? (
                  <p className="p-10 text-center text-sm text-[#5D5850]">
                    {adminCopy.emptyRecords}
                  </p>
                ) : (
                  <table className="w-full min-w-[920px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#141413]/12 bg-[#ECE8E0]/60 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D5850]">
                        <th className="px-4 py-3.5">{adminCopy.columns.code}</th>
                        <th className="px-4 py-3.5">{adminCopy.columns.client}</th>
                        <th className="px-4 py-3.5">{adminCopy.columns.selection}</th>
                        <th className="px-4 py-3.5">{adminCopy.columns.schedule}</th>
                        <th className="px-4 py-3.5">{adminCopy.columns.originBudget}</th>
                        <th className="px-4 py-3.5">{adminCopy.columns.status}</th>
                        <th className="px-4 py-3.5">{adminCopy.columns.actions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#141413]/10">
                      {filteredRecords.map((row) => {
                        const isBusy = updatingId === `record:${row.id}`;
                        const budget =
                          typeof row.metadata?.budget_xaf === 'number'
                            ? row.metadata.budget_xaf
                            : 0;
                        const kindLabel =
                          row.record_kind === 'management'
                            ? copy.tracker.kinds.management
                            : copy.tracker.kinds.viewing;

                        return (
                          <tr
                            key={row.id}
                            className="align-top transition-colors hover:bg-[#F9F8F5]/70"
                          >
                            <td className="px-4 py-4">
                              <p className="font-mono text-xs font-semibold text-[#141413]">
                                {row.booking_code || row.id.slice(0, 8)}
                              </p>
                              <span
                                className={`mt-1.5 inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                                  row.record_kind === 'management'
                                    ? 'bg-[#A8834B]/15 text-[#8A6A38]'
                                    : 'bg-[#141413]/10 text-[#141413]'
                                }`}
                              >
                                {kindLabel}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              <p className="font-medium text-[#141413]">
                                {row.customer_name || '—'}
                              </p>
                              <p className="mt-0.5 text-xs text-[#5D5850]">
                                {row.customer_phone || '—'}
                              </p>
                              <p className="text-xs text-[#5D5850]">
                                {row.customer_email || ''}
                              </p>
                            </td>
                            <td className="max-w-xs px-4 py-4">
                              <p className="font-medium text-[#141413]">
                                {row.selection_title || '—'}
                              </p>
                              {row.metadata?.service && (
                                <p className="mt-0.5 text-xs text-[#A8834B]">
                                  {row.metadata.service}
                                </p>
                              )}
                              {row.notes && (
                                <p className="mt-1 line-clamp-2 text-xs text-[#5D5850]">
                                  {row.notes}
                                </p>
                              )}
                            </td>
                            <td className="whitespace-nowrap px-4 py-4 text-xs text-[#141413]">
                              <p className="font-medium">
                                {row.scheduled_date || '—'}
                              </p>
                              <p className="mt-0.5 text-[#5D5850]">
                                {row.scheduled_time || ''}
                              </p>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex flex-col gap-1.5">
                                <span className="inline-flex w-fit items-center gap-1 bg-[#ECE8E0] px-2 py-0.5 text-[11px] font-medium text-[#141413]">
                                  <Globe2 className="h-3 w-3 text-[#A8834B]" />
                                  {row.metadata?.origin || 'Douala'}
                                </span>
                                <span className="inline-flex w-fit items-center gap-1 border border-[#A8834B]/30 bg-[#F9F8F5] px-2 py-0.5 text-[11px] font-semibold text-[#141413]">
                                  <Wallet className="h-3 w-3 text-[#A8834B]" />
                                  {formatCurrency(budget, currency, locale)}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <span
                                className={`inline-block whitespace-nowrap border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${getStatusClasses(
                                  row.status
                                )}`}
                              >
                                {copy.tracker.statuses[row.status ?? 'pending'] ??
                                  row.status}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex flex-wrap gap-1.5">
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleStatusChange(
                                      'record',
                                      row.id,
                                      'confirmed'
                                    )
                                  }
                                  className="inline-flex items-center gap-1 border border-emerald-700/35 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-700 hover:text-white disabled:opacity-40"
                                >
                                  <Check className="h-3 w-3" />
                                  {adminCopy.actions.confirm}
                                </button>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleStatusChange(
                                      'record',
                                      row.id,
                                      'in_progress'
                                    )
                                  }
                                  className="inline-flex items-center gap-1 border border-[#A8834B]/45 bg-[#A8834B]/10 px-2.5 py-1 text-[11px] font-semibold text-[#8A6A38] hover:bg-[#A8834B] hover:text-white disabled:opacity-40"
                                >
                                  <Clock3 className="h-3 w-3" />
                                  {adminCopy.actions.inProgress}
                                </button>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleStatusChange(
                                      'record',
                                      row.id,
                                      'completed'
                                    )
                                  }
                                  className="inline-flex items-center gap-1 border border-[#141413]/30 bg-[#141413]/5 px-2.5 py-1 text-[11px] font-semibold text-[#141413] hover:bg-[#141413] hover:text-white disabled:opacity-40"
                                >
                                  <CheckCheck className="h-3 w-3" />
                                  {adminCopy.actions.complete}
                                </button>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleStatusChange(
                                      'record',
                                      row.id,
                                      'cancelled'
                                    )
                                  }
                                  className="inline-flex items-center gap-1 border border-red-300 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-700 hover:text-white disabled:opacity-40"
                                >
                                  <XCircle className="h-3 w-3" />
                                  {adminCopy.actions.cancel}
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            ) : (
              /* Inquiries Inbox */
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="border border-[#141413]/12 bg-white p-10 text-center text-sm text-[#5D5850]">
                    {adminCopy.emptyInquiries}
                  </div>
                ) : (
                  inquiries.map((inq) => {
                    const isBusy = updatingId === `inquiry:${inq.id}`;
                    const senderName =
                      inq.customer_name || inq.full_name || inq.name || 'Client';
                    const senderPhone = inq.customer_phone || inq.phone || '';
                    const senderEmail = inq.customer_email || inq.email || '';

                    return (
                      <div
                        key={inq.id}
                        className="border border-[#141413]/12 bg-white p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3 className="font-serif text-xl font-semibold text-[#141413]">
                                {inq.subject || 'Demande Client'}
                              </h3>
                              <span
                                className={`border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${getStatusClasses(
                                  inq.status
                                )}`}
                              >
                                {copy.tracker.statuses[inq.status ?? 'new'] ??
                                  inq.status}
                              </span>
                            </div>
                            <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-[#5D5850]">
                              <span className="font-semibold text-[#141413]">
                                {senderName}
                              </span>
                              {senderPhone && (
                                <span className="inline-flex items-center gap-1">
                                  <Phone className="h-3 w-3 text-[#A8834B]" />
                                  {senderPhone}
                                </span>
                              )}
                              {senderEmail && <span>{senderEmail}</span>}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleStatusChange(
                                  'inquiry',
                                  inq.id,
                                  'contacted'
                                )
                              }
                              className="border border-[#A8834B]/45 bg-[#A8834B]/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8A6A38] hover:bg-[#A8834B] hover:text-white disabled:opacity-40"
                            >
                              {adminCopy.actions.markContacted}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleStatusChange(
                                  'inquiry',
                                  inq.id,
                                  'resolved'
                                )
                              }
                              className="border border-[#141413]/25 bg-[#141413]/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141413] hover:bg-[#141413] hover:text-white disabled:opacity-40"
                            >
                              {adminCopy.actions.markResolved}
                            </button>
                          </div>
                        </div>

                        <p className="mt-4 whitespace-pre-line border-t border-[#141413]/8 pt-4 text-sm leading-relaxed text-[#5D5850]">
                          {inq.message}
                        </p>
                      </div>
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
