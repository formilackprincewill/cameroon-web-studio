"use client";

import React, { useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Building2,
} from "lucide-react";
import { CLUB_PROFILE } from "@/lib/catalog";
import { useLanguage } from "./LanguageContext";

export function ContactSection() {
  const { lang, t } = useLanguage();

  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(false);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName,
          sender_phone: senderPhone,
          sender_email: senderEmail.trim() || null,
          subject,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setErrorMsg(data?.error || t.contact.errorFallback);
        return;
      }

      setSuccess(true);
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setErrorMsg(t.contact.errorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#262A32] bg-[#0B0C0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A44A]">
            <Building2 className="h-4 w-4" />
            <span>{t.contact.eyebrow}</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide text-[#F6F7F9] sm:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A5ACB8] sm:text-base">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Location, Hours, Direct Line */}
          <div className="space-y-5 lg:col-span-5">
            {/* Address */}
            <div className="club-card rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A44A]/15 text-[#D4A44A]">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#F6F7F9]">
                  {t.contact.locationCardTitle}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#D5DAE2]">
                {lang === "fr" ? CLUB_PROFILE.addressFr : CLUB_PROFILE.addressEn}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-[#262A32] bg-[#0B0C0E] px-3 py-1 text-[11px] font-semibold text-[#D4A44A]">
                  {lang === "fr" ? CLUB_PROFILE.floorsFr : CLUB_PROFILE.floorsEn}
                </span>
                <span className="rounded-full border border-[#262A32] bg-[#0B0C0E] px-3 py-1 text-[11px] font-semibold text-[#C8CDD6]">
                  440+ m² · Bonamoussadi
                </span>
              </div>
            </div>

            {/* Hours */}
            <div className="club-card rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A44A]/15 text-[#D4A44A]">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#F6F7F9]">
                  {t.contact.hoursCardTitle}
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CLUB_PROFILE.hours.map((row) => (
                  <li
                    key={row.daysEn}
                    className="flex items-center justify-between border-b border-[#262A32]/70 pb-2.5 last:border-none last:pb-0"
                  >
                    <span className="text-[#C8CDD6]">
                      {lang === "fr" ? row.daysFr : row.daysEn}
                    </span>
                    <span className="font-display text-base font-bold tracking-wider text-[#D4A44A] tabular-nums">
                      {row.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="club-card rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A44A]/15 text-[#D4A44A]">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#F6F7F9]">
                  {t.contact.directContactTitle}
                </h3>
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <a
                  href={CLUB_PROFILE.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3 text-xs font-bold tracking-wider text-[#F6F7F9] transition hover:border-[#D4A44A] hover:text-[#D4A44A]"
                >
                  <Phone className="h-4 w-4 text-[#D4A44A]" />
                  <span>{CLUB_PROFILE.phoneDisplay}</span>
                </a>
                <a
                  href={CLUB_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#D4A44A] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#0B0C0E] transition hover:bg-[#E8C57B]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Corporate / Group Inquiry Form */}
          <div className="rounded-3xl border border-[#262A32] bg-[#14161A] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F6F7F9]">
              {t.contact.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#A5ACB8]">
              {t.contact.formSubtitle}
            </p>

            {/* Quick Subject Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {t.contact.quickSubjects.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setSubject(chip)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                    subject === chip
                      ? "border-[#D4A44A] bg-[#D4A44A]/15 text-[#E8C57B]"
                      : "border-[#262A32] bg-[#0B0C0E] text-[#A5ACB8] hover:border-[#D4A44A]/50 hover:text-[#F6F7F9]"
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.contact.nameLabel} *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    placeholder={t.contact.namePlaceholder}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3 text-sm text-[#F6F7F9] placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-phone"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.contact.phoneLabel} *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    minLength={6}
                    maxLength={40}
                    placeholder={t.contact.phonePlaceholder}
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3 text-sm text-[#F6F7F9] placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-email"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    placeholder={t.contact.emailPlaceholder}
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3 text-sm text-[#F6F7F9] placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-subject"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.contact.subjectLabel} *
                  </label>
                  <input
                    id="inq-subject"
                    type="text"
                    required
                    minLength={2}
                    maxLength={160}
                    placeholder={t.contact.subjectPlaceholder}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3 text-sm text-[#F6F7F9] placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-message"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                >
                  {t.contact.messageLabel} *
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={2000}
                  placeholder={t.contact.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3 text-sm text-[#F6F7F9] placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
                />
              </div>

              {success && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/12 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{t.contact.successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4A44A]/60 bg-[#1B1E24] px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#F6F7F9] transition hover:bg-[#D4A44A] hover:text-[#0B0C0E] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.contact.submitLoading}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{t.contact.submitIdle}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
