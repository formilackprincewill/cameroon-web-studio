"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Car,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Wifi,
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

const INQUIRY_SUBJECTS = [
  "Group Room Block / Corporate Stay",
  "Private Rooftop or Poolside Event",
  "Spa & Weekend Retreat Package",
  "Airport / Douala Transfer Inquiry",
  "General Concierge Question",
];

export function LocationAndInquiry() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState(INQUIRY_SUBJECTS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName.trim(),
          sender_phone: senderPhone.trim(),
          sender_email: senderEmail.trim() || null,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || "Please check all inquiry fields and try again."
        );
        return;
      }

      setSuccessMsg(
        data.message ||
          "Thank you! Your inquiry has been received by Blue Empire Hotel Concierge."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setMessage("");
    } catch {
      setErrorMsg(
        "Unable to send your message right now. Please reach our 24-hour desk on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-alabaster py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Location & Direct Reception Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-teal">
              Location, Directions & Concierge
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-sapphire sm:text-4xl">
              Find Us in the Heart of Molyko, Buea
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-sapphire/75">
              Ideally positioned behind Molyko Stadium off Central Market Road
              (Bokova Road area), Blue Empire Hotel offers effortless access to
              the University of Buea, Molyko business corridors, and scenic
              Mount Cameroon foothill views.
            </p>

            {/* Info Stack */}
            <div className="mt-8 space-y-4">
              <div className="rounded-sm border border-sapphire/10 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-sapphire text-gold">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-sapphire">
                      Verified Address
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sapphire">
                      {HOTEL_INFO.addressLine1}
                    </p>
                    <p className="text-xs text-sapphire/70">
                      {HOTEL_INFO.addressLine2}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-sm border border-sapphire/10 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-sapphire text-gold">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-sapphire">
                      24-Hour Reservations & Front Desk
                    </h3>
                    <div className="mt-2 space-y-1.5 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={`tel:${HOTEL_INFO.primaryPhoneTel}`}
                          className="font-semibold text-sapphire hover:text-teal"
                        >
                          {HOTEL_INFO.primaryPhoneDisplay}
                        </a>
                        <span className="rounded-sm bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                          Primary WhatsApp
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-sapphire/75">
                        {HOTEL_INFO.secondaryPhones.map((p) => (
                          <a
                            key={p.tel}
                            href={`tel:${p.tel}`}
                            className="hover:text-teal"
                          >
                            {p.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-sm border border-sapphire/10 bg-white p-4">
                  <Clock className="h-4 w-4 text-teal" />
                  <p className="mt-2 text-xs font-semibold text-sapphire">
                    24-Hour Desk
                  </p>
                  <p className="mt-0.5 text-[11px] text-sapphire/65">
                    Late check-in welcome
                  </p>
                </div>
                <div className="rounded-sm border border-sapphire/10 bg-white p-4">
                  <Car className="h-4 w-4 text-teal" />
                  <p className="mt-2 text-xs font-semibold text-sapphire">
                    Free Parking
                  </p>
                  <p className="mt-0.5 text-[11px] text-sapphire/65">
                    Secured on-site lot
                  </p>
                </div>
                <div className="rounded-sm border border-sapphire/10 bg-white p-4">
                  <Wifi className="h-4 w-4 text-teal" />
                  <p className="mt-2 text-xs font-semibold text-sapphire">
                    Free Wi-Fi
                  </p>
                  <p className="mt-0.5 text-[11px] text-sapphire/65">
                    Rooms, pool & rooftop
                  </p>
                </div>
              </div>

              <a
                href={`${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
                  "Hello Blue Empire Hotel Buea, please share directions or help me plan a stay/event."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#167A51] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-colors hover:bg-[#126443]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat Directly on WhatsApp ({HOTEL_INFO.primaryPhoneDisplay})
              </a>
            </div>
          </div>

          {/* Right: Event / Group / Corporate Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-sapphire/10 bg-white p-6 shadow-[0_14px_40px_rgba(12,24,41,0.06)] sm:p-9">
              <div className="border-b border-sapphire/10 pb-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Events, Corporate Retreats & Group Stays
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-sapphire">
                  Send a Concierge or Group Inquiry
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-sapphire/70">
                  Planning a conference delegation, university visit, rooftop
                  birthday, or multi-room corporate block in Buea? Message our
                  management team directly.
                </p>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-xs font-medium text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>{successMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                    >
                      Your Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      placeholder="Full name or organization"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire placeholder:text-sapphire/40 focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      minLength={6}
                      maxLength={40}
                      placeholder="+237 6XX XX XX XX"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire placeholder:text-sapphire/40 focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      maxLength={160}
                      placeholder="name@company.com"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire placeholder:text-sapphire/40 focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                    >
                      Inquiry Topic *
                    </label>
                    <select
                      id="inq-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire focus:border-teal focus:bg-white focus:outline-none"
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
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                  >
                    Event or Stay Details *
                  </label>
                  <textarea
                    id="inq-message"
                    required
                    minLength={10}
                    maxLength={2000}
                    rows={5}
                    placeholder="Share preferred dates, number of rooms or guests, catering/rooftop needs, or spa requests..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire placeholder:text-sapphire/40 focus:border-teal focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-sapphire px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-sapphire-light disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-gold" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-gold" />
                      Submit Inquiry to Hotel Desk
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
