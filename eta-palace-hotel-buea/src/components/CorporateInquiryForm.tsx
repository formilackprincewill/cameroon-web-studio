"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { Language } from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";

interface CorporateInquiryFormProps {
  lang: Language;
}

export function CorporateInquiryForm({ lang }: CorporateInquiryFormProps) {
  const t = getDictionary(lang).contact;
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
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
        const firstFieldError =
          data?.details && typeof data.details === "object"
            ? Object.values(data.details).flat()[0]
            : null;
        setErrorMsg(
          String(firstFieldError || data?.error || "Could not send inquiry.")
        );
        return;
      }

      setSubmitted(true);
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Erreur réseau. Veuillez réessayer."
          : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-[#B68938]/40 shadow-lg text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-2xl font-semibold text-[#1D1417]">
          {t.sentTitle}
        </h3>
        <p className="text-sm text-[#5C5350] max-w-md mx-auto leading-relaxed">
          {t.sentBody}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#1D1417] text-[#F8F6F2] text-sm font-semibold hover:bg-[#2A1E22] transition cursor-pointer"
        >
          {lang === "fr" ? "Envoyer une autre demande" : "Send Another Inquiry"}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-6 sm:p-8 border border-[#1D1417]/10 shadow-lg space-y-4"
    >
      <div>
        <h3 className="font-display text-2xl font-semibold text-[#1D1417]">
          {t.formTitle}
        </h3>
        <p className="text-sm text-[#5C5350] mt-1">{t.formSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div>
          <label
            htmlFor="inq-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-1.5"
          >
            {t.name} *
          </label>
          <input
            id="inq-name"
            type="text"
            required
            minLength={2}
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            className="w-full rounded-xl bg-[#F8F6F2] border border-[#1D1417]/15 px-4 py-2.5 text-sm text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
          />
        </div>
        <div>
          <label
            htmlFor="inq-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-1.5"
          >
            {t.phone} *
          </label>
          <input
            id="inq-phone"
            type="tel"
            required
            minLength={6}
            value={senderPhone}
            onChange={(e) => setSenderPhone(e.target.value)}
            placeholder="+237 6XX XX XX XX"
            className="w-full rounded-xl bg-[#F8F6F2] border border-[#1D1417]/15 px-4 py-2.5 text-sm text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="inq-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-1.5"
          >
            {t.email}
          </label>
          <input
            id="inq-email"
            type="email"
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            className="w-full rounded-xl bg-[#F8F6F2] border border-[#1D1417]/15 px-4 py-2.5 text-sm text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
          />
        </div>
        <div>
          <label
            htmlFor="inq-subject"
            className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-1.5"
          >
            {t.subject} *
          </label>
          <input
            id="inq-subject"
            type="text"
            required
            minLength={3}
            placeholder={t.subjectPlaceholder}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl bg-[#F8F6F2] border border-[#1D1417]/15 px-4 py-2.5 text-sm text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="inq-message"
          className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-1.5"
        >
          {t.message} *
        </label>
        <textarea
          id="inq-message"
          rows={4}
          required
          minLength={10}
          placeholder={t.messagePlaceholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl bg-[#F8F6F2] border border-[#1D1417]/15 px-4 py-2.5 text-sm text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
        >
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2E3B4E] hover:bg-[#1D1417] disabled:opacity-60 text-[#F8F6F2] font-semibold text-sm py-3.5 px-6 transition cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            {t.sending}
          </>
        ) : (
          <>
            <Send className="w-4 h-4 text-[#D4AA5A]" />
            {t.sendBtn}
          </>
        )}
      </button>
    </form>
  );
}
