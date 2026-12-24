"use client";

import { useState } from "react";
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
import {
  BUSINESS_PROFILE,
  DIVISIONS,
  buildWhatsAppLink,
} from "@/lib/business";

const INQUIRY_SUBJECTS = [
  ...DIVISIONS.map((d) => d.name),
  "Corporate / Diaspora Concierge",
  "General Office Inquiry",
];

export function ContactLocationSection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [subject, setSubject] = useState(INQUIRY_SUBJECTS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerEmail,
          subject,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          data.error || "Please check your inquiry fields and try again."
        );
        return;
      }

      setSuccessMsg(
        data.message ||
          "Thank you! Your message has been sent to Green Light Enterprise."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending inquiry. Please try WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-[#F7F9F8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Location & Direct Contacts */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C99038]">
              <span className="h-px w-7 bg-[#C99038]" />
              Visit Our Kumba Headquarters
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#0F241D] sm:text-4xl">
              St. Anthony Business Center, Buea Road
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0F241D]/70 sm:text-base">
              Walk into our central Kumba desk directly opposite Blessing
              Filling Station on Buea Road, or reach our coordinator instantly
              via WhatsApp and direct phone.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-[#D8E4DF] bg-white p-4 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F3EE] text-[#0E6245]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F241D]/55">
                    Physical Office Address
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#0F241D]">
                    St. Anthony Business Center, Buea Road
                  </p>
                  <p className="text-xs text-[#0F241D]/70">
                    Opposite Blessing Filling Station, Kumba, South West Region,
                    Cameroon
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#D8E4DF] bg-white p-4 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F3EE] text-[#0E6245]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F241D]/55">
                    Direct Line &amp; WhatsApp
                  </h3>
                  <a
                    href={`tel:${BUSINESS_PROFILE.phoneRaw}`}
                    className="mt-1 block text-sm font-bold text-[#0E6245] hover:underline"
                  >
                    {BUSINESS_PROFILE.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppLink(
                      "Hello Green Light Enterprise, I have a quick question."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F241D]/75 hover:text-[#0E6245]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#0E6245]" />
                    Open WhatsApp Chat →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#D8E4DF] bg-white p-4 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F3EE] text-[#0E6245]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F241D]/55">
                    Official Email
                  </h3>
                  <a
                    href={`mailto:${BUSINESS_PROFILE.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-[#0F241D] hover:text-[#0E6245]"
                  >
                    {BUSINESS_PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#D8E4DF] bg-white p-4 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F3EE] text-[#0E6245]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F241D]/55">
                    Operating Hours
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#0F241D]">
                    {BUSINESS_PROFILE.hours}
                  </p>
                  <p className="text-xs text-[#0F241D]/65">
                    {BUSINESS_PROFILE.sundayNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#D8E4DF] bg-white p-6 shadow-sm sm:p-8">
              <div className="border-b border-[#E8F3EE] pb-5">
                <h3 className="font-editorial text-2xl font-semibold text-[#0F241D]">
                  Send a Direct Message to Our Kumba Desk
                </h3>
                <p className="mt-1.5 text-sm text-[#0F241D]/70">
                  Looking for a custom property search, corporate fleet
                  retainer, or multi-day event quote? Write to us and our
                  operations manager will respond promptly.
                </p>
              </div>

              {successMsg && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-[#0E6245]/25 bg-[#E8F3EE] p-4 text-sm text-[#0F241D]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0E6245]" />
                  <div>
                    <p className="font-semibold text-[#0E6245]">
                      Inquiry Delivered
                    </p>
                    <p className="mt-0.5 text-[#0F241D]/80">{successMsg}</p>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold text-[#0F241D]/80"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      placeholder="Full name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold text-[#0F241D]/80"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="+237 6XX XXX XXX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold text-[#0F241D]/80"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      placeholder="you@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block text-xs font-semibold text-[#0F241D]/80"
                    >
                      Division / Inquiry Topic *
                    </label>
                    <select
                      id="inq-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                    >
                      {INQUIRY_SUBJECTS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold text-[#0F241D]/80"
                  >
                    Message *
                  </label>
                  <textarea
                    id="inq-message"
                    required
                    rows={4}
                    placeholder="Tell us how Green Light Enterprise can assist you in Kumba..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F241D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0E6245] disabled:opacity-65 sm:w-auto sm:px-8"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#C99038]" />
                      Send Message to Desk
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
