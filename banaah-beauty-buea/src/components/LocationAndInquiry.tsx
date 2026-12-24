"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { buildWhatsAppLink, BUSINESS_INFO } from "@/lib/catalog";

const INQUIRY_SUBJECTS = [
  "Bridal & Event Glam Package",
  "Family / Group Booking (3+ Guests)",
  "Braiding Hair & Extensions Question",
  "Facial Skin Consultation",
  "General Salon Question",
] as const;

export default function LocationAndInquiry() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState<string>(INQUIRY_SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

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
        setError(data.error || "Could not send your inquiry. Please try again.");
        return;
      }

      setSuccessMsg(
        data.message ||
          "Thank you! Our Molyko reception team has received your message."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const directWhatsApp = buildWhatsAppLink(
    `Hello ${BUSINESS_INFO.name} (Opposite Eta Palace Hotel, Molyko), I have a question about your beauty services.`
  );

  return (
    <section id="contact" className="bg-[#FAF6F2] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Location & Verified Hours */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B87A56]">
              Visit Banaah in Molyko
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#1E1716] sm:text-5xl">
              Easy to Find, Open Late for You
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6B5B56] sm:text-base">
              Step into calm luxury right along the Molyko Main Road. Whether you are stopping
              in after lectures, after office hours, or for a Sunday refresh, our lounge is
              ready for you.
            </p>

            <div className="mt-8 space-y-4">
              {/* Address */}
              <div className="rounded-3xl border border-[#EEDFD7] bg-white p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FAF6F2] text-[#B87A56]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#1E1716]">
                      Salon Location
                    </h3>
                    <p className="mt-1 text-sm text-[#6B5B56]">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Hours */}
              <div className="rounded-3xl border border-[#EEDFD7] bg-white p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FAF6F2] text-[#B87A56]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="w-full">
                    <h3 className="font-editorial text-xl font-semibold text-[#1E1716]">
                      Verified Opening Hours
                    </h3>
                    <dl className="mt-2.5 space-y-2 text-sm">
                      {BUSINESS_INFO.hoursDetail.map((row) => (
                        <div
                          key={row.days}
                          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF6F2] pb-1.5 last:border-none last:pb-0"
                        >
                          <dt className="font-medium text-[#1E1716]">{row.days}</dt>
                          <dd className="text-[#6B5B56]">{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>

              {/* Direct Contacts */}
              <div className="rounded-3xl border border-[#EEDFD7] bg-[#1E1716] p-6 text-[#FAF6F2]">
                <h3 className="font-editorial text-2xl font-semibold">
                  Direct Reception &amp; WhatsApp
                </h3>
                <p className="mt-1 text-xs text-[#EEDFD7]/80">
                  Prefer a quick voice call or WhatsApp voice note? Reach our front desk directly.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B87A56] px-4 py-3 text-xs font-semibold tracking-wide text-white transition hover:bg-[#9B6241]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {BUSINESS_INFO.whatsappDisplay}
                  </a>
                  <a
                    href={BUSINESS_INFO.altPhoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#EEDFD7]/30 bg-white/10 px-4 py-3 text-xs font-semibold tracking-wide text-[#FAF6F2] transition hover:bg-white/20"
                  >
                    <Phone className="h-4 w-4 text-[#EEDFD7]" />
                    {BUSINESS_INFO.altPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-[#EEDFD7] bg-white p-6 shadow-sm sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B87A56]">
                Concierge &amp; Custom Consultations
              </p>
              <h3 className="font-editorial mt-2 text-3xl font-semibold text-[#1E1716] sm:text-4xl">
                Send a Message to Our Reception Desk
              </h3>
              <p className="mt-2 text-sm text-[#6B5B56]">
                Planning bridal glam, a family salon day, or have questions about hair textures
                and facial care? Drop us a note and our team will reply promptly.
              </p>

              {successMsg ? (
                <div className="mt-8 rounded-3xl border border-[#B87A56]/30 bg-[#FAF6F2] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#B87A56]" />
                  <h4 className="font-editorial mt-3 text-2xl font-semibold text-[#1E1716]">
                    Message Received
                  </h4>
                  <p className="mt-2 text-sm text-[#6B5B56]">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg(null)}
                    className="mt-5 inline-flex items-center justify-center rounded-full border border-[#1E1716]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#1E1716] transition hover:border-[#B87A56]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="e.g. Clarisse Nkongho"
                        className="w-full rounded-2xl border border-[#EEDFD7] bg-[#FAF6F2] px-4 py-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                      >
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        placeholder="+237 6XX XX XX XX"
                        className="w-full rounded-2xl border border-[#EEDFD7] bg-[#FAF6F2] px-4 py-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-2xl border border-[#EEDFD7] bg-[#FAF6F2] px-4 py-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-subject"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                      >
                        Topic *
                      </label>
                      <select
                        id="inq-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full rounded-2xl border border-[#EEDFD7] bg-[#FAF6F2] px-4 py-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:bg-white focus:outline-none"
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
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="inq-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us your preferred date, hair or nail style inspiration, or group size..."
                      className="w-full rounded-2xl border border-[#EEDFD7] bg-[#FAF6F2] px-4 py-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1716] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6F2] transition hover:bg-[#B87A56] disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Inquiry
                      </>
                    )}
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
