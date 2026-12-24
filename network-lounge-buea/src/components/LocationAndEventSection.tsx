"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/catalog";

export default function LocationAndEventSection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState("Birthday & VIP Bottle Night");
  const [preferredDate, setPreferredDate] = useState("");
  const [expectedGuests, setExpectedGuests] = useState("20");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const parsedGuests = expectedGuests.trim()
        ? Number.parseInt(expectedGuests, 10)
        : null;

      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerEmail,
          eventType,
          preferredDate,
          expectedGuests:
            parsedGuests && Number.isFinite(parsedGuests) ? parsedGuests : null,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not submit your inquiry.");
        return;
      }

      setSuccess({
        message: data.message,
        whatsappUrl: data.whatsappUrl,
      });
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setError("Network error while sending inquiry. Please try WhatsApp directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="location"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[#D68838]/15 bg-[#141110]"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Chief Street Location & Contact Card */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#D68838] mb-3">
              <MapPin className="w-3.5 h-3.5" />
              <span>Chief Street · Molyko, Buea</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F7F2EA] leading-tight">
              Visit Network Lounge or Plan a{" "}
              <span className="italic text-[#D68838]">Private Event</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#C8BEB2] leading-relaxed">
              Positioned right at the entrance of Chief Street across from NFC Bank,
              steps from the Main Palace — easy parking, crisp air-conditioning,
              and glowing charcoal grills late into the night.
            </p>
          </div>

          <div className="velvet-card rounded-3xl p-6 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#D68838]/15 border border-[#D68838]/30 flex items-center justify-center text-[#D68838] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D68838]">
                  Exact Address
                </h3>
                <p className="text-sm text-[#F7F2EA] font-medium mt-1 leading-relaxed">
                  {BUSINESS_INFO.locationFull}
                </p>
              </div>
            </div>

            <div className="ember-divider" />

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#D68838]/15 border border-[#D68838]/30 flex items-center justify-center text-[#D68838] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D68838]">
                  Lounge & Delivery Hours
                </h3>
                <p className="text-sm text-[#F7F2EA] font-medium mt-1">
                  {BUSINESS_INFO.hoursDisplay}
                </p>
                <p className="text-xs text-[#C8BEB2] mt-0.5">
                  Early Molyko Delivery Kitchen opens from 9:30 AM daily
                </p>
              </div>
            </div>

            <div className="ember-divider" />

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#D68838]/15 border border-[#D68838]/30 flex items-center justify-center text-[#D68838] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D68838]">
                  Direct Lines & WhatsApp
                </h3>
                <p className="text-sm text-[#F7F2EA]">
                  WhatsApp & Orders:{" "}
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#D68838] hover:underline"
                  >
                    {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </p>
                <p className="text-sm text-[#C8BEB2]">
                  Secondary Line:{" "}
                  <a
                    href={BUSINESS_INFO.secondaryPhoneHref}
                    className="font-medium text-[#F7F2EA] hover:text-[#D68838] transition-colors"
                  >
                    {BUSINESS_INFO.secondaryPhoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Network+Restaurant+and+Lounge+Chief+Street+Molyko+Buea+Cameroon"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#110F0E] hover:bg-[#241E1B] border border-[#D68838]/30 text-xs font-semibold text-[#F7F2EA] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#D68838]" />
                <span>Open in Google Maps</span>
              </a>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-xs font-semibold text-[#F7F2EA] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Private Event & Group Inquiry Form */}
        <div id="events" className="lg:col-span-7">
          <div className="velvet-card rounded-3xl p-6 sm:p-9">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D68838] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Private Celebrations & Corporate Mixers</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F2EA]">
              Host Your Night at Network Lounge
            </h3>
            <p className="mt-2 text-sm text-[#C8BEB2]">
              Planning a birthday dinner, graduation feast, cocktail reception, or
              executive group buyout for 15–120 guests? Tell our events host what you
              have in mind.
            </p>

            {success ? (
              <div className="mt-6 rounded-2xl bg-[#110F0E] border border-[#D68838]/40 p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D68838]/20 text-[#D68838] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-display text-xl font-semibold text-[#F7F2EA]">
                  Private Event Inquiry Logged
                </h4>
                <p className="text-sm text-[#C8BEB2] max-w-md mx-auto">
                  {success.message}
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                  <a
                    href={success.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#0B1410] font-bold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSuccess(null)}
                    className="px-5 py-3 rounded-xl bg-[#1B1715] border border-[#D68838]/30 text-sm font-semibold text-[#F7F2EA] hover:border-[#D68838] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="eventName"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="eventName"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Mirabel Ndi"
                      className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] placeholder:text-[#C8BEB2]/45 focus:outline-none focus:border-[#D68838]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="eventPhone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="eventPhone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] placeholder:text-[#C8BEB2]/45 focus:outline-none focus:border-[#D68838]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="eventType"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                    >
                      Event Type *
                    </label>
                    <select
                      id="eventType"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-3.5 py-3 text-sm text-[#F7F2EA] focus:outline-none focus:border-[#D68838]"
                    >
                      <option value="Birthday & VIP Bottle Night">Birthday & VIP Bottle Night</option>
                      <option value="Corporate Mixer / Dinner">Corporate Mixer / Dinner</option>
                      <option value="Graduation & Group Feast">Graduation & Group Feast</option>
                      <option value="Private Lounge Buyout">Private Lounge Buyout</option>
                      <option value="Catering & Bulk Grill Order">Catering & Bulk Grill Order</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="eventDate"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="eventDate"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-3.5 py-3 text-sm text-[#F7F2EA] focus:outline-none focus:border-[#D68838]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="eventGuests"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                    >
                      Est. Guests
                    </label>
                    <input
                      id="eventGuests"
                      type="number"
                      min={1}
                      max={300}
                      value={expectedGuests}
                      onChange={(e) => setExpectedGuests(e.target.value)}
                      className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-3.5 py-3 text-sm text-[#F7F2EA] focus:outline-none focus:border-[#D68838]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="eventEmail"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="eventEmail"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="host@company.cm"
                    className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] placeholder:text-[#C8BEB2]/45 focus:outline-none focus:border-[#D68838]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="eventMessage"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                  >
                    Event Vision, Menu & Bottle Preferences *
                  </label>
                  <textarea
                    id="eventMessage"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your preferred setup, mixed grill platters, custom cocktail pitchers, DJ/music ambiance, or budget..."
                    className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] placeholder:text-[#C8BEB2]/45 focus:outline-none focus:border-[#D68838]"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#9E2A2B]/25 border border-[#9E2A2B] px-4 py-3 text-sm text-[#F7F2EA]"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D68838] hover:bg-[#E7A55B] text-[#110F0E] font-bold text-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Private Event Inquiry</span>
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
