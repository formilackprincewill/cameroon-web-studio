"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  INQUIRY_SUBJECTS,
  PHARMACY_INFO,
} from "@/lib/pharmacy-data";

export default function StockInquiryAndLocationSection() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState<string>(INQUIRY_SUBJECTS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName,
          sender_phone: senderPhone,
          sender_email: senderEmail,
          organization,
          subject,
          message,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            "Could not submit your medication inquiry. Please try again."
        );
        return;
      }

      setSuccessMessage(
        data.message ||
          "Received! Our pharmacist team at City Chemist Roundabout will respond shortly."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setOrganization("");
      setMessage("");
    } catch {
      setErrorMessage(
        "Network error while sending your inquiry. Please call our counter directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="inquiry" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Medication Stock Check & Corporate/Insurance Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-7 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
              Direct Pharmacist Desk
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#064E3B]">
              Medication Availability & Corporate / Insurance Inquiry
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Checking stock for a specialist prescription, comparing generic
              options, or coordinating NGO, school, clinic, or corporate
              insurance billing in Bamenda? Message our pharmacists directly.
            </p>

            {successMessage ? (
              <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#059669]" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#064E3B]">
                      Inquiry Received
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-700">
                      {successMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessMessage(null)}
                      className="mt-4 inline-flex items-center rounded-xl bg-[#064E3B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#059669]"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="+237 6XX XX XX XX"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      placeholder="name@organization.org"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-org"
                      className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      <Building2 className="h-3.5 w-3.5 text-[#059669]" />
                      Clinic / NGO / Insurer (Optional)
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      placeholder="e.g. Company, NGO, or Health Insurer"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Inquiry Type *
                  </label>
                  <select
                    id="inq-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                  >
                    {INQUIRY_SUBJECTS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Medication Names, Dosage & Questions *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    placeholder="Share exact medication names, strengths, quantities, or insurance coverage questions..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                  />
                </div>

                {errorMessage && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#059669] disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending to Pharmacist...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Stock / Insurance Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right: Commercial Avenue Location & All 4 Pharmacy Lines */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#064E3B]/15 bg-[#064E3B] p-8 text-white shadow-lg lg:col-span-5 sm:p-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#C59B5F]">
                <MapPin className="h-3.5 w-3.5" />
                Commercial Avenue · Bamenda
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                Visit City Chemist Roundabout
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100/85">
                {PHARMACY_INFO.address}
              </p>

              {/* Hours & On-Call Card */}
              <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-5">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C59B5F]">
                      Opening Hours & Duty Roster
                    </p>
                    <p className="mt-1 text-base font-bold text-white">
                      {PHARMACY_INFO.hours}
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-100/85">
                      {PHARMACY_INFO.dutyNotice}
                    </p>
                  </div>
                </div>
              </div>

              {/* All 4 Phones */}
              <div className="mt-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C59B5F]">
                  Direct Pharmacy Phone Lines
                </p>
                {PHARMACY_INFO.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 transition hover:border-[#C59B5F]/60 hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-[#C59B5F]" />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {phone.display}
                        </p>
                        <p className="text-[11px] text-emerald-200/75">
                          {phone.label}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#C59B5F]">
                      Call
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-white/15 pt-6">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${PHARMACY_INFO.fullName}, I would like to check medication availability at your Commercial Avenue counter.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#047857]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp ({PHARMACY_INFO.phones[0].display})
              </a>

              <div className="flex items-center justify-center gap-2 text-xs text-emerald-100/80">
                <ShieldCheck className="h-4 w-4 text-[#C59B5F]" />
                <span>In-store Blood Pressure & Blood Glucose Screening</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
