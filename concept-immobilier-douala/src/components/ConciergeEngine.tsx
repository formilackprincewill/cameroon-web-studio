'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  Calendar,
  Clock,
  KeyRound,
  Compass,
  CheckCircle2,
  MessageCircle,
  Loader2,
  AlertCircle,
  Search,
} from 'lucide-react';
import {
  CURATED_PROPERTIES,
  formatCurrency,
  type Currency,
  type Locale,
} from '@/lib/properties';
import type { SiteCopy } from '@/lib/i18n';

interface ConciergeEngineProps {
  locale: Locale;
  currency: Currency;
  copy: SiteCopy['concierge'];
  selectedPropertyTitle: string;
  activeTabSignal: { tab: 'viewing' | 'management'; tick: number };
  onTrackCode: (code: string) => void;
}

interface SubmissionSuccess {
  booking_code: string;
  record_kind: 'viewing' | 'management';
  selection_title: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  return tomorrow.toISOString().split('T')[0] ?? '2026-12-26';
}

export function ConciergeEngine({
  locale,
  currency,
  copy,
  selectedPropertyTitle,
  activeTabSignal,
  onTrackCode,
}: ConciergeEngineProps) {
  const [tab, setTab] = useState<'viewing' | 'management'>('viewing');
  const [propertySelection, setPropertySelection] = useState<string>(
    selectedPropertyTitle || CURATED_PROPERTIES[0].title[locale]
  );
  const [managementService, setManagementService] = useState<string>(
    copy.managementServices[0]
  );
  const [managementPropertyDesc, setManagementPropertyDesc] = useState<string>('');
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>('10:30');
  const [guests, setGuests] = useState<number>(2);
  const [origin, setOrigin] = useState<string>(copy.origins[0]);
  const [budgetXaf, setBudgetXaf] = useState<string>('1200000');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (selectedPropertyTitle) {
      setPropertySelection(selectedPropertyTitle);
      setSuccess(null);
    }
  }, [selectedPropertyTitle]);

  useEffect(() => {
    if (activeTabSignal.tick > 0) {
      setTab(activeTabSignal.tab);
      setSuccess(null);
    }
  }, [activeTabSignal]);

  useEffect(() => {
    setOrigin((prev) =>
      copy.origins.includes(prev) ? prev : copy.origins[0]
    );
    setManagementService((prev) =>
      copy.managementServices.includes(prev) ? prev : copy.managementServices[0]
    );
  }, [copy.origins, copy.managementServices]);

  const numericBudget = Number(budgetXaf.replace(/\s+/g, '')) || 0;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    const isViewing = tab === 'viewing';
    const selectionTitle = isViewing
      ? propertySelection
      : `${managementService} — ${managementPropertyDesc.trim() || 'Bonapriso, Douala'}`;

    const payload = {
      record_kind: tab,
      customer_name: customerName.trim(),
      customer_phone: customerPhone.trim(),
      customer_email: customerEmail.trim(),
      selection_title: selectionTitle,
      scheduled_date: scheduledDate,
      scheduled_time: scheduledTime,
      quantity_or_guests: isViewing ? guests : 1,
      metadata: {
        service: isViewing
          ? locale === 'fr'
            ? 'Visite Privée Accompagnée'
            : 'Private Guided Viewing'
          : managementService,
        origin,
        budget_xaf: numericBudget,
        property: isViewing
          ? propertySelection
          : managementPropertyDesc.trim() || 'Bonapriso, Douala',
        preferred_language: locale,
      },
      notes: notes.trim(),
    };

    try {
      const response = await fetch('/api/records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        booking_code?: string;
        record_kind?: 'viewing' | 'management';
        selection_title?: string;
        scheduled_date?: string;
        scheduled_time?: string;
        whatsapp_url?: string;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.booking_code) {
        setErrorMessage(
          data.error ||
            (locale === 'fr'
              ? 'Veuillez vérifier tous les champs obligatoires.'
              : 'Please verify all required fields.')
        );
        return;
      }

      setSuccess({
        booking_code: data.booking_code,
        record_kind: data.record_kind ?? tab,
        selection_title: data.selection_title ?? selectionTitle,
        scheduled_date: data.scheduled_date ?? scheduledDate,
        scheduled_time: data.scheduled_time ?? scheduledTime,
        whatsapp_url: data.whatsapp_url ?? 'https://wa.me/237695003595',
      });
    } catch {
      setErrorMessage(
        locale === 'fr'
          ? 'Impossible de contacter le serveur. Veuillez réessayer ou utiliser WhatsApp.'
          : 'Unable to reach server. Please try again or reach us via WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="concierge"
      className="relative border-b border-[#141413]/10 bg-[#141413] py-20 text-[#F9F8F5] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A8834B]">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-white sm:text-5xl">
              {copy.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#ECE8E0]/75 sm:text-base">
              {copy.subtitle}
            </p>

            {/* Mode Switch Cards */}
            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setTab('viewing');
                  setSuccess(null);
                  setErrorMessage(null);
                }}
                className={`w-full border p-5 text-left transition-all ${
                  tab === 'viewing'
                    ? 'border-[#A8834B] bg-[#A8834B]/15 text-white'
                    : 'border-white/15 bg-white/[0.03] text-[#ECE8E0]/80 hover:border-white/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <KeyRound className="h-5 w-5 text-[#A8834B]" />
                  <span className="font-serif text-xl font-medium">
                    {copy.tabViewing}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#ECE8E0]/70">
                  {copy.tabViewingDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTab('management');
                  setSuccess(null);
                  setErrorMessage(null);
                }}
                className={`w-full border p-5 text-left transition-all ${
                  tab === 'management'
                    ? 'border-[#A8834B] bg-[#A8834B]/15 text-white'
                    : 'border-white/15 bg-white/[0.03] text-[#ECE8E0]/80 hover:border-white/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Compass className="h-5 w-5 text-[#A8834B]" />
                  <span className="font-serif text-xl font-medium">
                    {copy.tabManagement}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#ECE8E0]/70">
                  {copy.tabManagementDesc}
                </p>
              </button>
            </div>

            {/* Subtle architectural reassurance */}
            <div className="mt-8 border-t border-white/10 pt-6 text-xs text-[#ECE8E0]/65">
              <p className="font-semibold uppercase tracking-[0.18em] text-[#A8834B]">
                Bonapriso · Douala · Diaspora
              </p>
              <p className="mt-2 leading-relaxed">
                {locale === 'fr'
                  ? 'Chaque dossier génère une référence unique CID-2026-XXXX suivie directement par nos conseillers agréés MINHDU.'
                  : 'Every request issues an official CID-2026-XXXX dossier reference handled directly by our MINHDU-accredited advisors.'}
              </p>
            </div>
          </div>

          {/* Right Form / Confirmation Card */}
          <div className="lg:col-span-7">
            <div className="border border-white/12 bg-[#F9F8F5] p-6 text-[#141413] shadow-2xl sm:p-9">
              {success ? (
                <div className="py-4">
                  <div className="inline-flex items-center gap-2 border border-[#A8834B]/40 bg-[#ECE8E0] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]">
                    <CheckCircle2 className="h-4 w-4 text-[#A8834B]" />
                    {copy.successTitle}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#5D5850]">
                    {copy.successSubtitle}
                  </p>

                  <div className="mt-6 border border-[#A8834B]/45 bg-[#141413] p-6 text-[#F9F8F5]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A8834B]">
                      {copy.codeLabel}
                    </p>
                    <p className="mt-2 font-mono text-3xl font-semibold tracking-widest text-white sm:text-4xl">
                      {success.booking_code}
                    </p>
                    <div className="mt-4 grid gap-2 border-t border-white/10 pt-4 text-xs text-[#ECE8E0]/85 sm:grid-cols-2">
                      <div>
                        <span className="text-[#A8834B]">Objet : </span>
                        {success.selection_title}
                      </div>
                      <div>
                        <span className="text-[#A8834B]">Rendez-vous : </span>
                        {success.scheduled_date} · {success.scheduled_time}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={success.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 bg-[#A8834B] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F9F8F5] transition-colors hover:bg-[#8A6A38]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {copy.whatsappCta}
                    </a>
                    <button
                      type="button"
                      onClick={() => onTrackCode(success.booking_code)}
                      className="inline-flex items-center justify-center gap-2 border border-[#141413] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#F9F8F5]"
                    >
                      <Search className="h-4 w-4" />
                      {copy.trackDossierBtn}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSuccess(null);
                      setNotes('');
                    }}
                    className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#5D5850] underline underline-offset-4 hover:text-[#141413]"
                  >
                    {copy.newRequest}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-[#141413]/10 pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8834B]">
                        {tab === 'viewing' ? 'MODE 01 · VISITE' : 'MODE 02 · PATRIMOINE & DESIGN'}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#141413]">
                        {tab === 'viewing' ? copy.tabViewing : copy.tabManagement}
                      </h3>
                    </div>
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-xs text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {tab === 'viewing' ? (
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                        {copy.fields.property} *
                      </label>
                      <select
                        value={propertySelection}
                        onChange={(e) => setPropertySelection(e.target.value)}
                        className="w-full border border-[#141413]/20 bg-white px-3.5 py-3 text-sm text-[#141413] focus:border-[#A8834B] focus:outline-none"
                      >
                        {CURATED_PROPERTIES.map((prop) => (
                          <option key={prop.id} value={prop.title[locale]}>
                            {prop.title[locale]} ({prop.reference})
                          </option>
                        ))}
                        <option
                          value={
                            locale === 'fr'
                              ? 'Recherche Sur Mesure — Bonapriso / Bonanjo / Akwa'
                              : 'Bespoke Property Search — Bonapriso / Bonanjo / Akwa'
                          }
                        >
                          {locale === 'fr'
                            ? 'Recherche Sur Mesure — Bonapriso / Bonanjo / Akwa'
                            : 'Bespoke Property Search — Bonapriso / Bonanjo / Akwa'}
                        </option>
                      </select>
                    </div>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                          {copy.fields.service} *
                        </label>
                        <select
                          value={managementService}
                          onChange={(e) => setManagementService(e.target.value)}
                          className="w-full border border-[#141413]/20 bg-white px-3.5 py-3 text-sm text-[#141413] focus:border-[#A8834B] focus:outline-none"
                        >
                          {copy.managementServices.map((srv) => (
                            <option key={srv} value={srv}>
                              {srv}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                          {copy.fields.propertyLocation} *
                        </label>
                        <input
                          type="text"
                          required
                          value={managementPropertyDesc}
                          onChange={(e) => setManagementPropertyDesc(e.target.value)}
                          placeholder={copy.fields.propertyLocationPlaceholder}
                          className="w-full border border-[#141413]/20 bg-white px-3.5 py-3 text-sm text-[#141413] placeholder:text-[#5D5850]/60 focus:border-[#A8834B] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Date, Time, Guests */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                        <Calendar className="h-3.5 w-3.5 text-[#A8834B]" />
                        {copy.fields.date} *
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full border border-[#141413]/20 bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#A8834B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                        <Clock className="h-3.5 w-3.5 text-[#A8834B]" />
                        {copy.fields.time} *
                      </label>
                      <select
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full border border-[#141413]/20 bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#A8834B] focus:outline-none"
                      >
                        {copy.timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                        {copy.fields.guests}
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={12}
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value) || 1)}
                        className="w-full border border-[#141413]/20 bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#A8834B] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Origin & Budget */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                        {copy.fields.origin} *
                      </label>
                      <select
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        className="w-full border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#A8834B] focus:outline-none"
                      >
                        {copy.origins.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                        {copy.fields.budget}
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={50000}
                        value={budgetXaf}
                        onChange={(e) => setBudgetXaf(e.target.value)}
                        className="w-full border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#A8834B] focus:outline-none"
                      />
                      <p className="mt-1 text-[11px] text-[#5D5850]">
                        ≈ {formatCurrency(numericBudget, currency === 'XAF' ? 'EUR' : 'XAF', locale)}
                      </p>
                    </div>
                  </div>

                  {/* Client Contact Info */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                        {copy.fields.name} *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Jean-Marc Mbarga"
                        className="w-full border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#5D5850]/50 focus:border-[#A8834B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                        {copy.fields.phone} *
                      </label>
                      <input
                        type="tel"
                        required
                        minLength={6}
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6 95 00 35 95"
                        className="w-full border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#5D5850]/50 focus:border-[#A8834B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                        {copy.fields.email} *
                      </label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="client@domaine.com"
                        className="w-full border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#5D5850]/50 focus:border-[#A8834B] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                      {copy.fields.notes}
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        tab === 'viewing'
                          ? copy.fields.notesPlaceholderViewing
                          : copy.fields.notesPlaceholderManagement
                      }
                      className="w-full border border-[#141413]/20 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#5D5850]/55 focus:border-[#A8834B] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#141413] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F9F8F5] transition-colors hover:bg-[#A8834B] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {copy.submitting}
                      </>
                    ) : tab === 'viewing' ? (
                      copy.submitViewing
                    ) : (
                      copy.submitManagement
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
