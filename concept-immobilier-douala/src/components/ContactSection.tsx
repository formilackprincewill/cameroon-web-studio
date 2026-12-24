'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { BUSINESS_CONTACT } from '@/lib/supabase';
import type { Locale } from '@/lib/properties';
import type { SiteCopy } from '@/lib/i18n';

interface ContactSectionProps {
  locale: Locale;
  copy: SiteCopy['contact'];
}

export function ContactSection({ locale, copy }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(copy.subjectOptions[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSubject((prev) =>
      copy.subjectOptions.includes(prev) ? prev : copy.subjectOptions[0]
    );
  }, [copy.subjectOptions]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: name.trim(),
          customer_phone: phone.trim(),
          customer_email: email.trim(),
          subject,
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            (locale === 'fr'
              ? 'Veuillez vérifier vos informations avant envoi.'
              : 'Please review your details before submitting.')
        );
        return;
      }

      setSent(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setError(
        locale === 'fr'
          ? 'Erreur réseau. Contactez-nous directement sur WhatsApp.'
          : 'Network error. Please reach us directly on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-b border-[#141413]/10 bg-[#F9F8F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A8834B]">
            {copy.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#141413] sm:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5D5850] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Office Information Card */}
          <div className="flex flex-col justify-between border border-[#141413]/12 bg-[#ECE8E0]/65 p-7 sm:p-9 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8834B]">
                {copy.officeTitle}
              </p>

              {/* MINHDU Official Accreditation Block */}
              <div className="mt-5 border border-[#A8834B]/40 bg-[#141413] p-5 text-[#F9F8F5]">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A8834B]">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>{copy.accreditationTitle}</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#ECE8E0]/80">
                  {copy.accreditationBody}
                </p>
              </div>

              <dl className="mt-7 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A8834B]" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D5850]">
                      {copy.addressLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-[#141413]">
                      {BUSINESS_CONTACT.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A8834B]" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D5850]">
                      {copy.directLineLabel}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS_CONTACT.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#141413] underline decoration-[#A8834B]/60 underline-offset-4 hover:text-[#A8834B]"
                      >
                        {BUSINESS_CONTACT.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A8834B]" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D5850]">
                      {copy.emailLabel}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${BUSINESS_CONTACT.email}`}
                        className="font-medium text-[#141413] underline decoration-[#A8834B]/60 underline-offset-4 hover:text-[#A8834B]"
                      >
                        {BUSINESS_CONTACT.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A8834B]" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D5850]">
                      {copy.hoursLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-[#141413]">
                      {copy.hoursValue}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-[#141413]/10 pt-5 text-xs text-[#5D5850]">
              Bonapriso · Rue Dominique Savio (Primaire) · Douala, Cameroun
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="border border-[#141413]/12 bg-white p-7 sm:p-9 lg:col-span-7">
            <h3 className="font-serif text-2xl font-semibold text-[#141413]">
              {copy.formTitle}
            </h3>

            {sent ? (
              <div className="mt-6 border border-emerald-700/25 bg-emerald-50/60 p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-900">
                  <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                  <span>{copy.successTitle}</span>
                </div>
                <p className="mt-2 text-sm text-emerald-900/80">
                  {copy.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 border border-[#141413] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#141413] hover:bg-[#141413] hover:text-[#F9F8F5]"
                >
                  {copy.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-xs text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                      {copy.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-[#141413]/20 bg-[#F9F8F5]/60 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#A8834B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                      {copy.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      required
                      minLength={6}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+237 6 ..."
                      className="w-full border border-[#141413]/20 bg-[#F9F8F5]/60 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#A8834B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                      {copy.emailFieldLabel} *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-[#141413]/20 bg-[#F9F8F5]/60 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#A8834B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                      {copy.subjectLabel} *
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full border border-[#141413]/20 bg-[#F9F8F5]/60 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#A8834B] focus:bg-white focus:outline-none"
                    >
                      {copy.subjectOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]">
                    {copy.messageLabel} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    minLength={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.messagePlaceholder}
                    className="w-full border border-[#141413]/20 bg-[#F9F8F5]/60 px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#5D5850]/55 focus:border-[#A8834B] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#141413] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F9F8F5] transition-colors hover:bg-[#A8834B] disabled:opacity-55"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {copy.submitting}
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      {copy.submitBtn}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
