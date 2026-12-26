"use client";

import { useState } from "react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const INQUIRY_TOPICS = [
  "Medicine Stock Check",
  "Clinic / Hospital Bulk Supply",
  "NGO / Community Health Order",
  "Pharmacist Question",
] as const;

export function LocationInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] =
    useState<(typeof INQUIRY_TOPICS)[number]>("Medicine Stock Check");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          organization,
          topic,
          message,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(
          data.error || "Please complete the required inquiry fields."
        );
        return;
      }

      setSuccessMsg(
        data.message ||
          "Thank you! Our Pharmacie Fiango dispensary team will respond shortly."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setOrganization("");
      setMessage("");
    } catch {
      setError("Network error while sending your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappUrl = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} (Bai Bikom, Fiango), I would like to confirm medicine stock or clinic supply availability.`
  );

  return (
    <section id="supply" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Location Card */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#16A34A]">
              Visit Bai Bikom · Fiango
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#0D4F4F] sm:text-4xl">
              Stock Checks &amp; Clinic / NGO Supply
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#111827]/75">
              Looking for a specific branded or generic molecule before making
              the trip? Or coordinating medical supplies for a clinic, school,
              or NGO health outreach in Meme Division? Send us your list and our
              dispensary team will verify availability and batch expiry.
            </p>

            <div className="mt-7 space-y-4 rounded-3xl border border-[#0D4F4F]/15 bg-[#F9FBF9] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0D4F4F]">
                    Address
                  </p>
                  <p className="mt-0.5 text-sm text-[#111827]">
                    {BUSINESS_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0D4F4F]">
                    Dispensary Hours
                  </p>
                  <p className="mt-0.5 text-sm text-[#111827]">
                    Monday – Saturday: 7:30 AM – 8:30 PM
                  </p>
                  <p className="text-xs text-[#111827]/65">
                    Sunday: 9:00 AM – 6:00 PM (Duty rotation posted on counter)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0D4F4F]">
                    Phone &amp; WhatsApp
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#111827]">
                    {BUSINESS_PHONE_DISPLAY}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Message Pharmacist on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#0D4F4F]/15 bg-[#F9FBF9] p-6 shadow-xs sm:p-8"
            >
              <div className="flex items-center gap-2.5 border-b border-[#0D4F4F]/10 pb-4">
                <Building2 className="h-5 w-5 text-[#16A34A]" />
                <h3 className="font-editorial text-xl font-semibold text-[#0D4F4F]">
                  Submit Stock Check or Supply Request
                </h3>
              </div>

              {error && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-red-50 p-3.5 text-xs text-red-800 ring-1 ring-red-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {successMsg && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900 ring-1 ring-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                  <span>{successMsg}</span>
                </div>
              )}

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="inq-topic"
                    className="block text-xs font-semibold text-[#111827]"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="inq-topic"
                    value={topic}
                    onChange={(e) =>
                      setTopic(
                        e.target.value as (typeof INQUIRY_TOPICS)[number]
                      )
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0D4F4F] focus:outline-none"
                  >
                    {INQUIRY_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold text-[#111827]"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Dr. Tabi / Ngwa Paul"
                      className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0D4F4F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold text-[#111827]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0D4F4F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-org"
                      className="block text-xs font-semibold text-[#111827]"
                    >
                      Clinic / NGO / School (Optional)
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. Fiango Health Center"
                      className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0D4F4F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold text-[#111827]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="contact@clinic.org"
                      className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0D4F4F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold text-[#111827]"
                  >
                    Medicines, Quantities, or Question *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="List the exact medicine names, dosages, or bulk supply quantities you want us to verify..."
                    className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0D4F4F] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D4F4F] px-6 py-3.5 text-sm font-semibold text-[#F9FBF9] shadow-sm transition hover:bg-[#083737] disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending to Pharmacie Fiango...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Stock / Supply Inquiry
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
