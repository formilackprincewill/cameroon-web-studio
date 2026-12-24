'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  MapPin,
  Package,
  PackageSearch,
  Search,
  Truck,
  XCircle,
} from 'lucide-react';
import {
  formatXaf,
  ORDER_STATUS_META,
  type OrderItemPayload,
  type OrderStatus,
} from '@/lib/catalog';

interface TrackedOrder {
  booking_code: string;
  customer_name?: string;
  fulfillment_type?: string;
  delivery_area?: string;
  delivery_address?: string;
  items?: OrderItemPayload[];
  subtotal_xaf?: number;
  delivery_fee_xaf?: number;
  total_xaf?: number;
  status?: string;
  notes?: string | null;
  created_at?: string;
}

interface OrderTrackerSectionProps {
  externalCode: string | null;
  onExternalCodeConsumed: () => void;
}

const SAMPLE_CODES = ['NGS-2026-1101', 'NGS-2026-1102'];

const STEPS = [
  { key: 'pending', label: 'Pending', sub: 'Order received', icon: ClipboardCheck },
  { key: 'packing', label: 'Packing', sub: 'Market & kitchen prep', icon: Package },
  {
    key: 'out_for_delivery',
    label: 'Out for Delivery',
    sub: 'Kumba rider / pickup ready',
    icon: Truck,
  },
  {
    key: 'delivered',
    label: 'Delivered',
    sub: 'Completed',
    icon: CheckCircle2,
  },
] as const;

export function OrderTrackerSection({
  externalCode,
  onExternalCodeConsumed,
}: OrderTrackerSectionProps) {
  const [codeInput, setCodeInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);

  const performLookup = useCallback(async (rawCode: string) => {
    const cleaned = rawCode.trim().toUpperCase();
    if (!cleaned) return;

    setCodeInput(cleaned);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/orders/lookup?code=${encodeURIComponent(cleaned)}`,
        { cache: 'no-store' }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setOrder(null);
        setError(
          data.error || `No order found for reference code "${cleaned}".`
        );
        return;
      }
      setOrder(data.order as TrackedOrder);
    } catch {
      setOrder(null);
      setError('Unable to reach our order tracking server. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (externalCode) {
      performLookup(externalCode);
      onExternalCodeConsumed();
    }
  }, [externalCode, onExternalCodeConsumed, performLookup]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    performLookup(codeInput);
  }

  const normalizedStatus = (order?.status || 'pending') as OrderStatus;
  const statusMeta =
    ORDER_STATUS_META[normalizedStatus] ?? ORDER_STATUS_META.pending;
  const isCancelled = normalizedStatus === 'cancelled';

  const parsedItems: OrderItemPayload[] = Array.isArray(order?.items)
    ? order.items
    : [];

  return (
    <section
      id="track"
      className="scroll-mt-20 border-y border-[#D5E2DA] bg-[#EEF4F0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#1B4332] uppercase ring-1 ring-[#D5E2DA]">
            <PackageSearch className="h-3.5 w-3.5 text-[#C87D2F]" />
            Real-Time Dispatch Tracker
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#1C1B19] sm:text-4xl">
            Track your Ngassa Supermarket order live.
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#57534E]">
            Enter your <span className="font-mono font-semibold">NGS-2026-XXXX</span>{' '}
            reference slip below to follow every stage from basket packing to
            Kumba doorstep delivery.
          </p>
        </div>

        {/* Search Bar + Sample Chips */}
        <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-[#D5E2DA] bg-white p-5 shadow-md shadow-[#1B4332]/5 sm:p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="Enter order code (e.g. NGS-2026-1101)"
                aria-label="Order tracking code"
                className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] py-3 pr-4 pl-11 font-mono text-sm font-semibold tracking-wide text-[#1C1B19] uppercase placeholder:font-sans placeholder:font-normal placeholder:normal-case placeholder:text-stone-400 focus:border-[#1B4332] focus:bg-white focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading || codeInput.trim().length < 4}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#122E22] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking...
                </>
              ) : (
                'Track Order'
              )}
            </button>
          </form>

          {/* Sample Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
            <span className="font-medium">Try live sample orders:</span>
            {SAMPLE_CODES.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => performLookup(sample)}
                className="rounded-full border border-[#D5E2DA] bg-[#FAF8F4] px-3 py-1 font-mono text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-white"
              >
                {sample}
              </button>
            ))}
          </div>

          {/* Error Banner */}
          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Result Card */}
          {order && (
            <div className="mt-6 border-t border-[#D5E2DA] pt-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-stone-500 uppercase">
                    Order Reference
                  </span>
                  <h3 className="font-mono text-2xl font-bold text-[#1B4332]">
                    {order.booking_code}
                  </h3>
                  {order.customer_name && (
                    <p className="mt-0.5 text-sm text-[#57534E]">
                      Prepared for{' '}
                      <strong className="text-[#1C1B19]">
                        {order.customer_name}
                      </strong>
                    </p>
                  )}
                </div>
                <span
                  className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-bold ${statusMeta.badgeClass}`}
                >
                  {statusMeta.label}
                </span>
              </div>

              {/* 4-Step Progress Stepper */}
              {isCancelled ? (
                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                  <div>
                    <p className="font-semibold">Order Cancelled</p>
                    <p className="text-xs text-rose-800/80">
                      {statusMeta.description}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {STEPS.map((step, index) => {
                    const StepIcon = step.icon;
                    const completed = index <= statusMeta.stepIndex;
                    const current = index === statusMeta.stepIndex;
                    return (
                      <div
                        key={step.key}
                        className={`relative rounded-2xl border p-3.5 transition-all ${
                          current
                            ? 'border-[#1B4332] bg-[#EEF4F0] ring-2 ring-[#1B4332]/15'
                            : completed
                              ? 'border-[#D5E2DA] bg-[#FAF8F4]'
                              : 'border-stone-200 bg-white opacity-60'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                              completed
                                ? 'bg-[#1B4332] text-white'
                                : 'bg-stone-100 text-stone-400'
                            }`}
                          >
                            <StepIcon className="h-4 w-4" />
                          </div>
                          <span className="text-[11px] font-bold text-stone-400">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs font-bold text-[#1C1B19]">
                          {step.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#57534E]">
                          {step.sub}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Delivery & Itemized Details */}
              <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl bg-[#FAF8F4] p-4 ring-1 ring-[#D5E2DA] sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-stone-500 uppercase">
                    Fulfillment &amp; Location
                  </p>
                  <p className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-[#1C1B19]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C87D2F]" />
                    <span>
                      {order.delivery_area ||
                        'Sonac Street (Opposite Marcklords Hotel)'}
                    </span>
                  </p>
                  {order.delivery_address && (
                    <p className="mt-1 pl-5 text-xs text-[#57534E]">
                      {order.delivery_address}
                    </p>
                  )}
                  <p className="mt-2 pl-5 text-xs font-medium text-[#1B4332] capitalize">
                    Mode: {order.fulfillment_type || 'delivery'}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold tracking-wider text-stone-500 uppercase">
                    Basket Summary
                  </p>
                  {parsedItems.length > 0 ? (
                    <ul className="mt-1.5 space-y-1 text-xs text-[#1C1B19]">
                      {parsedItems.map((item, idx) => (
                        <li key={idx} className="flex justify-between gap-2">
                          <span>
                            <strong>{item.qty}×</strong> {item.name}
                          </span>
                          <span className="shrink-0 font-semibold">
                            {formatXaf(item.price_xaf * item.qty)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1.5 text-xs text-[#57534E]">
                      Order details confirmed at store desk.
                    </p>
                  )}

                  {typeof order.total_xaf === 'number' && (
                    <div className="mt-2.5 flex items-center justify-between border-t border-stone-200 pt-2 text-sm font-bold text-[#1B4332]">
                      <span>Order Total</span>
                      <span>{formatXaf(order.total_xaf)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
