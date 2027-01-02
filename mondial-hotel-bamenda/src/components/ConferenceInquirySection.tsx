"use client";

import {
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  buildWhatsAppUrl,
  HOTEL_INFO,
  INQUIRY_SUBJECTS,
} from "@/lib/hotel-data";

export default function ConferenceInquirySection() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState<string>(INQUIRY_SUBJECTS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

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
        setErrorMsg(
          data.error || "Unable to send your inquiry right now. Please try again."
        );
        return;
      }

      setSuccessMsg(
        data.message ||
          "Thank you! Our conferences & delegations desk will respond shortly."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setOrganization("");
      setMessage("");
    } catch {
      setErrorMsg(
        `Network error. Please reach us directly at ${HOTEL_INFO.phonePrimary}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="conferences"
      className="bg-[#FAF9F6] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Conferences, NGO Delegations & Group Stays Form */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0F6E56]">
              Conferences, NGO Delegations & Group Stays
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-[#0F1D33] sm:text-5xl">
              Host Your Mission or Event in Mankon
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0F1D33]/75">
              Planning a multi-day NGO workshop, corporate seminar, diplomatic
              delegation block, or banquet reception in Bamenda? Share your
              requirements for a bespoke XAF quotation with catering and hall
              setup.
            </p>

            <div className="mt-7 rounded-sm border border-[#0F1D33]/12 bg-white p-6 shadow-md sm:p-8">
              {successMsg ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3 rounded-sm border border-[#0F6E56]/30 bg-[#0F6E56]/8 p-5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0F6E56]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F6E56]">
                        Inquiry Submitted
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#0F1D33]">
                        {successMsg}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg(null)}
                    className="rounded-sm border border-[#0F1D33]/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33] hover:bg-[#0F1D33]/5"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/75"
                      >
                        Contact Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/75"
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
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-org"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/75"
                      >
                        Organization / NGO (Optional)
                      </label>
                      <input
                        id="inq-org"
                        type="text"
                        placeholder="e.g. UN Agency, Corporate Team"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/75"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        placeholder="coordinator@organization.org"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/75"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="inq-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none"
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
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33]/75"
                    >
                      Event Dates, Room Count & Requirements *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      placeholder="Tell us your expected dates, number of rooms or conference delegates, catering needs (coffee breaks, lunch buffet), and AV requirements..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] placeholder:text-[#0F1D33]/40 focus:border-[#0F6E56] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0F1D33] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6] transition-colors hover:bg-[#1A2D4D] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4 text-[#C99A49]" />
                    {submitting
                      ? "Sending Inquiry..."
                      : "Request Delegation / Event Proposal"}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Veterinary Junction Location & Reception Card */}
          <div id="location" className="scroll-mt-24 lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-sm border border-[#0F1D33]/15 bg-[#0F1D33] p-8 text-[#FAF9F6] shadow-xl">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C99A49]">
                  Location & Direct Reception
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#FAF9F6]">
                  Veterinary Junction, Mankon
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FAF9F6]/75">
                  Strategically positioned at Veterinary Junction in Mankon,
                  offering swift access to Bamenda&apos;s administrative
                  offices, commercial centers, and NGO corridors.
                </p>

                <div className="mt-7 space-y-5 border-t border-[#FAF9F6]/15 pt-6 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C99A49]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6]/60">
                        Address
                      </p>
                      <p className="mt-0.5 font-medium text-[#FAF9F6]">
                        {HOTEL_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C99A49]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6]/60">
                        24/7 Reception Desk
                      </p>
                      <div className="mt-1 flex flex-col gap-1">
                        <a
                          href={HOTEL_INFO.phonePrimaryHref}
                          className="font-semibold text-[#FAF9F6] transition-colors hover:text-[#C99A49]"
                        >
                          {HOTEL_INFO.phonePrimary}
                        </a>
                        <a
                          href={HOTEL_INFO.phoneSecondaryHref}
                          className="font-semibold text-[#FAF9F6] transition-colors hover:text-[#C99A49]"
                        >
                          {HOTEL_INFO.phoneSecondary}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C99A49]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6]/60">
                        Hours & Check-in
                      </p>
                      <p className="mt-0.5 text-[#FAF9F6]">
                        {HOTEL_INFO.hours}
                      </p>
                      <p className="text-xs text-[#FAF9F6]/70">
                        Check-in {HOTEL_INFO.checkInTime} · Check-out{" "}
                        {HOTEL_INFO.checkOutTime}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Delegation Capabilities */}
                <div className="mt-7 grid grid-cols-3 gap-3 border-t border-[#FAF9F6]/15 pt-6 text-center">
                  <div className="rounded-sm bg-[#1A2D4D]/80 p-3">
                    <Building2 className="mx-auto h-4 w-4 text-[#C99A49]" />
                    <p className="mt-1.5 text-xs font-semibold text-[#FAF9F6]">
                      Event Halls
                    </p>
                    <p className="text-[10px] text-[#FAF9F6]/65">
                      AV & Catering
                    </p>
                  </div>
                  <div className="rounded-sm bg-[#1A2D4D]/80 p-3">
                    <Users className="mx-auto h-4 w-4 text-[#C99A49]" />
                    <p className="mt-1.5 text-xs font-semibold text-[#FAF9F6]">
                      NGO Blocks
                    </p>
                    <p className="text-[10px] text-[#FAF9F6]/65">
                      Corporate Billing
                    </p>
                  </div>
                  <div className="rounded-sm bg-[#1A2D4D]/80 p-3">
                    <ShieldCheck className="mx-auto h-4 w-4 text-[#C99A49]" />
                    <p className="mt-1.5 text-xs font-semibold text-[#FAF9F6]">
                      24/7 Guard
                    </p>
                    <p className="text-[10px] text-[#FAF9F6]/65">
                      Gated Parking
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${HOTEL_INFO.fullName}, I would like to inquire about rooms or conference halls at Veterinary Junction, Mankon.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0F6E56] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6] transition-colors hover:bg-[#0B5542]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat With Mankon Reception on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
