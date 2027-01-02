"use client";

import { useState, type FormEvent } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

const INQUIRY_TOPICS = [
  "NGO Mission & Field Team Hosting",
  "Conference Hall & Workshop Package",
  "Group Room Block (5+ Rooms)",
  "Corporate / Diplomatic Long-Stay Rate",
  "General Reception Inquiry",
];

export default function MissionsInquirySection() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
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
        setError(data.error || "Unable to send inquiry. Please try again.");
        return;
      }

      setSuccessMessage(
        data.message ||
          "Thank you! Our Bamenda missions & events desk has received your inquiry."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setOrganization("");
      setMessage("");
    } catch {
      setError("Network error while sending your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="missions" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Location & Institutional Hosting Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-terracotta">
                NGO Missions · Conferences · Group Stays
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-semibold leading-tight text-emerald-deep sm:text-5xl">
                Dedicated Hosting for Delegations &amp; Events
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Strategically located at Hospital Roundabout &amp; Ghana Street,
                Azam Hotel is a trusted base for humanitarian missions,
                regional conferences, corporate audits, and family gatherings in
                Bamenda.
              </p>

              <div className="mt-8 space-y-4 rounded-3xl border border-emerald-deep/10 bg-ivory-soft p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-gold-light">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                      Hotel Address
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-emerald-deep">
                      {HOTEL_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-gold-light">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                      Direct Reception Lines
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-emerald-deep">
                      <a
                        href={`tel:${HOTEL_INFO.phonePrimary.replace(/\s+/g, "")}`}
                        className="hover:text-terracotta"
                      >
                        {HOTEL_INFO.phonePrimary}
                      </a>
                      {" / "}
                      <a
                        href={`tel:${HOTEL_INFO.phoneSecondary.replace(/\s+/g, "")}`}
                        className="hover:text-terracotta"
                      >
                        {HOTEL_INFO.phoneSecondary}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-gold-light">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                      Reservations &amp; Missions Email
                    </p>
                    <a
                      href={`mailto:${HOTEL_INFO.email}`}
                      className="mt-0.5 block text-sm font-medium text-emerald-deep hover:text-terracotta"
                    >
                      {HOTEL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-gold-light">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                      Reception &amp; Security
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-emerald-deep">
                      {HOTEL_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-gold/40 bg-white px-5 py-4 text-xs text-muted">
              <Building2 className="h-5 w-5 shrink-0 text-terracotta" />
              <span>
                Official tax-compliant invoices, group catering, projector
                setup, and dedicated compound parking available on request.
              </span>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="rounded-3xl border border-emerald-deep/15 bg-white p-6 shadow-xl shadow-emerald-deep/5 sm:p-10 lg:col-span-7">
            <h3 className="font-editorial text-3xl font-semibold text-emerald-deep">
              Request a Mission, Conference, or Group Quote
            </h3>
            <p className="mt-2 text-sm text-muted">
              Share your expected dates, room count, or conference hall needs.
              Our management team responds quickly by phone, WhatsApp, or email.
            </p>

            {successMessage ? (
              <div className="mt-8 rounded-2xl border border-emerald-deep/20 bg-ivory p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-deep" />
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-emerald-deep">
                      Inquiry Received
                    </p>
                    <p className="mt-1 text-sm text-muted">{successMessage}</p>
                    <button
                      type="button"
                      onClick={() => setSuccessMessage(null)}
                      className="mt-5 rounded-full bg-emerald-deep px-5 py-2.5 text-xs font-semibold text-ivory transition hover:bg-emerald-mid"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-emerald-deep focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="+237 6XX XXX XXX"
                      className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-emerald-deep focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                    >
                      Email Address
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="coordinator@organization.org"
                      className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-emerald-deep focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-org"
                      className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                    >
                      Organization / NGO (Optional)
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. Regional Health Mission"
                      className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-emerald-deep focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                  >
                    Inquiry Type *
                  </label>
                  <select
                    id="inq-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-3 text-sm font-medium text-emerald-deep focus:border-gold focus:outline-none"
                  >
                    {INQUIRY_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                  >
                    Mission, Event, or Group Details *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us your preferred dates, number of rooms or delegates, catering/conference needs, and invoicing requirements..."
                    className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-3 text-sm text-emerald-deep focus:border-gold focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm font-medium text-terracotta">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-ivory shadow-md transition hover:bg-terracotta-soft disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending Inquiry..." : "Submit Mission Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
