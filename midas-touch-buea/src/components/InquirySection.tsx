"use client";

import { useState, type FormEvent } from "react";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Navigation,
} from "lucide-react";
import { buildWhatsAppUrl, OPTIC_INFO } from "@/lib/optic-data";

export function InquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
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
          subject,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to send your message right now.");
      } else {
        setSuccessMsg(
          data.message ??
            "Your inquiry has been received by Midas Touch Optic Center."
        );
        setCustomerName("");
        setCustomerPhone("");
        setCustomerEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setError("Network error while sending your inquiry. Please try WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-[#101D2C]/10 bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#C4933F]/35 bg-[#C4933F]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6F26]">
            <MapPin className="h-3.5 w-3.5" />
            Visit Midas Touch in Molyko
          </p>
          <h2 className="font-editorial mt-4 text-4xl font-semibold text-[#101D2C] sm:text-5xl">
            Hours, Landmark Directions & Direct Inquiries
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#101D2C]/70 sm:text-base">
            Conveniently situated along Malingo Street in the heart of Molyko,
            Buea — minutes from the University of Buea junction.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left: Verified Address, Hours & Direct Lines */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#101D2C]/10 bg-[#FAFBFD] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#101D2C] text-[#C4933F]">
                  <Navigation className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#16697A]">
                    Exact Clinic Landmark
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#101D2C]">
                    Upstairs in the Green Building, Opposite Former Police
                    Station
                  </p>
                  <p className="mt-1 text-xs text-[#101D2C]/65">
                    Malingo Street, Molyko, Buea · South West Region, Cameroon
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#101D2C]/10 bg-[#FAFBFD] p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#16697A]">
                <Clock className="h-4 w-4" />
                Opening Hours
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                {OPTIC_INFO.hours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between border-b border-[#101D2C]/10 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[#101D2C]/75">{row.days}</dt>
                    <dd
                      className={
                        row.open
                          ? "font-semibold text-[#101D2C]"
                          : "font-semibold text-rose-700"
                      }
                    >
                      {row.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-2xl border border-[#101D2C]/10 bg-[#101D2C] p-6 text-[#FAFBFD]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFB76B]">
                Direct Reception & WhatsApp Lines
              </p>
              <div className="mt-4 space-y-3">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Midas Touch Optic Center, I have a question about an eye exam or prescription frames."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm transition-colors hover:bg-white/10"
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    WhatsApp & Appointments
                  </span>
                  <span className="font-mono font-semibold text-[#DFB76B]">
                    {OPTIC_INFO.whatsappDisplay}
                  </span>
                </a>
                <a
                  href={OPTIC_INFO.altPhoneHref}
                  className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm transition-colors hover:bg-white/10"
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <Phone className="h-4 w-4 text-[#C4933F]" />
                    Alternative Clinic Line
                  </span>
                  <span className="font-mono font-semibold text-[#FAFBFD]">
                    {OPTIC_INFO.altPhoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Online Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#101D2C]/10 bg-[#FAFBFD] p-6 shadow-sm sm:p-9"
            >
              <h3 className="font-editorial text-2xl font-semibold text-[#101D2C]">
                Send an Optical Inquiry
              </h3>
              <p className="mt-1 text-xs text-[#101D2C]/65">
                Questions about prescription lenses, Transitions upgrades, frame
                availability, or corporate eye screenings? Write directly to our
                Molyko opticians.
              </p>

              {error && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {successMsg && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
                    >
                      Your Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-[#101D2C]/15 bg-white px-4 py-3 text-sm text-[#101D2C] placeholder:text-[#101D2C]/35 focus:border-[#16697A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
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
                      className="mt-1.5 w-full rounded-xl border border-[#101D2C]/15 bg-white px-4 py-3 text-sm text-[#101D2C] placeholder:text-[#101D2C]/35 focus:border-[#16697A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#101D2C]/15 bg-white px-4 py-3 text-sm text-[#101D2C] placeholder:text-[#101D2C]/35 focus:border-[#16697A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
                    >
                      Subject *
                    </label>
                    <input
                      id="inq-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g., Transitions lens quote"
                      className="mt-1.5 w-full rounded-xl border border-[#101D2C]/15 bg-white px-4 py-3 text-sm text-[#101D2C] placeholder:text-[#101D2C]/35 focus:border-[#16697A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
                  >
                    Message *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how our opticians can assist you..."
                    className="mt-1.5 w-full rounded-xl border border-[#101D2C]/15 bg-white px-4 py-3 text-sm text-[#101D2C] placeholder:text-[#101D2C]/35 focus:border-[#16697A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16697A] px-6 py-3.5 text-sm font-semibold text-[#FAFBFD] shadow-sm transition-all hover:bg-[#101D2C] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#DFB76B]" />
                      Send Message to Optic Center
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
