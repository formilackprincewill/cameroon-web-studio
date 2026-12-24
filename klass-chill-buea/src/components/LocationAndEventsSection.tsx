"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  PartyPopper,
  Phone,
  Send,
} from "lucide-react";
import { LOUNGE_PROFILE, buildWhatsAppLink } from "@/lib/catalog";

const EVENT_SUBJECTS = [
  "Birthday Party & VIP Booth Setup",
  "Private Karaoke Night / Group Takeover",
  "Corporate After-Work Chill & Grill",
  "University / Graduation Celebration",
  "General Question",
];

export default function LocationAndEventsSection() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState(EVENT_SUBJECTS[0]);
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
          sender_name: senderName,
          sender_phone: senderPhone,
          sender_email: senderEmail,
          subject,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Unable to send your event inquiry.");
        return;
      }

      setSuccessMsg(
        data.message ||
          "Your inquiry has been received! Our lounge host will reach out shortly."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setMessage("");
    } catch {
      setErrorMsg("Network error while sending inquiry. Please try WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="events" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Hours & Location */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9933C]">
                <MapPin className="h-3.5 w-3.5" />
                Visit Klass Chill in Molyko
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#F6F3EC] sm:text-4xl">
                Find Us on{" "}
                <span className="italic text-[#D9933C]">Malingo Street</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C9C3B6]">
                {LOUNGE_PROFILE.locationFull}. Easy access from UB Junction and
                Molyko main road — shaded greenery by afternoon, glowing ember
                lights and karaoke by night.
              </p>
            </div>

            {/* Hours Card */}
            <div className="botanical-card rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F6F3EC]">
                <Clock className="h-4 w-4 text-[#D9933C]" />
                Opening Hours
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                {LOUNGE_PROFILE.hours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between border-b border-[#F6F3EC]/8 pb-2.5 last:border-none last:pb-0"
                  >
                    <dt className="text-[#C9C3B6]">{row.days}</dt>
                    <dd
                      className={`font-semibold ${
                        row.days === "Monday"
                          ? "text-amber-300/80"
                          : "text-[#F6F3EC]"
                      }`}
                    >
                      {row.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct Contacts */}
            <div className="botanical-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1C3D2E] text-[#D9933C]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-[#C9C3B6]">Primary WhatsApp</p>
                    <p className="text-sm font-bold text-[#F6F3EC]">
                      {LOUNGE_PROFILE.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <a
                  href={buildWhatsAppLink(
                    "Hello Klass Chill (Malingo Street, Buea)! I would like to inquire about a table or event."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#D9933C] px-4 py-2 text-xs font-bold text-[#101914] transition hover:bg-[#E7AE62]"
                >
                  Chat Now
                </a>
              </div>

              <div className="flex items-center gap-3 border-t border-[#F6F3EC]/10 pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1C3D2E] text-[#E7AE62]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-[#C9C3B6]">Alternative Hotline</p>
                  <a
                    href={`tel:+${LOUNGE_PROFILE.altPhoneRaw}`}
                    className="text-sm font-bold text-[#F6F3EC] hover:text-[#D9933C]"
                  >
                    {LOUNGE_PROFILE.altPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Private Event Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#D9933C]/30 bg-[#15221B]/95 p-6 shadow-2xl sm:p-8">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9933C]">
                <PartyPopper className="h-4 w-4" />
                Birthdays, Takeovers &amp; Private Events
              </div>
              <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#F6F3EC] sm:text-3xl">
                Plan a Private Celebration at Klass Chill
              </h3>
              <p className="mt-2 text-sm text-[#C9C3B6]">
                Hosting 15+ guests, a surprise birthday, or a corporate chill
                night? Drop your details and our Molyko events host will send a
                custom grill, cocktail &amp; karaoke package.
              </p>

              {successMsg ? (
                <div className="mt-6 rounded-2xl border border-emerald-400/35 bg-emerald-950/50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-300" />
                  <p className="mt-3 text-base font-semibold text-[#F6F3EC]">
                    {successMsg}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg(null)}
                    className="mt-4 rounded-full border border-[#F6F3EC]/20 px-5 py-2 text-xs font-semibold text-[#F6F3EC] hover:border-[#D9933C]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="e.g., Clarisse Njie"
                        className="mt-1.5 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] placeholder:text-[#C9C3B6]/45 outline-none focus:border-[#D9933C]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                        WhatsApp / Phone *
                      </label>
                      <input
                        type="tel"
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        placeholder="+237 6XX XXX XXX"
                        className="mt-1.5 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] placeholder:text-[#C9C3B6]/45 outline-none focus:border-[#D9933C]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] placeholder:text-[#C9C3B6]/45 outline-none focus:border-[#D9933C]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                        Event Type *
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] outline-none focus:border-[#D9933C]"
                      >
                        {EVENT_SUBJECTS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                      Event Details (Date, Guest Count, Grill / Cocktail Wishes) *
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us your preferred date, estimated number of guests, and if you want VR gaming or karaoke stage priority..."
                      className="mt-1.5 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] placeholder:text-[#C9C3B6]/45 outline-none focus:border-[#D9933C]"
                      required
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-sm text-red-200">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="ember-glow inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D9933C] px-7 py-3.5 text-sm font-bold text-[#101914] transition hover:bg-[#E7AE62] disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Private Event Inquiry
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
