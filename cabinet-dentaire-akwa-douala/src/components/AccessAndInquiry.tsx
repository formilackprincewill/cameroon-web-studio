"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { buildWhatsAppQuickLink, CLINIC_INFO } from "@/lib/clinic-data";
import { useLanguage } from "./LanguageProvider";

export function AccessAndInquiry() {
  const { lang, t } = useLanguage();
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName,
          sender_phone: senderPhone,
          sender_email: senderEmail,
          subject,
          message,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        const firstDetail =
          Array.isArray(data.details) && data.details[0]?.message
            ? data.details[0].message
            : null;
        setErrorMsg(firstDetail ?? data.error ?? "Erreur lors de l'envoi.");
        return;
      }

      setSent(true);
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Connexion interrompue. Contactez-nous sur WhatsApp au +237 6 98 45 18 58."
          : "Network error. Please reach us on WhatsApp at +237 6 98 45 18 58."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="acces"
      className="scroll-mt-24 border-t border-[#13222E]/8 bg-[#FAFBFC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#0E6B6B] uppercase">
            <span className="h-px w-6 bg-[#B79056]" />
            {t.access.eyebrow}
          </p>
          <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#13222E] sm:text-5xl">
            {t.access.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4E606E]">
            {t.access.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Verified Clinic Access, Hours & Phones */}
          <div className="space-y-6 lg:col-span-5">
            {/* Address Card */}
            <div className="rounded-3xl border border-[#13222E]/10 bg-white p-6 shadow-xs sm:p-7">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#ECF5F3] text-[#0E6B6B]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-wide text-[#13222E] uppercase">
                    {t.access.addressTitle}
                  </h3>
                  <p className="mt-2 text-base font-semibold text-[#13222E]">
                    {CLINIC_INFO.addressLine1}
                  </p>
                  <p className="mt-1 text-sm text-[#4E606E]">
                    {lang === "fr"
                      ? CLINIC_INFO.addressLandmarkFr
                      : CLINIC_INFO.addressLandmarkEn}
                  </p>
                  <p className="mt-2.5 rounded-xl bg-[#ECF5F3]/80 px-3.5 py-2 text-xs font-medium text-[#0E6B6B]">
                    {t.access.landmarkNote}
                  </p>
                  <a
                    href={CLINIC_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6B6B] transition hover:text-[#094E4E] hover:underline"
                  >
                    {t.access.mapsButton}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="rounded-3xl border border-[#13222E]/10 bg-white p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FBF6EE] text-[#B79056]">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold tracking-wide text-[#13222E] uppercase">
                  {t.access.hoursTitle}
                </h3>
              </div>

              <dl className="mt-5 divide-y divide-[#13222E]/8 text-sm">
                <div className="flex items-center justify-between py-3">
                  <dt className="font-medium text-[#4E606E]">{t.access.monFri}</dt>
                  <dd className="font-semibold text-[#13222E]">
                    {CLINIC_INFO.hours.weekdays}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="font-medium text-[#4E606E]">
                    {t.access.saturday}
                  </dt>
                  <dd className="font-semibold text-[#13222E]">
                    {CLINIC_INFO.hours.saturday}
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-3">
                  <dt className="font-medium text-[#4E606E]">{t.access.sunday}</dt>
                  <dd className="font-medium text-[#B8383B]">{t.access.closed}</dd>
                </div>
              </dl>
            </div>

            {/* Verified Direct Phone Numbers */}
            <div className="rounded-3xl border border-[#0E6B6B]/15 bg-[#13222E] p-6 text-white sm:p-7">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#B79056] uppercase">
                {t.access.phonesTitle}
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/8 px-4 py-3">
                  <div>
                    <p className="text-[11px] font-medium text-white/65">
                      {t.access.directWhatsApp}
                    </p>
                    <a
                      href={`tel:+${CLINIC_INFO.whatsappRaw}`}
                      className="mt-0.5 block font-semibold text-white hover:text-[#8FD4CC]"
                    >
                      {CLINIC_INFO.whatsappNumber}
                    </a>
                  </div>
                  <a
                    href={buildWhatsAppQuickLink(lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0E6B6B] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#148686]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/4 px-4 py-3">
                    <p className="text-[11px] text-white/60">
                      {t.access.secondaryMobile}
                    </p>
                    <a
                      href="tel:+237699929013"
                      className="mt-1 inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#8FD4CC]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#B79056]" />
                      {CLINIC_INFO.secondaryMobile}
                    </a>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/4 px-4 py-3">
                    <p className="text-[11px] text-white/60">
                      {t.access.landlines}
                    </p>
                    <div className="mt-1 space-y-0.5 font-semibold text-white">
                      <a
                        href="tel:+237233425865"
                        className="block hover:text-[#8FD4CC]"
                      >
                        {CLINIC_INFO.landline1}
                      </a>
                      <a
                        href="tel:+237233436972"
                        className="block hover:text-[#8FD4CC]"
                      >
                        {CLINIC_INFO.landline2}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Question / Inquiry Form */}
          <div className="rounded-3xl border border-[#13222E]/10 bg-white p-6 shadow-[0_18px_55px_-30px_rgba(19,34,46,0.16)] sm:p-8 lg:col-span-7">
            <h3 className="font-editorial text-3xl font-semibold text-[#13222E]">
              {t.access.formTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4E606E]">
              {t.access.formSubtitle}
            </p>

            {sent ? (
              <div className="mt-8 rounded-2xl border border-[#0E6B6B]/20 bg-[#ECF5F3]/75 p-6 text-center sm:p-8">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0E6B6B] text-white">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="font-editorial mt-4 text-2xl font-semibold text-[#13222E]">
                  {t.access.successTitle}
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#4E606E]">
                  {t.access.successDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 inline-flex items-center justify-center rounded-full border border-[#0E6B6B] px-5 py-2.5 text-xs font-semibold text-[#0E6B6B] transition hover:bg-[#0E6B6B] hover:text-white cursor-pointer"
                >
                  {t.access.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry_name"
                      className="block text-xs font-semibold tracking-[0.12em] text-[#4E606E] uppercase"
                    >
                      {t.access.senderName} *
                    </label>
                    <input
                      id="inquiry_name"
                      type="text"
                      required
                      minLength={2}
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={t.access.senderNamePlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3 text-sm text-[#13222E] placeholder:text-[#4E606E]/55 focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry_phone"
                      className="block text-xs font-semibold tracking-[0.12em] text-[#4E606E] uppercase"
                    >
                      {t.access.senderPhone} *
                    </label>
                    <input
                      id="inquiry_phone"
                      type="tel"
                      required
                      minLength={7}
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder={t.access.senderPhonePlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3 text-sm text-[#13222E] placeholder:text-[#4E606E]/55 focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry_email"
                      className="block text-xs font-semibold tracking-[0.12em] text-[#4E606E] uppercase"
                    >
                      {t.access.senderEmail}
                    </label>
                    <input
                      id="inquiry_email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder={t.access.senderEmailPlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3 text-sm text-[#13222E] placeholder:text-[#4E606E]/55 focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry_subject"
                      className="block text-xs font-semibold tracking-[0.12em] text-[#4E606E] uppercase"
                    >
                      {t.access.subject} *
                    </label>
                    <input
                      id="inquiry_subject"
                      type="text"
                      required
                      minLength={2}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={t.access.subjectPlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3 text-sm text-[#13222E] placeholder:text-[#4E606E]/55 focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry_message"
                    className="block text-xs font-semibold tracking-[0.12em] text-[#4E606E] uppercase"
                  >
                    {t.access.message} *
                  </label>
                  <textarea
                    id="inquiry_message"
                    rows={5}
                    required
                    minLength={8}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.access.messagePlaceholder}
                    className="mt-2 w-full resize-y rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3 text-sm text-[#13222E] placeholder:text-[#4E606E]/55 focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#B8383B]/25 bg-[#FDF2F2] px-4 py-3 text-sm font-medium text-[#902528]"
                  >
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#13222E] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0E6B6B] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? t.access.sending : t.access.sendButton}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
