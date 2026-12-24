"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Star,
} from "lucide-react";
import { BUSINESS_PROFILE } from "@/lib/catalog";

const INQUIRY_SUBJECTS = [
  "Grand Wedding & Banquet Quote (250+ Guests)",
  "Corporate Seminar & NGO Workshop (100 Guests)",
  "Group Hotel Stay & Executive Room Block",
  "Poolside & Tennis Club Day Retreat",
  "Restaurant, Catering & Concierge Inquiry",
];

export default function LocationAndQuote() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [subject, setSubject] = useState(INQUIRY_SUBJECTS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    customer_name: string;
    subject: string;
    whatsapp_url: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          subject,
          message,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || "Unable to send your inquiry right now.");
        return;
      }

      setSubmitted({
        customer_name: data.inquiry.customer_name,
        subject: data.inquiry.subject,
        whatsapp_url: data.whatsapp_url,
      });
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending your inquiry. Please try WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-20 sm:py-28 bg-ivory relative"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left: Alaska Street Location Sanctuary */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-lagoon">
                Alaska Street · Kumba
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-emerald leading-tight">
                A Quiet Landscaped Oasis Away From Town Noise
              </h2>
              <p className="mt-4 text-base text-muted leading-relaxed">
                Tucked peacefully along Alaska Street in Kumba, Elongo Gardens
                welcomes leisure travelers, executives, families, and grand
                celebration crowds with serene grounds and warm Cameroonian
                hospitality.
              </p>
            </div>

            <div className="rounded-3xl bg-emerald text-ivory p-7 space-y-5 shadow-xl border border-gold/20">
              <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-4">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-gold text-gold" />
                  <span className="font-serif text-2xl font-semibold text-white">
                    {BUSINESS_PROFILE.rating} ★
                  </span>
                </div>
                <span className="text-xs font-medium text-gold-soft uppercase tracking-[0.18em]">
                  {BUSINESS_PROFILE.reviewsLabel}
                </span>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-gold-soft shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Resort Address</p>
                    <p className="text-ivory/80 mt-0.5">
                      {BUSINESS_PROFILE.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-gold-soft shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">
                      Reservations & WhatsApp Desk
                    </p>
                    <a
                      href={BUSINESS_PROFILE.phoneHref}
                      className="text-gold-soft hover:underline font-medium mt-0.5 inline-block"
                    >
                      {BUSINESS_PROFILE.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-gold-soft shrink-0 mt-0.5" />
                  <div className="space-y-1 text-ivory/80">
                    <p className="font-semibold text-white">Resort Hours</p>
                    <p>{BUSINESS_PROFILE.hours.frontDesk}</p>
                    <p>Pool & Tennis: {BUSINESS_PROFILE.hours.poolAndTennis}</p>
                    <p>Restaurant & Bar: {BUSINESS_PROFILE.hours.restaurant}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_PROFILE.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold hover:bg-gold-soft text-emerald-deep px-5 py-3 text-xs font-bold uppercase tracking-wider transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Elongo+Gardens+Hotel+Alaska+Street+Kumba+Cameroon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider transition"
                >
                  Open Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Event Quote & Concierge Form */}
          <div className="lg:col-span-7 ivory-card rounded-3xl p-7 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-lagoon">
              Custom Wedding, Banquet & Corporate Quotes
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-emerald">
              Request a Tailored Event or Catering Proposal
            </h3>
            <p className="mt-2 text-sm text-muted">
              Planning a 250+ guest wedding, multi-day corporate summit, or
              private poolside banquet? Share your vision and our events team
              will respond promptly.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-emerald/[0.06] border border-emerald/20 p-6 sm:p-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-emerald font-semibold text-sm">
                  <CheckCircle2 className="h-5 w-5 text-lagoon" />
                  Inquiry Received by Elongo Gardens Events Desk
                </div>
                <p className="text-sm text-charcoal leading-relaxed">
                  Thank you,{" "}
                  <span className="font-semibold">
                    {submitted.customer_name}
                  </span>
                  . Your request regarding{" "}
                  <span className="font-semibold">{submitted.subject}</span> is
                  logged in our concierge inbox.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={submitted.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald hover:bg-emerald-light text-ivory px-5 py-3 text-xs font-semibold transition"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-soft" />
                    Follow Up on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="rounded-xl border border-emerald/20 px-4 py-3 text-xs font-semibold text-emerald hover:bg-white transition cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold text-emerald mb-1.5"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      minLength={2}
                      placeholder="e.g. Clarisse Mbella"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-xl border border-emerald/18 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold text-emerald mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      minLength={7}
                      placeholder="+237 6XX XXX XXX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full rounded-xl border border-emerald/18 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold text-emerald mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      placeholder="you@organization.org"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full rounded-xl border border-emerald/18 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block text-xs font-semibold text-emerald mb-1.5"
                    >
                      Inquiry Topic *
                    </label>
                    <select
                      id="inq-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-emerald/18 bg-white px-3.5 py-3 text-sm text-charcoal focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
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
                    className="block text-xs font-semibold text-emerald mb-1.5"
                  >
                    Event Date, Estimated Guests & Catering Details *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    minLength={10}
                    placeholder="Tell us your preferred date, guest count, hall & garden setup, catering preferences, or suite room block needs..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-emerald/18 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald hover:bg-emerald-light disabled:opacity-60 text-ivory px-7 py-3.5 text-sm font-semibold transition shadow-md cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Proposal Request...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-gold-soft" />
                      Send Event & Concierge Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
