"use client";

import { useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { BUSINESS_INFO, type Language } from "@/lib/catalog";
import type { Dictionary } from "@/lib/i18n";

interface BoutiqueContactProps {
  lang: Language;
  t: Dictionary;
}

export function BoutiqueContact({ lang, t }: BoutiqueContactProps) {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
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
          sender_email: senderEmail || undefined,
          subject,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Erreur lors de l'envoi.");
        return;
      }
      setSubmitted(true);
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Connexion impossible. Veuillez réessayer."
          : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#FCF9F4] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Bonapriso Boutique Info */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B97335]">
                {t.contact.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#231712] sm:text-5xl">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C4538] sm:text-base">
                {t.contact.subtitle}
              </p>
            </div>

            {/* Boutique Visual Card */}
            <div className="overflow-hidden rounded-2xl border border-[#E4D7C5] bg-[#F3ECE1]/60 patisserie-card-shadow">
              <div className="relative h-44 overflow-hidden">
                <img
                  src="/images/hero-patisserie.jpg"
                  alt="Boutique Caramel Artisan Pâtissier Rue Batibois Bonapriso"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#231712]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 text-[#FCF9F4]">
                  <p className="font-display text-xl font-semibold">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="text-xs text-[#F3D9BA]">
                    {BUSINESS_INFO.addressShort}
                  </p>
                </div>
              </div>

              <div className="space-y-4 p-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FCF9F4] text-[#B97335] shadow-xs">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#7A5E4D]">
                      {t.contact.addressLabel}
                    </span>
                    <span className="font-medium text-[#231712]">
                      {BUSINESS_INFO.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FCF9F4] text-[#B97335] shadow-xs">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#7A5E4D]">
                      {t.contact.hoursLabel}
                    </span>
                    <span className="font-medium text-[#231712]">
                      {lang === "fr"
                        ? BUSINESS_INFO.hoursFr
                        : BUSINESS_INFO.hoursEn}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FCF9F4] text-[#B97335] shadow-xs">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#7A5E4D]">
                      {t.contact.whatsappLabel}
                    </span>
                    <a
                      href={BUSINESS_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#231712] underline decoration-[#B97335]/50 underline-offset-4 hover:text-[#B97335]"
                    >
                      {BUSINESS_INFO.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FCF9F4] text-[#B97335] shadow-xs">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#7A5E4D]">
                      {t.contact.landlineLabel}
                    </span>
                    <a
                      href={BUSINESS_INFO.landlineHref}
                      className="font-semibold text-[#231712] hover:text-[#B97335]"
                    >
                      {BUSINESS_INFO.landlineDisplay}
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#E4D7C5] pt-4">
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8F434C] hover:text-[#231712]"
                  >
                    <span>
                      Facebook : @{BUSINESS_INFO.facebookHandle}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="rounded-3xl border border-[#E4D7C5] bg-[#F3ECE1]/45 p-6 patisserie-card-shadow sm:p-10 lg:col-span-7">
            <h3 className="font-display text-3xl font-semibold text-[#231712]">
              {t.contact.formTitle}
            </h3>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#DFC7AC] bg-[#FCF9F4] p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="mt-4 font-display text-2xl font-semibold text-[#231712]">
                  {t.contact.successTitle}
                </h4>
                <p className="mt-2 text-sm text-[#5C4538]">
                  {t.contact.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 cursor-pointer rounded-full bg-[#231712] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FCF9F4] hover:bg-[#B97335]"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.contact.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.contact.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      required
                      minLength={6}
                      maxLength={40}
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="+237 6 ..."
                      className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.contact.subjectLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={160}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={t.contact.subjectPlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] placeholder:text-[#9C8474] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                    {t.contact.messageLabel} *
                  </label>
                  <textarea
                    rows={5}
                    required
                    minLength={10}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] placeholder:text-[#9C8474] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                  />
                </div>

                {errorMsg && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#231712] px-8 py-4 text-xs font-semibold uppercase tracking-wider text-[#FCF9F4] transition-colors hover:bg-[#B97335] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitting ? t.contact.submitting : t.contact.submitCta}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
