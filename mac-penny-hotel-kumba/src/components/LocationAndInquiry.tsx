"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
} from "lucide-react";
import { buildWhatsAppGeneralUrl, HOTEL_INFO } from "@/lib/rooms";

export function LocationAndInquiry() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("Corporate / Group Booking Inquiry");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmittedMessage(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName.trim(),
          sender_phone: senderPhone.trim(),
          sender_email: senderEmail.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Please verify your details and try again.");
        return;
      }

      setSubmittedMessage(
        data.message ?? "Your inquiry has been received by our front desk."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setMessage("");
    } catch {
      setError(
        "Unable to send your inquiry right now. Please call or WhatsApp our front desk directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-alabaster py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Location, Directions & Direct Contacts */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark">
                Find Us in Kumba
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl">
                Directly Opposite Buea Road Park
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-obsidian/75 sm:text-base">
                Whether you are arriving by inter-city agency from Buea, Limbe,
                or Douala, or hosting visiting partners in Meme Division, Mac
                Penny Hotel sits at Kumba&apos;s easiest-to-locate transit
                landmark.
              </p>
            </div>

            {/* Landmark Card */}
            <div className="rounded-sm border border-obsidian/10 bg-parchment p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-forest text-gold-light">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-obsidian">
                    Exact Address &amp; Landmark
                  </h3>
                  <p className="mt-1 text-sm text-obsidian/80">
                    {HOTEL_INFO.address}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-sm bg-obsidian px-2.5 py-1 font-mono text-xs font-semibold text-gold-light">
                      <Compass className="h-3.5 w-3.5" />
                      Plus Code: {HOTEL_INFO.plusCode}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-forest/25 bg-white px-2.5 py-1 text-xs font-medium text-forest">
                      <Clock className="h-3.5 w-3.5" />
                      Reception {HOTEL_INFO.receptionHours}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-obsidian/10 pt-5 text-xs text-obsidian/75 sm:grid-cols-2">
                <div>
                  <p className="font-semibold uppercase tracking-wider text-obsidian">
                    Arriving from Buea / Mutengene
                  </p>
                  <p className="mt-1 leading-relaxed">
                    Alight at Buea Road Park on entry into Kumba; Mac Penny
                    Hotel is located directly across the road—less than a
                    2-minute walk.
                  </p>
                </div>
                <div>
                  <p className="font-semibold uppercase tracking-wider text-obsidian">
                    Business &amp; Town Access
                  </p>
                  <p className="mt-1 leading-relaxed">
                    Quick taxi and motorbike access to Kumba Main Market, Sonac
                    Street banks, administrative offices, and Fiango.
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Direct Contact Channels */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={buildWhatsAppGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-sm border border-forest/20 bg-forest p-5 text-alabaster transition-colors hover:bg-forest-light"
              >
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-light">
                    WhatsApp Booking Line
                  </span>
                  <p className="mt-1 text-sm font-semibold">
                    {HOTEL_INFO.whatsappDisplay}
                  </p>
                  <p className="mt-0.5 text-xs text-alabaster/75">
                    Tap to chat directly with reception
                  </p>
                </div>
              </a>

              <div className="rounded-sm border border-obsidian/15 bg-white p-5">
                <div className="flex items-start gap-3">
                  <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                      Direct Call Lines (24/7)
                    </span>
                    <div className="mt-1 flex flex-col space-y-1 text-sm font-semibold text-obsidian">
                      <a
                        href={HOTEL_INFO.phonePrimaryHref}
                        className="hover:text-gold-dark"
                      >
                        {HOTEL_INFO.phonePrimaryDisplay}
                      </a>
                      <a
                        href={HOTEL_INFO.phoneSecondaryHref}
                        className="hover:text-gold-dark"
                      >
                        {HOTEL_INFO.phoneSecondaryDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-sm border border-obsidian/10 bg-white px-5 py-3.5 text-sm">
              <Mail className="h-4 w-4 text-gold-dark" />
              <span className="text-obsidian/65">Email Reservations:</span>
              <a
                href={`mailto:${HOTEL_INFO.email}`}
                className="font-semibold text-obsidian hover:text-gold-dark"
              >
                {HOTEL_INFO.email}
              </a>
            </div>
          </div>

          {/* Right: Group, Corporate & Extended Stay Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-sm border border-obsidian/15 bg-white p-6 shadow-md sm:p-8">
              <div className="flex items-start gap-3 border-b border-obsidian/10 pb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-parchment text-forest">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                    Groups, NGOs &amp; Long Stays
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-obsidian">
                    Send a Corporate or Group Inquiry
                  </h3>
                  <p className="mt-1 text-xs text-obsidian/65">
                    Booking multiple rooms for an NGO mission, family visit, or
                    extended work assignment? Message management directly.
                  </p>
                </div>
              </div>

              {submittedMessage && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-sm border border-forest/30 bg-forest/5 p-4 text-sm text-forest"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submittedMessage}</span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-sm border border-red-300 bg-red-50 p-4 text-sm text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                    >
                      Your Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      placeholder="Full Name or Organization"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full rounded-sm border border-obsidian/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-obsidian focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="+237 6XX XXX XXX"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      className="w-full rounded-sm border border-obsidian/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-obsidian focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      placeholder="name@organization.org"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="w-full rounded-sm border border-obsidian/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-obsidian focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                    >
                      Inquiry Type *
                    </label>
                    <select
                      id="inq-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-sm border border-obsidian/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-obsidian focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
                    >
                      <option value="Corporate / Group Booking Inquiry">
                        Corporate / Group Booking
                      </option>
                      <option value="NGO & Field Mission Accommodation">
                        NGO &amp; Field Mission Stay
                      </option>
                      <option value="Extended / Monthly Stay Rate">
                        Extended / Monthly Stay Rate
                      </option>
                      <option value="Family Event & Diaspora Group">
                        Family Event / Diaspora Group
                      </option>
                      <option value="General Hotel Question">
                        General Hotel Question
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                  >
                    Message &amp; Room Needs *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    placeholder="Tell us your estimated dates, number of rooms needed, and any special arrangements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-sm border border-obsidian/20 bg-alabaster/40 px-3.5 py-2.5 text-sm text-obsidian focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-alabaster transition-colors hover:bg-forest-light disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-gold-light" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5 text-gold-light" />
                      Submit Inquiry to Management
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
