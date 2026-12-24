"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BUSINESS_CONTACT, type Language } from "@/lib/apartments";
import type { Dictionary } from "@/lib/i18n";

interface InquirySectionProps {
  lang: Language;
  dict: Dictionary["location"];
}

export default function InquirySection({ lang, dict }: InquirySectionProps) {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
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
      const data = await res.json();
      if (!res.ok) {
        const firstFieldError = data?.details
          ? Object.values(data.details as Record<string, string[]>)
              .flat()
              .find(Boolean)
          : null;
        setErrorMsg(firstFieldError || data?.error || "Unable to send inquiry.");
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
          ? "Erreur réseau. Vous pouvez également nous écrire sur WhatsApp."
          : "Network error. Please try again or reach us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-travertine bg-ivory-soft py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Verified Location & Contacts */}
          <div className="space-y-8 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-bronze uppercase">
                {dict.eyebrow}
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                {dict.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
                {dict.subtitle}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-travertine bg-white p-5 sm:col-span-2">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-mt text-ivory">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase">
                      {dict.addressLabel}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-charcoal">
                      {BUSINESS_CONTACT.address}
                    </p>
                    <a
                      href={BUSINESS_CONTACT.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-mt transition hover:text-bronze"
                    >
                      {dict.openMapsCta}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={BUSINESS_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-travertine bg-white p-5 transition hover:border-emerald-mt"
              >
                <div className="flex items-center gap-2.5 text-emerald-mt">
                  <MessageCircle className="h-4 w-4" />
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase">
                    {dict.primaryLineLabel}
                  </span>
                </div>
                <p className="mt-2 font-mono text-base font-bold text-charcoal group-hover:text-emerald-mt">
                  {BUSINESS_CONTACT.whatsappDisplay}
                </p>
              </a>

              <a
                href={`tel:${BUSINESS_CONTACT.secondaryPhoneTel}`}
                className="group rounded-2xl border border-travertine bg-white p-5 transition hover:border-emerald-mt"
              >
                <div className="flex items-center gap-2.5 text-bronze">
                  <Phone className="h-4 w-4" />
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase">
                    {dict.secondaryLineLabel}
                  </span>
                </div>
                <p className="mt-2 font-mono text-base font-bold text-charcoal group-hover:text-emerald-mt">
                  {BUSINESS_CONTACT.secondaryPhoneDisplay}
                </p>
              </a>

              <a
                href={`mailto:${BUSINESS_CONTACT.email}`}
                className="group rounded-2xl border border-travertine bg-white p-5 transition hover:border-emerald-mt sm:col-span-2"
              >
                <div className="flex items-center gap-2.5 text-charcoal-muted">
                  <Mail className="h-4 w-4 text-bronze" />
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase">
                    {dict.emailLabel}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-charcoal group-hover:text-emerald-mt">
                  {BUSINESS_CONTACT.email}
                </p>
              </a>
            </div>

            <div className="rounded-2xl border border-travertine bg-emerald-mt p-6 text-ivory">
              <h3 className="font-editorial text-2xl font-semibold text-white">
                {dict.landmarksTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
                {dict.landmarks.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze-light" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Direct Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-travertine bg-white p-6 shadow-[0_18px_50px_-30px_rgba(23,28,27,0.16)] sm:p-9">
              <h3 className="font-editorial text-3xl font-semibold text-charcoal">
                {dict.formTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                {dict.formSubtitle}
              </p>

              {sent ? (
                <div className="mt-6 rounded-2xl border border-emerald-mt/25 bg-emerald-mt/5 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-mt" />
                  <p className="mt-3 text-sm font-medium leading-relaxed text-charcoal">
                    {dict.sentSuccess}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-5 rounded-full border border-emerald-mt px-5 py-2 text-xs font-semibold text-emerald-mt transition hover:bg-emerald-mt hover:text-ivory"
                  >
                    {lang === "fr"
                      ? "Envoyer un autre message"
                      : "Send Another Inquiry"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                      >
                        {dict.nameLabel} *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3 text-sm text-charcoal outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                      >
                        {dict.phoneLabel} *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3 text-sm text-charcoal outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                    >
                      {dict.emailFieldLabel}
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3 text-sm text-charcoal outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                    >
                      {dict.subjectLabel} *
                    </label>
                    <input
                      id="inq-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={dict.subjectPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-message"
                      className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                    >
                      {dict.messageLabel} *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={dict.messagePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-ivory transition hover:bg-emerald-mt disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? dict.sendingCta : dict.sendCta}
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
