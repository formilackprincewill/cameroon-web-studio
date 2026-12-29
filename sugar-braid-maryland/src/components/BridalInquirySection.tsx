"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_EMAIL,
  INQUIRY_TOPICS,
  STUDIO_LOCATIONS,
} from "@/lib/catalog";

export function BridalInquirySection() {
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [locationPreference, setLocationPreference] = useState<
    "silver-spring" | "bowie" | "either"
  >("either");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [partySize, setPartySize] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          location_preference: locationPreference,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          event_date: eventDate,
          party_size: partySize,
          message,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(
          json.error || "Could not send your inquiry. Please try again."
        );
        return;
      }

      setSuccessMsg(
        json.message ||
          "Thank you! Our bridal & custom color concierge will contact you within 24 hours."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setEventDate("");
      setPartySize("");
      setMessage("");
    } catch {
      setErrorMsg("Network error while sending your inquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="bridal"
      className="border-t border-[#241618]/10 bg-[#F4EAE3]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Concierge Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C58B65]">
              Bespoke Styling Concierge
            </p>
            <h2 className="font-editorial mt-2 text-4xl font-semibold tracking-tight text-[#241618] sm:text-5xl">
              Bridal, Group &amp; Custom Color Inquiries
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#644F52]">
              Planning a DMV wedding party, girls&apos; getaway braiding session,
              or a custom honey-caramel / ginger ombre blend? Share your vision
              and our lead stylists will craft a private schedule at either
              Maryland studio.
            </p>

            <div className="mt-8 space-y-4">
              {STUDIO_LOCATIONS.map((studio) => (
                <div
                  key={studio.id}
                  className="rounded-2xl border border-[#241618]/10 bg-[#FDFBF8] p-5 shadow-xs"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C58B65]">
                    {studio.shortName} Studio
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-[#241618]">
                    <MapPin className="h-4 w-4 text-[#C58B65]" />
                    {studio.address}, {studio.cityStateZip}
                  </p>
                  <a
                    href={studio.phoneHref}
                    className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#644F52] hover:text-[#C58B65]"
                  >
                    <Phone className="h-4 w-4 text-[#C58B65]" />
                    {studio.phoneDisplay}
                  </a>
                </div>
              ))}

              <div className="rounded-2xl border border-[#C58B65]/30 bg-[#241618] p-5 text-[#FDFBF8]">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C58B65]">
                  Direct Concierge Email
                </p>
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[#FDFBF8] hover:text-[#C58B65]"
                >
                  <Mail className="h-4 w-4 text-[#C58B65]" />
                  {BUSINESS_EMAIL}
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-[#241618]/10 bg-[#FDFBF8] p-6 shadow-sm sm:p-9">
              {successMsg ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-editorial mt-4 text-3xl font-semibold text-[#241618]">
                    Inquiry Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#644F52]">
                    {successMsg}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg(null)}
                    className="mt-6 rounded-full bg-[#241618] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FDFBF8] hover:bg-[#3A2427]"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C58B65]">
                    <Sparkles className="h-4 w-4" />
                    Custom Request Form
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-topic"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="inquiry-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                      >
                        {INQUIRY_TOPICS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-studio"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]"
                      >
                        Preferred Studio
                      </label>
                      <select
                        id="inquiry-studio"
                        value={locationPreference}
                        onChange={(e) =>
                          setLocationPreference(
                            e.target.value as
                              | "silver-spring"
                              | "bowie"
                              | "either"
                          )
                        }
                        className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                      >
                        <option value="either">
                          Either Maryland Studio
                        </option>
                        <option value="silver-spring">
                          Silver Spring (Georgia Ave)
                        </option>
                        <option value="bowie">Bowie Studio Lounge</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Brianna Carter"
                        className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="(240) 555-0148"
                        className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]"
                      >
                        Email
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="brianna@example.com"
                        className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-date"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]"
                      >
                        Event / Target Date
                      </label>
                      <input
                        id="inquiry-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-party"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]"
                      >
                        Party Size
                      </label>
                      <input
                        id="inquiry-party"
                        type="text"
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        placeholder="e.g. Bride + 4"
                        className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]"
                    >
                      Tell Us About Your Vision *
                    </label>
                    <textarea
                      id="inquiry-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your desired braid styles, custom color blends (e.g. #27/#30/1B), or bridal timeline..."
                      className="mt-2 w-full rounded-2xl border border-[#241618]/15 bg-white px-4 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#241618] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FDFBF8] shadow-md transition-colors hover:bg-[#3A2427] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#C58B65]" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-[#C58B65]" />
                        Send Bridal / Custom Inquiry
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
