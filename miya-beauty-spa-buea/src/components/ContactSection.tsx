"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/catalog";

const SUBJECT_PRESETS = [
  "Skincare & Facial Consultation",
  "Bridal & VIP Spa Retreat",
  "Group or Couples Spa Day",
  "Nails, Waxing & Hair Styling",
  "General Question",
];

export default function ContactSection() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState(SUBJECT_PRESETS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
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
        setError(data.error || "Please check your details and try again.");
        return;
      }

      setSubmittedMessage(
        data.message ||
          "Thank you! Our reception team in Molyko has received your message."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setMessage("");
    } catch {
      setError(
        "Could not send your message right now. Please message us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[#1F1916]/10 bg-[#F2ECE3]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column — Verified Molyko Location & Hours */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A97452]">
              Visit Our Sanctuary
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-semibold text-[#1F1916] sm:text-5xl">
              Find Us in the Heart of Molyko
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4E433C]">
              Conveniently situated on Molyko Main Street with easy landmark
              access for guests across Buea, Limbe, and Douala. Walk-ins are
              welcome when suites are open, though advance booking is recommended.
            </p>

            <div className="mt-8 space-y-5 rounded-3xl border border-[#1F1916]/10 bg-[#FAF7F2] p-6 shadow-sm sm:p-7">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2ECE3] text-[#A97452]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#786A61]">
                    Landmark Address
                  </h3>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#1F1916]">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#1F1916]/10 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2ECE3] text-[#A97452]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#786A61]">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#1F1916]">
                    {BUSINESS_INFO.hours.weekdays}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#1F1916]">
                    {BUSINESS_INFO.hours.sunday}
                  </p>
                  <p className="mt-1 text-xs text-[#5C6E63]">
                    {BUSINESS_INFO.hours.note}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#1F1916]/10 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2ECE3] text-[#A97452]">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#786A61]">
                    Concierge &amp; Reception
                  </h3>
                  <p className="text-sm font-medium text-[#1F1916]">
                    WhatsApp / Primary:{" "}
                    <a
                      href={BUSINESS_INFO.primaryPhoneHref}
                      className="text-[#A97452] hover:underline"
                    >
                      {BUSINESS_INFO.whatsappDisplay}
                    </a>
                  </p>
                  <p className="text-sm text-[#4E433C]">
                    Secondary Line:{" "}
                    <a
                      href={BUSINESS_INFO.secondaryPhoneHref}
                      className="font-medium text-[#1F1916] hover:text-[#A97452]"
                    >
                      {BUSINESS_INFO.secondaryPhoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#1F1916]/10 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2ECE3] text-[#A97452]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#786A61]">
                    Email
                  </h3>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="mt-1 block text-sm font-medium text-[#1F1916] hover:text-[#A97452]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#256D4F] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1D573F]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={BUSINESS_INFO.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1F1916]/15 bg-[#F2ECE3] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#1F1916] transition-colors hover:bg-[#1F1916] hover:text-[#FAF7F2]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Desk
                </a>
              </div>
            </div>
          </div>

          {/* Right Column — Direct Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#1F1916]/10 bg-[#FAF7F2] p-6 shadow-sm sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5C6E63]">
                Direct Consultation
              </p>
              <h3 className="mt-2 font-editorial text-3xl font-semibold text-[#1F1916]">
                Ask a Specialist or Plan a Bridal Retreat
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E433C]">
                Need guidance choosing the right facial for your skin type,
                planning a bridal pampering day, or requesting a custom spa gift
                voucher? Send us a direct note.
              </p>

              {submittedMessage ? (
                <div className="animate-fade-in-up mt-7 rounded-2xl border border-[#5C6E63]/30 bg-[#E8EEEA]/70 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#5C6E63]" />
                    <div>
                      <h4 className="font-editorial text-2xl font-semibold text-[#1F1916]">
                        Consultation Note Sent
                      </h4>
                      <p className="mt-1 text-sm text-[#334239]">
                        {submittedMessage}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedMessage(null)}
                        className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1916] underline underline-offset-4 hover:text-[#A97452]"
                      >
                        Send another inquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={120}
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="e.g. Nadine Ebai"
                        className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        minLength={6}
                        maxLength={40}
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        placeholder="+237 6XX XX XX XX"
                        className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-subject"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                      >
                        Consultation Topic
                      </label>
                      <select
                        id="inquiry-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                      >
                        {SUBJECT_PRESETS.map((preset) => (
                          <option key={preset} value={preset}>
                            {preset}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                      >
                        Email{" "}
                        <span className="font-normal lowercase text-[#786A61]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                    >
                      How Can We Help? *
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      minLength={3}
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your skin goals, desired bridal package dates, or questions about our treatments..."
                      className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1916] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#A97452] disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? "Sending Inquiry..." : "Send Consultation Request"}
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
