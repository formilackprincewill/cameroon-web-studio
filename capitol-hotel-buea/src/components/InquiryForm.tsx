"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const INQUIRY_SUBJECTS = [
  "Corporate / NGO Long-Stay Rates",
  "Wedding or Banquet Hall Site Visit",
  "Group Dining & Authentic Cameroonian Buffet",
  "Airport Transfer & Buea Logistics",
  "General Clerks Quarters Desk Inquiry",
];

export function InquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(INQUIRY_SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name.trim(),
          customer_phone: phone.trim(),
          customer_email: email.trim() || undefined,
          subject,
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to send inquiry. Please check all fields.");
        return;
      }

      setSuccessMsg(
        data.message ||
          "Thank you! Our Clerks Quarters reception has received your message."
      );
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Network error. Please try again or reach us directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-mahogany/12 bg-alabaster p-6 shadow-sm sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
        Direct Desk Message
      </p>
      <h3 className="mt-1.5 font-serif text-2xl font-semibold text-mahogany">
        Send an Inquiry to Reception
      </h3>
      <p className="mt-2 text-sm text-umber">
        Planning a seminar delegation, extended stay in Clerks Quarters, or a
        traditional banquet menu? Write directly to our front desk.
      </p>

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="inq-name"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-umber"
            >
              Your Name *
            </label>
            <input
              id="inq-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="mt-1.5 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="inq-phone"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-umber"
            >
              Phone / WhatsApp *
            </label>
            <input
              id="inq-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+237 6XX XX XX XX"
              className="mt-1.5 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="inq-email"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-umber"
            >
              Email (Optional)
            </label>
            <input
              id="inq-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="inq-subject"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-umber"
            >
              Topic *
            </label>
            <select
              id="inq-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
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
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-umber"
          >
            Message *
          </label>
          <textarea
            id="inq-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your dates, delegation size, or dining preferences..."
            className="mt-1.5 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-sm border border-forest/30 bg-sage/70 px-4 py-3 text-sm text-forest-dark"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
          <p>{successMsg}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-mahogany px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:bg-forest disabled:opacity-60 sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-gold" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4 text-gold" />
            <span>Submit Inquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
