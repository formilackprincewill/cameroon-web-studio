"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquareHeart,
  Phone,
  Send,
  TrainFront,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
  buildWhatsAppLink,
} from "@/lib/catalog";

const INQUIRY_TOPICS = [
  "Custom Style Quote / Inspiration Photo",
  "Custom Hair Color / Human Hair Curls Blend",
  "Bridal, Vacation or Group Braiding Booking",
  "Kids / Sensitive Scalp Consultation",
  "Reschedule or General Studio Question",
];

export function LocationInquiry() {
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          message,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Could not submit your inquiry.");
        return;
      }

      setSuccessMessage(
        payload.message ||
          "Thank you! Our Silver Spring studio team has received your message."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-[#1F1523]/10 bg-[#F3EFE9]/75 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Downtown Silver Spring Studio Details */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#1F1523] p-7 text-[#FAF9F7] shadow-xl sm:p-9 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4F]">
                <MapPin className="h-3.5 w-3.5" />
                Visit Our Fenton Street Studio
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-white">
                Downtown Silver Spring, Maryland
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Relax in our private, welcoming Suite #4—designed for calm,
                unrushed braiding sessions with complimentary Wi-Fi and easy
                access from DC, Takoma Park, Bethesda, and Rockville.
              </p>

              <div className="mt-7 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B4F]" />
                  <div>
                    <p className="font-semibold text-white">Studio Address</p>
                    <p className="mt-0.5 text-white/80">{BUSINESS_ADDRESS}</p>
                    <p className="mt-1 text-xs text-[#E8D5B0]">
                      Enter via Door B on Fenton Street · Suite #4
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <TrainFront className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B4F]" />
                  <div>
                    <p className="font-semibold text-white">
                      Metro & Parking
                    </p>
                    <p className="mt-0.5 text-white/80">
                      7-minute walk from Silver Spring Metro (Red Line). Public
                      Montgomery County parking garages directly along Fenton
                      St.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B4F]" />
                  <div>
                    <p className="font-semibold text-white">Studio Hours</p>
                    <p className="mt-0.5 text-white/80">
                      Mon – Sat: 8:00 AM – 8:00 PM · Sun: 10:00 AM – 6:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B4F]" />
                  <div>
                    <p className="font-semibold text-white">
                      Call / Text / WhatsApp
                    </p>
                    <a
                      href={`tel:+${BUSINESS_PHONE_E164}`}
                      className="mt-0.5 block text-white/90 hover:text-[#E8D5B0]"
                    >
                      {BUSINESS_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B4F]" />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <a
                      href={`mailto:${BUSINESS_EMAIL}`}
                      className="mt-0.5 block text-white/90 hover:text-[#E8D5B0]"
                    >
                      {BUSINESS_EMAIL}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/12 pt-6">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#C89B4F] px-5 py-2.5 text-xs font-semibold text-[#1F1523] transition-colors hover:bg-[#E8D5B0]"
              >
                Open in Google Maps
              </a>
              <a
                href={buildWhatsAppLink(
                  "Hi TG Hair Braiding! I have a quick question about booking a braiding style in Silver Spring."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Custom Style / Hair Color / Group Inquiry Form */}
          <div className="rounded-3xl border border-[#1F1523]/10 bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#3D6B59]">
              <MessageSquareHeart className="h-3.5 w-3.5 text-[#C89B4F]" />
              Custom Style · Hair Color · Group Bookings
            </span>
            <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#1F1523] sm:text-3xl">
              Planning a Custom Look or Bridal Group?
            </h3>
            <p className="mt-2 text-sm text-[#5C4E63]">
              Have a specific ombré blend, human-hair curl texture, bridal
              party, or vacation group request? Send us a note and Tigist will
              follow up with a personalized USD quote.
            </p>

            {successMessage ? (
              <div className="mt-7 rounded-2xl border border-[#3D6B59]/25 bg-[#EAF2EE]/70 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#3D6B59]" />
                  <div>
                    <h4 className="font-editorial text-xl font-semibold text-[#1F1523]">
                      Inquiry Received
                    </h4>
                    <p className="mt-1 text-sm text-[#1F1523]/80">
                      {successMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessMessage(null)}
                      className="mt-4 text-xs font-semibold text-[#3D6B59] underline underline-offset-4"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="inquiry-topic"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="inquiry-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] focus:border-[#C89B4F] focus:outline-none"
                  >
                    {INQUIRY_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] focus:border-[#C89B4F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      required
                      placeholder="(240) 555-0142"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] focus:border-[#C89B4F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    placeholder="you@example.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] focus:border-[#C89B4F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                  >
                    Tell Us About Your Desired Style, Color or Event *
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    required
                    placeholder="e.g. Looking for waist-length honey blonde (#27/1B) bohemian knotless braids for 2 bridesmaids on July 18..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] focus:border-[#C89B4F] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3D6B59] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#315849] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending Inquiry..." : "Send Custom Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
