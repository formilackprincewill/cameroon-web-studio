"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Bike,
  CheckCircle2,
  ChefHat,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  BUSINESS_INFO,
  formatXaf,
  getStatusMeta,
  type OrderItemPayload,
} from "@/lib/menu";

interface TrackedOrder {
  booking_code?: string;
  customer_name?: string;
  fulfillment_type?: string;
  delivery_area?: string;
  delivery_address?: string;
  items?: OrderItemPayload[];
  subtotal_xaf?: number;
  delivery_fee_xaf?: number;
  total_xaf?: number;
  notes?: string;
  status?: string;
  created_at?: string;
}

interface OrderTrackerSectionProps {
  externalCode: string | null;
  recentOrderCode: string | null;
}

const PROGRESS_STEPS = [
  { key: "pending", label: "Pending", sub: "Ticket logged", icon: Clock },
  { key: "preparing", label: "Preparing", sub: "In kitchen", icon: ChefHat },
  {
    key: "out_for_delivery",
    label: "Out for Delivery",
    sub: "On the way",
    icon: Bike,
  },
  {
    key: "delivered",
    label: "Delivered",
    sub: "Enjoy your meal",
    icon: CheckCircle2,
  },
];

export function OrderTrackerSection({
  externalCode,
  recentOrderCode,
}: OrderTrackerSectionProps) {
  const [codeInput, setCodeInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setCodeInput(cleaned);
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch(
        `/api/orders/lookup?code=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setOrder(null);
        setErrorMsg(data.error || "Order code not found.");
        return;
      }
      setOrder(data.order as TrackedOrder);
    } catch {
      setOrder(null);
      setErrorMsg("Unable to reach kitchen tracker right now. Please retry.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (externalCode) {
      void runLookup(externalCode);
    }
  }, [externalCode]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(codeInput);
  }

  const statusMeta = order?.status ? getStatusMeta(order.status) : null;
  const parsedItems: OrderItemPayload[] = Array.isArray(order?.items)
    ? order.items
    : [];

  return (
    <section
      id="track"
      className="scroll-mt-20 border-y border-ivory-border bg-emerald-manyu py-16 text-ivory sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-plantain/40 bg-emerald-deep px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-amber-plantain">
            <Sparkles className="h-3.5 w-3.5" />
            Live Kitchen-to-Doorstep Status
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-bold tracking-tight text-ivory sm:text-4xl">
            Track Your Arahmeals Order
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-ivory/80 sm:text-base">
            Enter your <span className="font-mono text-amber-plantain">ARM-2026-XXXX</span>{" "}
            order ticket to follow your meal from our Bisec Junction kitchen to
            your Kumba doorstep.
          </p>
        </div>

        {/* Lookup Form */}
        <div className="mt-8 rounded-3xl border border-ivory/15 bg-emerald-deep/80 p-5 shadow-xl backdrop-blur-sm sm:p-7">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ivory/50" />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="Enter order code (e.g. ARM-2026-501)"
                aria-label="Order tracking code"
                className="w-full rounded-full border border-ivory/20 bg-white/10 py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-ivory placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-ivory/50 outline-none transition-colors focus:border-amber-plantain focus:bg-white/15"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !codeInput.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-plantain px-7 py-3.5 text-sm font-bold text-cocoa shadow-sm transition-all hover:bg-[#E3A64E] disabled:opacity-55"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking...
                </>
              ) : (
                "Track Order"
              )}
            </button>
          </form>

          {/* 1-Click Sample Chip */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-ivory/75 sm:justify-start">
            <span>Quick lookup:</span>
            <button
              type="button"
              onClick={() => void runLookup(BUSINESS_INFO.sampleOrderCode)}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-plantain/40 bg-amber-plantain/15 px-3 py-1 font-mono text-xs font-bold text-amber-plantain transition-colors hover:bg-amber-plantain hover:text-cocoa"
            >
              Try Sample: {BUSINESS_INFO.sampleOrderCode}
            </button>
            {recentOrderCode && recentOrderCode !== BUSINESS_INFO.sampleOrderCode && (
              <button
                type="button"
                onClick={() => void runLookup(recentOrderCode)}
                className="inline-flex items-center gap-1.5 rounded-full border border-ivory/30 bg-white/10 px-3 py-1 font-mono text-xs font-bold text-ivory transition-colors hover:bg-white/20"
              >
                Your Latest: {recentOrderCode}
              </button>
            )}
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mt-5 rounded-2xl border border-rose-400/40 bg-rose-950/50 px-4 py-3 text-sm text-rose-100"
            >
              {errorMsg}
            </div>
          )}

          {/* Result Card */}
          {order && statusMeta && (
            <div className="mt-6 rounded-2xl border border-ivory-border bg-ivory p-5 text-cocoa shadow-lg sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ivory-border pb-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cocoa-muted">
                    Order Ticket
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-2.5">
                    <h3 className="font-mono text-xl font-bold text-cocoa">
                      {order.booking_code || codeInput}
                    </h3>
                    <span
                      className={`rounded-full border px-3 py-0.5 text-xs font-bold ${statusMeta.badgeClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-cocoa-muted">
                    {statusMeta.description}
                  </p>
                </div>

                {typeof order.total_xaf === "number" && (
                  <div className="text-left sm:text-right">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-cocoa-muted">
                      Order Total
                    </span>
                    <span className="font-editorial text-2xl font-bold text-terracotta">
                      {formatXaf(order.total_xaf)}
                    </span>
                  </div>
                )}
              </div>

              {/* 4-Step Visual Progress Bar */}
              {order.status === "cancelled" ? (
                <div className="my-6 flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
                  <XCircle className="h-6 w-6 shrink-0 text-rose-600" />
                  <div className="text-sm">
                    <p className="font-bold">Order Cancelled</p>
                    <p className="text-xs text-rose-700">
                      Need to re-order? Call {BUSINESS_INFO.phoneDisplay} or
                      message us on WhatsApp.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="my-7">
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {PROGRESS_STEPS.map((step, idx) => {
                      const StepIcon = step.icon;
                      const isCompleted = statusMeta.stepIndex >= idx;
                      const isCurrent = statusMeta.stepIndex === idx;
                      return (
                        <div
                          key={step.key}
                          className={`relative flex flex-col items-center rounded-2xl border p-3.5 text-center transition-all ${
                            isCurrent
                              ? "border-terracotta bg-terracotta-soft/70 shadow-sm"
                              : isCompleted
                              ? "border-emerald-manyu/30 bg-emerald-soft/60"
                              : "border-ivory-border bg-white/70 opacity-60"
                          }`}
                        >
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full ${
                              isCurrent
                                ? "bg-terracotta text-ivory"
                                : isCompleted
                                ? "bg-emerald-manyu text-ivory"
                                : "bg-ivory-deep text-cocoa-muted"
                            }`}
                          >
                            <StepIcon className="h-5 w-5" />
                          </div>
                          <p className="mt-2.5 text-xs font-bold text-cocoa">
                            {step.label}
                          </p>
                          <p className="text-[11px] text-cocoa-muted">
                            {step.sub}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Order Details Summary */}
              <div className="grid gap-4 border-t border-ivory-border pt-5 sm:grid-cols-2">
                <div className="space-y-1.5 text-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-cocoa-muted">
                    Fulfillment Details
                  </p>
                  {order.customer_name && (
                    <p className="font-semibold text-cocoa">
                      Guest: {order.customer_name}
                    </p>
                  )}
                  <p className="inline-flex items-start gap-1.5 text-xs text-cocoa-muted">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" />
                    <span>
                      {order.fulfillment_type === "pickup"
                        ? "Pickup · "
                        : "Delivery · "}
                      {order.delivery_area || "Kumba"}
                      {order.delivery_address
                        ? ` — ${order.delivery_address}`
                        : ""}
                    </span>
                  </p>
                </div>

                <div className="space-y-1.5 text-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-cocoa-muted">
                    Dishes Ordered
                  </p>
                  {parsedItems.length > 0 ? (
                    <ul className="space-y-1 text-xs text-cocoa">
                      {parsedItems.map((it, idx) => (
                        <li key={`${it.name}-${idx}`} className="flex justify-between gap-2">
                          <span>
                            <strong>{it.qty}×</strong> {it.name}
                          </span>
                          <span className="shrink-0 font-semibold">
                            {formatXaf(it.price_xaf * it.qty)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-cocoa-muted">
                      Confirmed on kitchen ticket
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ivory-border pt-4 text-xs text-cocoa-muted">
                <span>
                  Questions about your dispatch rider? Contact our Kumba desk.
                </span>
                <a
                  href={`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
                    `Hello Arahmeals! Checking status for Order ${
                      order.booking_code || codeInput
                    }.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-emerald-manyu hover:text-terracotta"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Kitchen Desk
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
