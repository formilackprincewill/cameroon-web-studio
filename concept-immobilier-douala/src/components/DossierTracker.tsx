'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Search, Loader2, AlertCircle, FileCheck2, Calendar, Globe2, Wallet } from 'lucide-react';
import { formatCurrency, type Currency, type Locale } from '@/lib/properties';
import type { SiteCopy } from '@/lib/i18n';

interface DossierTrackerProps {
  locale: Locale;
  currency: Currency;
  copy: SiteCopy['tracker'];
  externalCodeSignal: { code: string; tick: number };
}

interface LookupRecord {
  booking_code?: string;
  record_kind?: string;
  customer_name?: string;
  selection_title?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  status?: string;
  notes?: string;
  metadata?: {
    service?: string;
    origin?: string;
    budget_xaf?: number;
    property?: string;
    preferred_language?: string;
  } | null;
}

const DEMO_CHIPS = ['CID-2026-1801', 'CID-2026-1802'] as const;

function getStatusBadgeClasses(status?: string): string {
  switch (status) {
    case 'confirmed':
      return 'border-emerald-700/30 bg-emerald-50 text-emerald-800';
    case 'in_progress':
      return 'border-[#A8834B]/40 bg-[#A8834B]/15 text-[#8A6A38]';
    case 'completed':
      return 'border-[#141413]/25 bg-[#141413] text-[#F9F8F5]';
    case 'cancelled':
      return 'border-red-300 bg-red-50 text-red-700';
    default:
      return 'border-amber-600/30 bg-amber-50 text-amber-900';
  }
}

export function DossierTracker({
  locale,
  currency,
  copy,
  externalCodeSignal,
}: DossierTrackerProps) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setCode(cleaned);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = (await res.json()) as {
        found?: boolean;
        record?: LookupRecord;
        error?: string;
      };

      if (!res.ok || !data.found || !data.record) {
        setError(data.error || copy.notFound);
        return;
      }

      setRecord(data.record);
    } catch {
      setError(copy.notFound);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (externalCodeSignal.tick > 0 && externalCodeSignal.code) {
      void runLookup(externalCodeSignal.code);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalCodeSignal]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(code);
  }

  const budgetVal =
    typeof record?.metadata?.budget_xaf === 'number'
      ? record.metadata.budget_xaf
      : 0;

  return (
    <section
      id="suivi"
      className="border-b border-[#141413]/10 bg-[#ECE8E0]/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A8834B]">
            {copy.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#141413] sm:text-5xl">
            {copy.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5D5850] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-10 border border-[#141413]/12 bg-[#F9F8F5] p-6 shadow-sm sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8834B]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={copy.placeholder}
                className="w-full border border-[#141413]/20 bg-white py-3.5 pl-11 pr-4 font-mono text-sm tracking-wider text-[#141413] placeholder:font-sans placeholder:tracking-normal placeholder:text-[#5D5850]/55 focus:border-[#A8834B] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !code.trim()}
              className="inline-flex items-center justify-center gap-2 bg-[#141413] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F9F8F5] transition-colors hover:bg-[#A8834B] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {copy.searching}
                </>
              ) : (
                copy.searchBtn
              )}
            </button>
          </form>

          {/* Demo Dossier Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#5D5850]">
            <span>{copy.demoHint}</span>
            {DEMO_CHIPS.map((demoCode) => (
              <button
                key={demoCode}
                type="button"
                onClick={() => void runLookup(demoCode)}
                className="border border-[#A8834B]/40 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#141413] transition-colors hover:border-[#A8834B] hover:bg-[#A8834B] hover:text-[#F9F8F5]"
              >
                {demoCode}
              </button>
            ))}
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 border border-amber-700/25 bg-amber-50/70 p-4 text-xs text-[#141413]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A8834B]" />
              <span>{error}</span>
            </div>
          )}

          {record && (
            <div className="mt-6 border border-[#141413]/15 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#141413]/10 pb-4">
                <div className="flex items-center gap-3">
                  <FileCheck2 className="h-5 w-5 text-[#A8834B]" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#5D5850]">
                      {copy.labels.code}
                    </p>
                    <p className="font-mono text-lg font-semibold text-[#141413]">
                      {record.booking_code}
                    </p>
                  </div>
                </div>
                <span
                  className={`border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${getStatusBadgeClasses(
                    record.status
                  )}`}
                >
                  {copy.statuses[record.status ?? 'pending'] ?? record.status}
                </span>
              </div>

              <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#5D5850]">
                    {copy.labels.type}
                  </p>
                  <p className="mt-1 font-medium text-[#141413]">
                    {record.record_kind === 'management'
                      ? copy.kinds.management
                      : copy.kinds.viewing}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#5D5850]">
                    {copy.labels.client}
                  </p>
                  <p className="mt-1 font-medium text-[#141413]">
                    {record.customer_name || '—'}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#5D5850]">
                    <Calendar className="h-3 w-3 text-[#A8834B]" />
                    {copy.labels.schedule}
                  </p>
                  <p className="mt-1 font-medium text-[#141413]">
                    {record.scheduled_date || '—'}{' '}
                    {record.scheduled_time ? `· ${record.scheduled_time}` : ''}
                  </p>
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#5D5850]">
                    {copy.labels.selection}
                  </p>
                  <p className="mt-1 font-medium text-[#141413]">
                    {record.selection_title || '—'}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#5D5850]">
                    <Globe2 className="h-3 w-3 text-[#A8834B]" />
                    {copy.labels.origin}
                  </p>
                  <p className="mt-1 font-medium text-[#141413]">
                    {record.metadata?.origin || 'Douala'}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#5D5850]">
                    <Wallet className="h-3 w-3 text-[#A8834B]" />
                    {copy.labels.budget}
                  </p>
                  <p className="mt-1 font-medium text-[#141413]">
                    {formatCurrency(budgetVal, currency, locale)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
