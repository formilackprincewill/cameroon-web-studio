"use client";

import { useState, type FormEvent } from "react";
import {
  Calendar,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Sparkles,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/menu";

const EVENT_TYPES = [
  "Traditional Wedding / Reception",
  "Born-House Celebration (Manyu Feast)",
  "Corporate Meeting / NGO Workshop",
  "Graduation / Thanksgiving Feast",
  "Bulk Office Lunch Contract",
  "Other Private Event",
];

const CATERING_PACKAGES = [
  {
    title: "Born-House & Cultural Celebrations",
    guests: "30 – 300+ Guests",
    desc: "Authentic giant pots of Born House Plantains, Traditional Bayangi Eru, Ejagham Tanchot Soup, water fufu wraps, and chilled Foléré.",
  },
  {
    title: "Kumba Weddings & Receptions",
    guests: "100 – 500+ Guests",
    desc: "Full buffet presentation combining Manyu cultural classics, Ndolé Royale, charcoal-grilled fish & chicken, and smoky Jollof rice.",
  },
  {
    title: "Corporate, NGO & Office Lunches",
    guests: "15 – 150 Packs",
    desc: "Punctual individually sealed lunch boxes delivered hot to offices, hospitals, churches, and conference halls across Kumba.",
  },
];

export function CateringSection() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [guestCount, setGuestCount] = useState("80");
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedOk, setSubmittedOk] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    const subjectParts = [eventType];
    if (guestCount.trim()) subjectParts.push(`${guestCount.trim()} guests`);
    if (eventDate.trim()) subjectParts.push(eventDate.trim());
    const composedSubject = `Catering: ${subjectParts.join(" · ")}`.slice(
      0,
      160
    );

    const composedMessage = [
      `Event Type: ${eventType}`,
      guestCount.trim() ? `Estimated Guests: ${guestCount.trim()}` : null,
      eventDate.trim() ? `Preferred Date: ${eventDate.trim()}` : null,
      `Details: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName.trim(),
          sender_phone: senderPhone.trim(),
          sender_email: senderEmail.trim(),
          subject: composedSubject,
          message: composedMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || "Unable to submit your catering request. Please check your details."
        );
        return;
      }

      setSubmittedOk(true);
      setMessage("");
    } catch {
      setErrorMsg("Network error submitting inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="catering"
      className="scroll-mt-20 bg-parchment-grain py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Story & Event Packages */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
              <Sparkles className="h-3.5 w-3.5" />
              Event Catering &amp; Bulk Orders
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-bold tracking-tight text-cocoa sm:text-4xl">
              Celebrate Kumba&apos;s Big Moments with{" "}
              <span className="italic text-terracotta">
                Unforgettable Manyu Feasts.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base">
              Whether you are hosting a joyful{" "}
              <strong className="font-semibold text-cocoa">
                Born-House celebration
              </strong>
              , traditional wedding, graduation thanksgiving, or an executive
              NGO workshop in Kumba or Buea Road, Arahmeals delivers abundant,
              hygienically prepared trays right on schedule.
            </p>

            <div className="mt-8 space-y-4">
              {CATERING_PACKAGES.map((pkg) => (
                <div
                  key={pkg.title}
                  className="rounded-2xl border border-ivory-border bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-lg font-bold text-cocoa">
                      {pkg.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-3 py-1 text-xs font-bold text-emerald-manyu">
                      <Users className="h-3.5 w-3.5" />
                      {pkg.guests}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
                    {pkg.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Catering Quote Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-ivory-border bg-white p-6 shadow-lg sm:p-8">
              <div className="flex items-center gap-3 border-b border-ivory-border pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta">
                  <UtensilsCrossed className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-editorial text-xl font-bold text-cocoa">
                    Request a Catering Quote
                  </h3>
                  <p className="text-xs text-cocoa-muted">
                    Direct to our Kumba catering coordinator · Same-day response
                  </p>
                </div>
              </div>

              {submittedOk ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-soft text-emerald-manyu">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="font-editorial mt-4 text-2xl font-bold text-cocoa">
                    Catering Request Received!
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm text-cocoa-muted">
                    Thank you, <strong>{senderName}</strong>. Our Bisec Junction
                    catering coordinator has logged your{" "}
                    <strong>{eventType}</strong> inquiry and will reach out on{" "}
                    <strong>{senderPhone}</strong> shortly.
                  </p>
                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
                        `Hello Arahmeals! I just submitted a catering quote request for ${eventType} (${guestCount} guests). My name is ${senderName}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-manyu px-5 py-3 text-xs font-bold text-ivory hover:bg-emerald-deep"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedOk(false)}
                      className="rounded-full border border-ivory-border px-5 py-3 text-xs font-semibold text-cocoa hover:bg-ivory"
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
                        htmlFor="catering-name"
                        className="block text-xs font-semibold text-cocoa"
                      >
                        Your Full Name *
                      </label>
                      <input
                        id="catering-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={120}
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="e.g. Dr. Tanyi Ojong"
                        className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-terracotta focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="catering-phone"
                        className="block text-xs font-semibold text-cocoa"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="catering-phone"
                        type="tel"
                        required
                        minLength={6}
                        maxLength={40}
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        placeholder="+237 6XX XX XX XX"
                        className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-terracotta focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="catering-email"
                        className="block text-xs font-semibold text-cocoa"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="catering-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@organization.org"
                        className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-terracotta focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="catering-event"
                        className="block text-xs font-semibold text-cocoa"
                      >
                        Event Type *
                      </label>
                      <select
                        id="catering-event"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-terracotta focus:bg-white"
                      >
                        {EVENT_TYPES.map((ev) => (
                          <option key={ev} value={ev}>
                            {ev}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="catering-guests"
                        className="block text-xs font-semibold text-cocoa"
                      >
                        Estimated Guests / Packs
                      </label>
                      <input
                        id="catering-guests"
                        type="number"
                        min={10}
                        max={2000}
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-terracotta focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="catering-date"
                        className="block text-xs font-semibold text-cocoa"
                      >
                        Preferred Date
                      </label>
                      <div className="relative mt-1">
                        <Calendar className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-muted" />
                        <input
                          id="catering-date"
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-terracotta focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="catering-message"
                      className="block text-xs font-semibold text-cocoa"
                    >
                      Preferred Dishes, Venue &amp; Notes *
                    </label>
                    <textarea
                      id="catering-message"
                      required
                      minLength={10}
                      maxLength={1500}
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us your preferred Manyu dishes (e.g. Bayangi Eru, Born House Plantains, Tanchot Soup, Grilled Fish), Kumba venue, and serving time..."
                      className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none focus:border-terracotta focus:bg-white"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-manyu px-6 py-3.5 text-sm font-bold text-ivory shadow-md transition-all hover:bg-terracotta disabled:opacity-55"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting Catering Request...
                      </>
                    ) : (
                      "Request Custom Catering Quote"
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
