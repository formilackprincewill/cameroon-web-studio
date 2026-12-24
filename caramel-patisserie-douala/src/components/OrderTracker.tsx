"use client";

import { useCallback, useEffect, useState } from "react";
import { Search, Check, XCircle, Sparkles, Calendar, MapPin } from "lucide-react";
import {
  ORDER_STATUS_META,
  ORDER_TYPE_META,
  formatXaf,
  type Language,
  type OrderStatus,
  type OrderType,
} from "@/lib/catalog";
import type { Dictionary } from "@/lib/i18n";

interface TrackedOrder {
  booking_code: string;
  customer_name?: string;
  order_type?: OrderType;
  product_name?: string;
  flavor_or_menu?: string | null;
  servings_or_qty?: number;
  inscription?: string | null;
  event_date?: string;
  fulfillment_type?: "pickup" | "delivery";
  delivery_zone?: string | null;
  estimated_total_xaf?: number;
  status?: OrderStatus;
  notes?: string | null;
}

interface OrderTrackerProps {
  lang: Language;
  t: Dictionary;
  externalLookupCode: { code: string; nonce: number } | null;
}

const SAMPLE_CODES = ["CAR-2026-601", "CAR-2026-602"] as const;

export function OrderTracker({
  lang,
  t,
  externalLookupCode,
}: OrderTrackerProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);

  const runLookup = useCallback(
    async (targetCode: string) => {
      const trimmed = targetCode.trim().toUpperCase();
      if (!trimmed) return;
      setCode(trimmed);
      setLoading(true);
      setErrorMsg(null);

      try {
        const res = await fetch(
          `/api/orders/lookup?code=${encodeURIComponent(trimmed)}`
        );
        const data = await res.json();
        if (!res.ok || !data.found) {
          setOrder(null);
          setErrorMsg(t.tracker.notFound);
          return;
        }
        setOrder(data.order as TrackedOrder);
      } catch {
        setOrder(null);
        setErrorMsg(t.tracker.notFound);
      } finally {
        setLoading(false);
      }
    },
    [t.tracker.notFound]
  );

  useEffect(() => {
    if (externalLookupCode?.code) {
      void runLookup(externalLookupCode.code);
    }
  }, [externalLookupCode, runLookup]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runLookup(code);
  };

  const currentStatus: OrderStatus =
    order?.status && order.status in ORDER_STATUS_META
      ? order.status
      : "pending";
  const statusMeta = ORDER_STATUS_META[currentStatus];
  const orderTypeMeta =
    order?.order_type && order.order_type in ORDER_TYPE_META
      ? ORDER_TYPE_META[order.order_type]
      : null;

  return (
    <section
      id="suivi"
      className="border-b border-[#E8DCCB] bg-[#F3ECE1]/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B97335]">
            {t.tracker.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#231712] sm:text-5xl">
            {t.tracker.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5C4538] sm:text-base">
            {t.tracker.subtitle}
          </p>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleFormSubmit}
          className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#DFD2C0] bg-[#FCF9F4] p-3 shadow-xs sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#B97335]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={t.tracker.inputPlaceholder}
              className="h-12 w-full rounded-xl bg-transparent pr-4 pl-11 font-mono text-sm font-semibold tracking-wider text-[#231712] uppercase placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:normal-case placeholder:text-[#9C8474] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#231712] px-7 text-xs font-semibold uppercase tracking-wider text-[#FCF9F4] transition-colors hover:bg-[#B97335] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? t.tracker.searching : t.tracker.searchCta}
          </button>
        </form>

        {/* Sample Test Chips */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#6B5244]">
          <span>{t.tracker.trySamples}</span>
          {SAMPLE_CODES.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => void runLookup(sample)}
              className="cursor-pointer rounded-full border border-[#DFC7AC] bg-[#FCF9F4] px-3.5 py-1 font-mono text-xs font-semibold text-[#231712] transition-colors hover:border-[#B97335] hover:bg-[#FAF2E8]"
            >
              {sample}
            </button>
          ))}
        </div>

        {/* Error */}
        {errorMsg && (
          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-center text-sm text-rose-900">
            {errorMsg}
          </div>
        )}

        {/* Order Result Card */}
        {order && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#DFC7AC] bg-[#FCF9F4] patisserie-card-shadow">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE5D8] bg-[#231712] px-6 py-5 text-[#FCF9F4]">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-lg font-bold tracking-wider text-[#F3D9BA]">
                    {order.booking_code}
                  </span>
                  {orderTypeMeta && (
                    <span className="rounded-full border border-[#FCF9F4]/20 bg-[#FCF9F4]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#FCF9F4]">
                      {lang === "fr"
                        ? orderTypeMeta.labelFr
                        : orderTypeMeta.labelEn}
                    </span>
                  )}
                </div>
                {order.customer_name && (
                  <p className="mt-1 text-xs text-[#D3BEA8]">
                    {t.tracker.client} : {order.customer_name}
                  </p>
                )}
              </div>

              <span
                className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${statusMeta.badgeClass}`}
              >
                {lang === "fr" ? statusMeta.labelFr : statusMeta.labelEn}
              </span>
            </div>

            {/* Progress Stepper */}
            <div className="border-b border-[#EFE5D8] px-6 py-6">
              {currentStatus === "cancelled" ? (
                <div className="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                  <span>{t.tracker.cancelledNotice}</span>
                </div>
              ) : (
                <div className="grid grid-cols-5 gap-2">
                  {t.tracker.steps.map((stepLabel, idx) => {
                    const completed = idx <= statusMeta.stepIndex;
                    const active = idx === statusMeta.stepIndex;
                    return (
                      <div key={stepLabel} className="flex flex-col items-center">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold transition-all ${
                            completed
                              ? "border-[#B97335] bg-[#B97335] text-[#FCF9F4]"
                              : "border-[#DFD2C0] bg-[#F3ECE1] text-[#8C7463]"
                          } ${active ? "ring-4 ring-[#B97335]/20" : ""}`}
                        >
                          {completed ? <Check className="h-4 w-4" /> : idx + 1}
                        </div>
                        <span
                          className={`mt-2 text-center text-[11px] font-medium sm:text-xs ${
                            completed ? "text-[#231712]" : "text-[#8C7463]"
                          }`}
                        >
                          {stepLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Order Details */}
            <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A5E4D]">
                  {t.tracker.creation}
                </span>
                <p className="mt-1 font-display text-2xl font-semibold text-[#231712]">
                  {order.product_name ?? "—"}
                </p>
                {order.flavor_or_menu && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#8F434C]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{order.flavor_or_menu}</span>
                  </p>
                )}
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between border-b border-[#EFE5D8] pb-2">
                  <span className="text-[#6B5244]">{t.tracker.quantity}</span>
                  <span className="font-semibold text-[#231712]">
                    {order.servings_or_qty ?? 1}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EFE5D8] pb-2">
                  <span className="inline-flex items-center gap-1.5 text-[#6B5244]">
                    <Calendar className="h-3.5 w-3.5 text-[#B97335]" />
                    {t.tracker.eventDate}
                  </span>
                  <span className="font-semibold text-[#231712]">
                    {order.event_date ?? "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EFE5D8] pb-2">
                  <span className="inline-flex items-center gap-1.5 text-[#6B5244]">
                    <MapPin className="h-3.5 w-3.5 text-[#B97335]" />
                    {t.tracker.fulfillment}
                  </span>
                  <span className="text-right font-semibold text-[#231712]">
                    {order.fulfillment_type === "delivery"
                      ? `${t.tracker.deliveryLabel} (${order.delivery_zone ?? "Douala"})`
                      : t.tracker.pickupLabel}
                  </span>
                </div>
                {typeof order.estimated_total_xaf === "number" && (
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#6B5244]">
                      {t.tracker.total}
                    </span>
                    <span className="font-display text-2xl font-bold text-[#B97335]">
                      {formatXaf(order.estimated_total_xaf, lang)}
                    </span>
                  </div>
                )}
              </div>

              {order.inscription && (
                <div className="rounded-xl border border-[#DFC7AC] bg-[#231712] px-5 py-3 text-center sm:col-span-2">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E5A76A]">
                    {t.tracker.inscription}
                  </span>
                  <span className="font-display text-xl italic text-[#FCF9F4]">
                    « {order.inscription} »
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
