'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChefHat,
  Loader2,
  MessageCircle,
  Plus,
  Send,
  Users,
} from 'lucide-react';
import {
  BUSINESS_PROFILE,
  CATALOG_PRODUCTS,
  formatXaf,
} from '@/lib/catalog';

interface CateringSectionProps {
  onQuickAddProduct: (productId: string) => void;
}

export function CateringSection({ onQuickAddProduct }: CateringSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [eventType, setEventType] = useState('Wedding / Traditional Ceremony');
  const [guestCount, setGuestCount] = useState('50–100 Guests');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const cateringPacks = CATALOG_PRODUCTS.filter(
    (p) => p.department === 'catering'
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const subject = `Event Catering Quote: ${eventType} (${guestCount})`;

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderName,
          senderPhone,
          senderEmail: senderEmail.trim() || undefined,
          subject,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          data.error || 'Could not submit your catering request. Please check your details.'
        );
        return;
      }
      setSubmitted(true);
      setMessage('');
    } catch {
      setError('Network error while sending request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="catering" className="scroll-mt-20 bg-[#FAF8F4] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Photography & Catering Packages */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.18em] text-[#C87D2F] uppercase">
              On-Site Kitchen &amp; Event Catering
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#1C1B19] sm:text-4xl">
              Generous Kumba hospitality, cooked fresh for your guests.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
              From family thanksgivings and church fellowships to corporate
              workshops and weddings across Kumba, our kitchen &amp; bakery
              deliver hot Cameroonian plates, savory pastry trays, and chilled
              refreshments on a transparent budget.
            </p>

            {/* Photography Card */}
            <div className="relative mt-6 overflow-hidden rounded-3xl border border-[#D5E2DA] shadow-lg shadow-black/5">
              <img
                src="/images/restaurant-catering.jpg"
                alt="Ngassa Supermarket Cameroonian restaurant feast and catering platter with roasted plantains, spiced fish, greens, and fufu"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#122E22]/90 via-[#122E22]/45 to-transparent p-5 text-[#FAF8F4]">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C87D2F] px-3 py-1 text-white">
                    <ChefHat className="h-3.5 w-3.5" />
                    Freshly Prepared in Kumba
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                    <Users className="h-3.5 w-3.5 text-[#F2C27D]" />
                    20 to 300+ Guests
                  </span>
                </div>
              </div>
            </div>

            {/* Ready-to-Order Catering Packs */}
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {cateringPacks.map((pack) => (
                <div
                  key={pack.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#D5E2DA] bg-white p-4"
                >
                  <div>
                    <span className="text-[11px] font-bold tracking-wide text-[#C87D2F] uppercase">
                      {pack.unitLabel}
                    </span>
                    <h3 className="font-editorial mt-1 text-base font-semibold text-[#1C1B19]">
                      {pack.name}
                    </h3>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                    <span className="text-sm font-bold text-[#1B4332]">
                      {formatXaf(pack.priceXaf)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuickAddProduct(pack.id)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#EEF4F0] px-3 py-1.5 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add to Basket
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Custom Catering Quote Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#D5E2DA] bg-white p-6 shadow-lg shadow-[#1B4332]/5 sm:p-8">
              <div className="border-b border-[#D5E2DA]/80 pb-5">
                <span className="text-xs font-bold tracking-[0.16em] text-[#1B4332] uppercase">
                  Custom Menu &amp; Bulk Orders
                </span>
                <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#1C1B19]">
                  Request a Budget-Friendly Catering Quote
                </h3>
                <p className="mt-1 text-sm text-[#57534E]">
                  Tell us your date, estimated guests, and preferred dishes. Our
                  Sonac Street catering coordinator responds promptly.
                </p>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-[#EEF4F0] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#1B4332]" />
                  <h4 className="font-editorial mt-3 text-2xl font-semibold text-[#1C1B19]">
                    Catering Inquiry Received
                  </h4>
                  <p className="mt-2 text-sm text-[#57534E]">
                    Thank you, <strong>{senderName}</strong>! Your catering
                    request has been logged in our Store Portal. Our coordinator
                    will call or message you shortly on{' '}
                    <strong>{senderPhone}</strong>.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`${BUSINESS_PROFILE.whatsappUrl}?text=${encodeURIComponent(
                        `Hello Ngassa Supermarket Catering! I just submitted a catering quote request for ${eventType} (${guestCount}). My name is ${senderName}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#122E22]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#E9A95C]" />
                      Chat on WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-[#1B4332] px-5 py-2.5 text-xs font-semibold text-[#1B4332] hover:bg-white"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="catering-name"
                        className="block text-xs font-semibold text-[#1C1B19]"
                      >
                        Your Full Name *
                      </label>
                      <input
                        id="catering-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="e.g. Dr. Tanyi Martin"
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1B19] focus:border-[#1B4332] focus:bg-white focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="catering-phone"
                        className="block text-xs font-semibold text-[#1C1B19]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="catering-phone"
                        type="tel"
                        required
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        placeholder="+237 6XX XX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1B19] focus:border-[#1B4332] focus:bg-white focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="catering-email"
                      className="block text-xs font-semibold text-[#1C1B19]"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="catering-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1B19] focus:border-[#1B4332] focus:bg-white focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="catering-event-type"
                        className="block text-xs font-semibold text-[#1C1B19]"
                      >
                        Event Type
                      </label>
                      <select
                        id="catering-event-type"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1B19] focus:border-[#1B4332] focus:bg-white focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                      >
                        <option>Wedding / Traditional Ceremony</option>
                        <option>Birthday / Family Celebration</option>
                        <option>Corporate Meeting / Workshop</option>
                        <option>Church / Community Fellowship</option>
                        <option>Bakery Custom Cakes &amp; Pastries</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="catering-guests"
                        className="block text-xs font-semibold text-[#1C1B19]"
                      >
                        Estimated Guests
                      </label>
                      <select
                        id="catering-guests"
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1B19] focus:border-[#1B4332] focus:bg-white focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                      >
                        <option>20–40 Guests</option>
                        <option>50–100 Guests</option>
                        <option>100–200 Guests</option>
                        <option>200+ Guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="catering-message"
                      className="block text-xs font-semibold text-[#1C1B19]"
                    >
                      Event Date, Venue in Kumba &amp; Menu Preferences *
                    </label>
                    <textarea
                      id="catering-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us your event date, Kumba neighborhood/hall, preferred dishes (roasted fish, grilled chicken, fried rice, pastry trays, cakes, drinks crates), and target budget..."
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-stone-400 focus:border-[#1B4332] focus:bg-white focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#122E22] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Request...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-[#E9A95C]" />
                        Request Custom Catering Quote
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
