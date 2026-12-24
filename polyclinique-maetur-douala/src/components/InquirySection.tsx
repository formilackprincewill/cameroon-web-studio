"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { CLINIC_INFO } from "@/lib/clinic-data";
import { useLanguage } from "./LanguageContext";

export function InquirySection() {
  const { lang, t } = useLanguage();
  const [subject, setSubject] = useState<string>(t.contact.topics[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSuccess(false);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName.trim(),
          customer_phone: customerPhone.trim(),
          customer_email: customerEmail.trim(),
          subject: subject.trim() || t.contact.topics[0],
          message: message.trim(),
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setErrorMsg(
          payload.error ||
            (lang === "fr"
              ? "Impossible d'envoyer votre demande."
              : "Could not submit your inquiry.")
        );
        return;
      }

      setSuccess(true);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Erreur réseau. Veuillez appeler le +237 6 99 68 15 33."
          : "Network error. Please call +237 6 99 68 15 33."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0E7C7B]">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-2 font-serif-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Verified Contacts Card */}
          <div className="rounded-2xl border border-[#0B2545]/10 bg-[#0B2545] p-7 text-white lg:col-span-5">
            <h3 className="font-serif-display text-xl font-bold">
              {t.contact.infoTitle}
            </h3>

            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-200/75">
                    {t.contact.addressLabel}
                  </p>
                  <p className="mt-0.5 font-medium text-white">
                    {lang === "fr" ? CLINIC_INFO.locationFr : CLINIC_INFO.locationEn}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F87171]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-200/75">
                    {t.contact.emergencyLabel}
                  </p>
                  <a
                    href={CLINIC_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-base font-bold text-white hover:text-[#5EEAD4]"
                  >
                    {CLINIC_INFO.whatsappDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-200/75">
                    {t.contact.altMobileLabel}
                  </p>
                  <a
                    href={`tel:${CLINIC_INFO.altMobileRaw}`}
                    className="mt-0.5 block font-semibold text-white hover:text-[#5EEAD4]"
                  >
                    {CLINIC_INFO.altMobileDisplay}
                  </a>
                  <p className="mt-2 text-xs font-bold uppercase tracking-wider text-sky-200/75">
                    {t.contact.landlinesLabel}
                  </p>
                  <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1 font-medium text-sky-100">
                    <a
                      href={`tel:${CLINIC_INFO.landline1Raw}`}
                      className="hover:text-white"
                    >
                      {CLINIC_INFO.landline1Display}
                    </a>
                    <span>·</span>
                    <a
                      href={`tel:${CLINIC_INFO.landline2Raw}`}
                      className="hover:text-white"
                    >
                      {CLINIC_INFO.landline2Display}
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-200/75">
                    {t.contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="mt-0.5 block break-all font-medium text-white hover:text-[#5EEAD4]"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-200/75">
                    {t.contact.hoursLabel}
                  </p>
                  <p className="mt-0.5 font-semibold text-[#5EEAD4]">
                    {lang === "fr" ? CLINIC_INFO.hoursFr : CLINIC_INFO.hoursEn}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Inquiry Form */}
          <div className="rounded-2xl border border-[#0B2545]/10 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-serif-display text-xl font-bold text-[#0B2545]">
              {t.contact.formTitle}
            </h3>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                  {t.contact.topicLabel}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {t.contact.topics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSubject(topic)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        subject === topic
                          ? "border-[#0E7C7B] bg-[#0E7C7B] text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:border-[#0E7C7B]"
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                  >
                    {t.contact.nameLabel} *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    minLength={2}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                  >
                    {t.contact.phoneLabel} *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    minLength={8}
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+237 6 XX XX XX XX"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-email"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                >
                  {t.contact.emailInputLabel}
                </label>
                <input
                  id="inq-email"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-msg"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                >
                  {t.contact.messageLabel} *
                </label>
                <textarea
                  id="inq-msg"
                  rows={4}
                  required
                  minLength={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2545] placeholder:text-slate-400 focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#C83E3B]/30 bg-[#C83E3B]/10 px-4 py-3 text-sm font-medium text-[#C83E3B]"
                >
                  {errorMsg}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#0E7C7B]/30 bg-[#0E7C7B]/10 px-4 py-3 text-sm font-medium text-[#0B2545]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7C7B]" />
                  <span>{t.contact.successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B2545] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0E7C7B] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {submitting ? t.contact.submittingBtn : t.contact.submitBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
