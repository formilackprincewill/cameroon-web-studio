"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { EJED_INSTITUTION, buildWhatsAppUrl } from "@/lib/ejed-data";

export function ContactInquirySection() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});
    setSuccessMessage(null);
    setIsSubmitting(true);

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
      if (!res.ok || !data.ok) {
        setErrorMessage(data.error ?? "Could not send your inquiry.");
        if (data.details && typeof data.details === "object") {
          setFieldErrors(data.details);
        }
        return;
      }

      setSuccessMessage(
        data.message ??
          "Your inquiry has been received by Ejed Medical Foundation."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setErrorMessage(
        "Network error while sending your message. Please contact us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0E7C7B]/25 bg-[#E6F4F4] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A6261]">
            <MapPin className="h-3.5 w-3.5" />
            Visit &amp; Contact Our Kumba Campus
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0D2440] sm:text-4xl">
            Buea Road Location &amp; Institutional Directory
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Conveniently situated along Buea Road, directly adjacent to FOKOU in Kumba,
            our integrated campus houses both Ejed Clinic and EHIMBS academic facilities.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Verified Directory Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#0D2440] p-6 text-white shadow-md">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E7C7B]/25 text-[#4FD1C5]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F3D79B]">
                    Campus Address
                  </p>
                  <p className="mt-1.5 text-base font-semibold leading-snug text-white">
                    Buea Road (Adjacent to FOKOU)
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    {EJED_INSTITUTION.poBox} · {EJED_INSTITUTION.region}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F3D79B]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F3D79B]">
                      Service Hours
                    </p>
                    <p className="mt-1 text-sm text-slate-200">
                      Outpatient &amp; Lab: Mon – Sat, 07:30 – 17:00
                    </p>
                    <p className="mt-0.5 text-sm text-slate-300">
                      Maternity &amp; Urgent Clinical Support: 24/7 On-Call
                    </p>
                    <p className="mt-0.5 text-sm text-slate-300">
                      EHIMBS Admissions Office: Mon – Fri, 08:00 – 16:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#0D2440]">
                Direct Telephone &amp; WhatsApp Lines
              </h3>

              <div className="mt-4 space-y-3">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Ejed Medical Foundation Kumba, I would like assistance."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#0E7C7B]/25 bg-[#E6F4F4] px-4 py-3 transition hover:bg-[#0E7C7B] hover:text-white group"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-[#0E7C7B] group-hover:text-white" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0A6261] group-hover:text-teal-100">
                        Primary WhatsApp &amp; Inquiries
                      </p>
                      <p className="text-sm font-bold text-[#0D2440] group-hover:text-white">
                        {EJED_INSTITUTION.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#0A6261] group-hover:text-white">
                    Chat →
                  </span>
                </a>

                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {EJED_INSTITUTION.additionalPhones.map((line) => (
                    <a
                      key={line.display}
                      href={line.href}
                      className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm transition hover:border-[#0D2440]/30 hover:bg-white"
                    >
                      <span className="flex items-center gap-2.5 text-slate-600">
                        <Phone className="h-4 w-4 text-[#0D2440]" />
                        <span className="text-xs font-medium">{line.label}</span>
                      </span>
                      <span className="font-semibold text-[#0D2440]">{line.display}</span>
                    </a>
                  ))}
                </div>

                <div className="border-t border-[#E2E8F0] pt-3 space-y-2">
                  <a
                    href={`mailto:${EJED_INSTITUTION.primaryEmail}`}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#0D2440] hover:text-[#0E7C7B]"
                  >
                    <Mail className="h-4 w-4 text-[#0E7C7B]" />
                    <span>{EJED_INSTITUTION.primaryEmail}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-500">
                      Primary
                    </span>
                  </a>
                  <a
                    href={`mailto:${EJED_INSTITUTION.altEmail}`}
                    className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-[#0E7C7B]"
                  >
                    <Mail className="h-4 w-4 text-slate-400" />
                    <span>{EJED_INSTITUTION.altEmail}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* General Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="border-b border-[#E2E8F0] pb-4">
                <h3 className="text-xl font-bold text-[#0D2440]">
                  Send a General Inquiry
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Questions regarding medical referrals, laboratory preparations, EHIMBS
                  tuition structure, or institutional partnerships? Write directly to our
                  Kumba desk.
                </p>
              </div>

              {successMessage && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-[#0E7C7B]/30 bg-[#E6F4F4] p-4 text-sm font-medium text-[#0A6261]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7C7B]" />
                  <span>{successMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                >
                  {errorMessage}
                </div>
              )}

              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-semibold text-[#0D2440]"
                    >
                      Your Full Name <span className="text-[#0E7C7B]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      placeholder="Full name"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] placeholder:text-slate-400 outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                    {fieldErrors.sender_name && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.sender_name[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-sm font-semibold text-[#0D2440]"
                    >
                      Phone / WhatsApp <span className="text-[#0E7C7B]">*</span>
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      required
                      placeholder="+237 6XX XX XX XX"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] placeholder:text-slate-400 outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                    {fieldErrors.sender_phone && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.sender_phone[0]}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-sm font-semibold text-[#0D2440]"
                    >
                      Email Address{" "}
                      <span className="text-xs font-normal text-slate-400">(Optional)</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      placeholder="name@example.com"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] placeholder:text-slate-400 outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                    {fieldErrors.sender_email && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.sender_email[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-subject"
                      className="block text-sm font-semibold text-[#0D2440]"
                    >
                      Subject <span className="text-[#0E7C7B]">*</span>
                    </label>
                    <input
                      id="inquiry-subject"
                      type="text"
                      required
                      placeholder="e.g., HND Nursing Admission Requirements"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] placeholder:text-slate-400 outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                    {fieldErrors.subject && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.subject[0]}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-sm font-semibold text-[#0D2440]"
                  >
                    Message <span className="text-[#0E7C7B]">*</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    required
                    placeholder="How can our clinic team or EHIMBS academic office assist you?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] placeholder:text-slate-400 outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.message[0]}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D2440] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#08172B] disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message to Ejed Desk</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
