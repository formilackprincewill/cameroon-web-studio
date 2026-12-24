"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Globe2,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { BUSINESS, type Dictionary } from "@/lib/i18n";
import type { Language } from "@/lib/units";

interface ContactSectionProps {
  lang: Language;
  t: Dictionary;
}

export default function ContactSection({ lang, t }: ContactSectionProps) {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSent(false);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName,
          sender_phone: senderPhone,
          sender_email: senderEmail,
          subject:
            subject.trim() ||
            (lang === "fr"
              ? "Demande d'information — Résidence Tiffany"
              : "General Inquiry — Résidence Tiffany"),
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const firstIssue = data?.issues
          ? Object.values(data.issues as Record<string, string[]>)[0]?.[0]
          : null;
        setError(firstIssue ?? data?.error ?? t.contact.errorFallback);
        return;
      }

      setSent(true);
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setError(t.contact.errorFallback);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-[#E2DDD5] bg-[#EFECE6] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A6814C]">
              {t.contact.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-4xl font-medium text-[#141414] sm:text-5xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A4640]">
              {t.contact.subtitle}
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4 rounded-2xl border border-[#DDD6CA] bg-[#F9F8F6] p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#141414] text-[#D5B582]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7A746B]">
                    {t.contact.addressLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#141414]">
                    {lang === "fr" ? BUSINESS.locationFr : BUSINESS.locationEn}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#DDD6CA] bg-[#F9F8F6] p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#141414] text-[#D5B582]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7A746B]">
                    {t.contact.hoursLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#141414]">
                    {lang === "fr" ? BUSINESS.hoursFr : BUSINESS.hoursEn}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DDD6CA] bg-[#F9F8F6] p-5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#7A746B]">
                    <Phone className="h-3.5 w-3.5 text-[#A6814C]" />
                    {t.contact.cmDeskLabel}
                  </p>
                  <a
                    href="tel:+237674880927"
                    className="mt-2 block text-sm font-semibold text-[#141414] hover:text-[#A6814C]"
                  >
                    {BUSINESS.cmPhonePrimary}
                  </a>
                  <a
                    href="tel:+237677966455"
                    className="mt-1 block text-xs font-medium text-[#555049] hover:text-[#A6814C]"
                  >
                    {BUSINESS.cmPhoneSecondary}
                  </a>
                </div>

                <div className="rounded-2xl border border-[#DDD6CA] bg-[#F9F8F6] p-5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#7A746B]">
                    <Globe2 className="h-3.5 w-3.5 text-[#A6814C]" />
                    {t.contact.frDeskLabel}
                  </p>
                  <a
                    href="tel:+33671739239"
                    className="mt-2 block text-sm font-semibold text-[#141414] hover:text-[#A6814C]"
                  >
                    {BUSINESS.frPhone}
                  </a>
                  <a
                    href={BUSINESS.frWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-xs font-medium text-[#8C6A3A] underline underline-offset-4 hover:text-[#141414]"
                  >
                    WhatsApp France →
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#DDD6CA] bg-[#F9F8F6] p-7 shadow-sm sm:p-9"
            >
              <h3 className="font-display text-3xl font-medium text-[#141414]">
                {t.contact.formTitle}
              </h3>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                  >
                    {t.contact.nameLabel} *
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    minLength={2}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                  >
                    {t.contact.phoneLabel} *
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    minLength={6}
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    placeholder="+237 / +33 ..."
                    className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                  >
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="inquiry-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.contact.subjectPlaceholder}
                    className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                  >
                    {t.contact.messageLabel} *
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    required
                    minLength={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                  />
                </div>
              </div>

              {sent && (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>{t.contact.successMsg}</span>
                </div>
              )}

              {error && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#141414] px-7 py-3.5 text-sm font-semibold text-[#F9F8F6] transition hover:bg-[#2B2825] disabled:opacity-60"
              >
                <Send className="h-4 w-4 text-[#D5B582]" />
                {submitting ? t.contact.submittingBtn : t.contact.submitBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
