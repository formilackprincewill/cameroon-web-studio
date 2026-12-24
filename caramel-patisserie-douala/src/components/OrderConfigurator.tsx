"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Sparkles,
  Store,
  Truck,
  Cake,
  Gift,
  UtensilsCrossed,
  Calendar,
  Minus,
  Plus,
  Search,
  AlertCircle,
} from "lucide-react";
import {
  BUSINESS_INFO,
  CAKE_FLAVORS,
  CATALOG_ITEMS,
  DELIVERY_ZONES,
  computeOrderEstimate,
  formatXaf,
  type FulfillmentType,
  type Language,
  type OrderType,
} from "@/lib/catalog";
import type { Dictionary } from "@/lib/i18n";

export interface ConfiguratorPreset {
  orderType: OrderType;
  productName: string;
  nonce: number;
}

interface OrderConfiguratorProps {
  lang: Language;
  t: Dictionary;
  preset: ConfiguratorPreset | null;
  onTrackCode: (code: string) => void;
}

interface CreatedOrderReceipt {
  booking_code: string;
  customer_name: string;
  order_type: OrderType;
  product_name: string;
  flavor_or_menu: string | null;
  servings_or_qty: number;
  inscription: string | null;
  event_date: string;
  fulfillment_type: FulfillmentType;
  delivery_zone: string | null;
  subtotal_xaf: number;
  delivery_fee_xaf: number;
  estimated_total_xaf: number;
}

function getDefaultTomorrowDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

function getTodayDate(): string {
  return new Date().toISOString().split("T")[0];
}

export function OrderConfigurator({
  lang,
  t,
  preset,
  onTrackCode,
}: OrderConfiguratorProps) {
  const [orderType, setOrderType] = useState<OrderType>("custom_cake");
  const [productName, setProductName] = useState<string>(
    CATALOG_ITEMS.find((i) => i.orderType === "custom_cake")!.productName
  );
  const [flavorOrMenu, setFlavorOrMenu] = useState<string>(
    CAKE_FLAVORS[0].value
  );
  const [servingsOrQty, setServingsOrQty] = useState<number>(1);
  const [inscription, setInscription] = useState<string>("");
  const [eventDate, setEventDate] = useState<string>(getDefaultTomorrowDate);
  const [fulfillmentType, setFulfillmentType] =
    useState<FulfillmentType>("pickup");
  const [deliveryZone, setDeliveryZone] = useState<string>(
    DELIVERY_ZONES[0].value
  );
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<CreatedOrderReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const itemsForMode = useMemo(
    () => CATALOG_ITEMS.filter((i) => i.orderType === orderType),
    [orderType]
  );

  const selectedItem = useMemo(
    () =>
      itemsForMode.find((i) => i.productName === productName) ?? itemsForMode[0],
    [itemsForMode, productName]
  );

  // Apply external preset from MenuShowcase cards or Hero CTA
  useEffect(() => {
    if (!preset) return;
    setReceipt(null);
    setErrorMsg(null);
    setOrderType(preset.orderType);
    const matchingItem =
      CATALOG_ITEMS.find(
        (i) =>
          i.orderType === preset.orderType &&
          i.productName === preset.productName
      ) ?? CATALOG_ITEMS.find((i) => i.orderType === preset.orderType)!;
    setProductName(matchingItem.productName);
    setServingsOrQty(matchingItem.defaultQty);
    if (preset.orderType === "custom_cake") {
      setFlavorOrMenu((prev) =>
        CAKE_FLAVORS.some((f) => f.value === prev)
          ? prev
          : CAKE_FLAVORS[0].value
      );
    } else {
      setFlavorOrMenu("");
    }
  }, [preset]);

  const handleModeChange = (nextMode: OrderType) => {
    setOrderType(nextMode);
    setErrorMsg(null);
    const firstItem = CATALOG_ITEMS.find((i) => i.orderType === nextMode)!;
    setProductName(firstItem.productName);
    setServingsOrQty(firstItem.defaultQty);
    if (nextMode === "custom_cake") {
      setFlavorOrMenu(CAKE_FLAVORS[0].value);
    } else {
      setFlavorOrMenu("");
    }
  };

  const handleProductChange = (nextProductName: string) => {
    setProductName(nextProductName);
    const item = CATALOG_ITEMS.find((i) => i.productName === nextProductName);
    if (item) {
      setServingsOrQty((curr) =>
        Math.min(item.maxQty, Math.max(item.minQty, curr))
      );
    }
  };

  const estimate = useMemo(
    () =>
      computeOrderEstimate({
        orderType,
        productName: selectedItem.productName,
        servingsOrQty,
        fulfillmentType,
        deliveryZone: fulfillmentType === "delivery" ? deliveryZone : null,
      }),
    [orderType, selectedItem.productName, servingsOrQty, fulfillmentType, deliveryZone]
  );

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail || undefined,
          order_type: orderType,
          product_name: selectedItem.productName,
          flavor_or_menu: flavorOrMenu || undefined,
          servings_or_qty: servingsOrQty,
          inscription:
            orderType === "custom_cake" && inscription.trim()
              ? inscription.trim()
              : undefined,
          event_date: eventDate,
          fulfillment_type: fulfillmentType,
          delivery_zone:
            fulfillmentType === "delivery" ? deliveryZone : undefined,
          preferred_language: lang,
          notes: notes || undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        const firstIssue =
          Array.isArray(data.issues) && data.issues[0]?.message
            ? data.issues[0].message
            : data.error || "Une erreur est survenue.";
        setErrorMsg(firstIssue);
        return;
      }

      setReceipt(data.order as CreatedOrderReceipt);
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Connexion impossible. Vérifiez votre réseau et réessayez."
          : "Network error. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForNewOrder = () => {
    setReceipt(null);
    setErrorMsg(null);
    setInscription("");
    setNotes("");
  };

  const buildWhatsappConfirmLink = (r: CreatedOrderReceipt) => {
    const fulfillmentText =
      r.fulfillment_type === "pickup"
        ? lang === "fr"
          ? "Retrait Boutique (Rue Batibois, Bonapriso)"
          : "Boutique Pickup (Rue Batibois, Bonapriso)"
        : `${lang === "fr" ? "Livraison Douala" : "Douala Delivery"} (${r.delivery_zone})`;

    const lines = [
      lang === "fr"
        ? `Bonjour Caramel Artisan Pâtissier ! Je souhaite confirmer ma commande :`
        : `Hello Caramel Artisan Pâtissier! I would like to confirm my order:`,
      `• Code : ${r.booking_code}`,
      `• Client : ${r.customer_name}`,
      `• Création : ${r.product_name} (x${r.servings_or_qty})`,
      r.flavor_or_menu ? `• Parfum/Menu : ${r.flavor_or_menu}` : null,
      r.inscription ? `• Inscription : "${r.inscription}"` : null,
      `• Date : ${r.event_date}`,
      `• Remise : ${fulfillmentText}`,
      `• Total estimé : ${formatXaf(r.estimated_total_xaf, lang)}`,
    ].filter(Boolean);

    return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const modes: { id: OrderType; label: string; icon: typeof Gift }[] = [
    { id: "pastry_box", label: t.configurator.modes.pastry_box, icon: Gift },
    { id: "custom_cake", label: t.configurator.modes.custom_cake, icon: Cake },
    {
      id: "catering",
      label: t.configurator.modes.catering,
      icon: UtensilsCrossed,
    },
  ];

  const qtyLabel =
    orderType === "catering"
      ? t.configurator.qtyLabelCatering
      : orderType === "custom_cake"
        ? t.configurator.qtyLabelCake
        : t.configurator.qtyLabelBox;

  return (
    <section
      id="commander"
      className="border-b border-[#E8DCCB] bg-[#FCF9F4] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B97335]">
            {t.configurator.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#231712] sm:text-5xl">
            {t.configurator.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5C4538] sm:text-base">
            {t.configurator.subtitle}
          </p>
        </div>

        {/* Success Receipt Card */}
        {receipt ? (
          <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-3xl border border-[#DFC7AC] bg-[#FCF9F4] patisserie-ticket-shadow">
            <div className="bg-[#231712] px-6 py-8 text-center text-[#FCF9F4] sm:px-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#B97335]/25 text-[#E5A76A]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
                {t.configurator.successTitle}
              </h3>
              <p className="mt-2 text-sm text-[#E8DCCB]">
                {t.configurator.successSubtitle}
              </p>

              {/* Copyable Booking Code */}
              <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#E5A76A]/40 bg-[#FCF9F4]/10 px-6 py-3.5">
                <span className="font-mono text-2xl font-bold tracking-[0.14em] text-[#F3D9BA]">
                  {receipt.booking_code}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyCode(receipt.booking_code)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FCF9F4] px-3.5 py-1.5 text-xs font-semibold text-[#231712] transition-colors hover:bg-[#F3ECE1]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      <span>{t.configurator.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#B97335]" />
                      <span>{t.configurator.copyCode}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-4 p-6 sm:p-10">
              <div className="rounded-2xl border border-[#E8DCCB] bg-[#F3ECE1]/50 p-5 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4D7C5] pb-3">
                  <span className="font-display text-xl font-semibold text-[#231712]">
                    {receipt.product_name}
                  </span>
                  <span className="font-semibold text-[#B97335]">
                    × {receipt.servings_or_qty}
                  </span>
                </div>

                <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#7A5E4D]">
                      {t.tracker.client}
                    </dt>
                    <dd className="font-medium text-[#231712]">
                      {receipt.customer_name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#7A5E4D]">
                      {t.tracker.eventDate}
                    </dt>
                    <dd className="font-medium text-[#231712]">
                      {receipt.event_date}
                    </dd>
                  </div>
                  {receipt.flavor_or_menu && (
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[#7A5E4D]">
                        {t.tracker.flavor}
                      </dt>
                      <dd className="font-medium text-[#231712]">
                        {receipt.flavor_or_menu}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#7A5E4D]">
                      {t.tracker.fulfillment}
                    </dt>
                    <dd className="font-medium text-[#231712]">
                      {receipt.fulfillment_type === "pickup"
                        ? t.tracker.pickupLabel
                        : `${t.tracker.deliveryLabel} — ${receipt.delivery_zone}`}
                    </dd>
                  </div>
                </dl>

                {receipt.inscription && (
                  <div className="mt-4 rounded-xl border border-[#DFC7AC] bg-[#231712] px-4 py-3 text-center">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#E5A76A]">
                      {t.tracker.inscription}
                    </span>
                    <span className="font-display text-xl italic text-[#FCF9F4]">
                      « {receipt.inscription} »
                    </span>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-[#E4D7C5] pt-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                    {t.configurator.summaryTotal}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#231712]">
                    {formatXaf(receipt.estimated_total_xaf, lang)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsappConfirmLink(receipt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-[#111B13] shadow-sm transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.configurator.whatsappConfirmCta}</span>
                </a>

                <button
                  type="button"
                  onClick={() => onTrackCode(receipt.booking_code)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#231712] px-6 py-3.5 text-sm font-semibold text-[#FCF9F4] transition-colors hover:bg-[#B97335]"
                >
                  <Search className="h-4 w-4" />
                  <span>{t.configurator.trackThisOrder}</span>
                </button>
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={resetForNewOrder}
                  className="cursor-pointer text-xs font-semibold uppercase tracking-wider text-[#B97335] underline underline-offset-4 hover:text-[#231712]"
                >
                  {t.configurator.newOrderCta}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Configurator Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-8 rounded-3xl border border-[#E4D7C5] bg-[#FCF9F4] p-6 patisserie-card-shadow sm:p-8 lg:col-span-7 xl:col-span-8"
            >
              {/* Mode Selector */}
              <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-[#E4D7C5] bg-[#F3ECE1]/70 p-2 sm:grid-cols-3">
                {modes.map((m) => {
                  const Icon = m.icon;
                  const active = orderType === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleModeChange(m.id)}
                      className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                        active
                          ? "bg-[#231712] text-[#FCF9F4] shadow-sm"
                          : "text-[#4A352A] hover:bg-[#FCF9F4]/80 hover:text-[#231712]"
                      }`}
                    >
                      <Icon className="h-4 w-4 text-[#B97335]" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Step 1: Product Selection */}
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-semibold text-[#231712]">
                  {t.configurator.stepProduct}
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {itemsForMode.map((item) => {
                    const isSelected =
                      selectedItem.productName === item.productName;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleProductChange(item.productName)}
                        className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                          isSelected
                            ? "border-[#B97335] bg-[#FAF2E8] ring-1 ring-[#B97335]"
                            : "border-[#E4D7C5] bg-[#FCF9F4] hover:border-[#B97335]/50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-display text-lg font-semibold leading-snug text-[#231712]">
                            {lang === "fr" ? item.nameFr : item.nameEn}
                          </span>
                        </div>
                        <div className="mt-2 flex items-baseline justify-between">
                          <span className="text-xs text-[#6B5244]">
                            {lang === "fr" ? item.subtitleFr : item.subtitleEn}
                          </span>
                          <span className="ml-2 shrink-0 text-sm font-bold text-[#B97335]">
                            {formatXaf(item.priceXaf, lang)}
                            {item.unitType === "per_guest"
                              ? lang === "fr"
                                ? "/inv."
                                : "/guest"
                              : ""}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="atelier-hairline" />

              {/* Step 2: Personalization & Date */}
              <div className="space-y-5">
                <h3 className="font-display text-2xl font-semibold text-[#231712]">
                  {t.configurator.stepDetails}
                </h3>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Flavor or Menu Preference */}
                  {orderType === "custom_cake" ? (
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                        {t.configurator.flavorLabel}
                      </label>
                      <select
                        value={flavorOrMenu}
                        onChange={(e) => setFlavorOrMenu(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                      >
                        {CAKE_FLAVORS.map((f) => (
                          <option key={f.id} value={f.value}>
                            {lang === "fr" ? f.labelFr : f.labelEn}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                        {t.configurator.menuNoteLabel}
                      </label>
                      <input
                        type="text"
                        value={flavorOrMenu}
                        onChange={(e) => setFlavorOrMenu(e.target.value)}
                        placeholder={t.configurator.menuNotePlaceholder}
                        maxLength={180}
                        className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] placeholder:text-[#9C8474] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                      />
                    </div>
                  )}

                  {/* Quantity or Guest Count */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {qtyLabel}
                    </label>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setServingsOrQty((v) =>
                            Math.max(
                              selectedItem.minQty,
                              v - (orderType === "catering" ? 5 : 1)
                            )
                          )
                        }
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#DFD2C0] bg-[#F3ECE1] text-[#231712] transition-colors hover:border-[#B97335]"
                        aria-label="Decrease"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        type="number"
                        min={selectedItem.minQty}
                        max={selectedItem.maxQty}
                        value={servingsOrQty}
                        onChange={(e) => {
                          const parsed = Number.parseInt(e.target.value, 10);
                          if (!Number.isNaN(parsed)) {
                            setServingsOrQty(
                              Math.min(
                                selectedItem.maxQty,
                                Math.max(selectedItem.minQty, parsed)
                              )
                            );
                          }
                        }}
                        className="h-11 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-3 text-center text-base font-semibold text-[#231712] focus:border-[#B97335] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setServingsOrQty((v) =>
                            Math.min(
                              selectedItem.maxQty,
                              v + (orderType === "catering" ? 5 : 1)
                            )
                          )
                        }
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#DFD2C0] bg-[#F3ECE1] text-[#231712] transition-colors hover:border-[#B97335]"
                        aria-label="Increase"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    {orderType === "catering" && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {[20, 40, 60, 100].map((presetGuests) => (
                          <button
                            key={presetGuests}
                            type="button"
                            onClick={() => setServingsOrQty(presetGuests)}
                            className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              servingsOrQty === presetGuests
                                ? "bg-[#231712] text-[#FCF9F4]"
                                : "bg-[#F3ECE1] text-[#5C4538] hover:bg-[#E8DCCB]"
                            }`}
                          >
                            {presetGuests}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Event / Pickup Date */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.configurator.eventDateLabel}
                    </label>
                    <div className="relative mt-2">
                      <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#B97335]" />
                      <input
                        type="date"
                        required
                        min={getTodayDate()}
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="h-11 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] pr-4 pl-10 text-sm font-medium text-[#231712] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Cake Inscription (Custom Cake mode) */}
                {orderType === "custom_cake" && (
                  <div className="space-y-2.5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.configurator.inscriptionLabel}
                    </label>
                    <input
                      type="text"
                      value={inscription}
                      onChange={(e) => setInscription(e.target.value)}
                      placeholder={t.configurator.inscriptionPlaceholder}
                      maxLength={140}
                      className="w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] placeholder:text-[#9C8474] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                    />
                    {inscription.trim() && (
                      <div className="flex items-center justify-between rounded-xl border border-[#B97335]/35 bg-[#231712] px-5 py-3 text-[#FCF9F4]">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5A76A]">
                          {t.configurator.inscriptionPreview}
                        </span>
                        <span className="font-display text-lg italic text-[#F3D9BA]">
                          « {inscription.trim()} »
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="atelier-hairline" />

              {/* Step 3: Fulfillment */}
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-semibold text-[#231712]">
                  {t.configurator.stepFulfillment}
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType("pickup")}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                      fulfillmentType === "pickup"
                        ? "border-[#B97335] bg-[#FAF2E8] ring-1 ring-[#B97335]"
                        : "border-[#E4D7C5] bg-[#FCF9F4] hover:border-[#B97335]/50"
                    }`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#231712] text-[#E5A76A]">
                      <Store className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-sm font-semibold text-[#231712]">
                        {t.configurator.fulfillmentPickup}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#6B5244]">
                        {t.configurator.fulfillmentPickupSub}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillmentType("delivery")}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                      fulfillmentType === "delivery"
                        ? "border-[#B97335] bg-[#FAF2E8] ring-1 ring-[#B97335]"
                        : "border-[#E4D7C5] bg-[#FCF9F4] hover:border-[#B97335]/50"
                    }`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#231712] text-[#E5A76A]">
                      <Truck className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-sm font-semibold text-[#231712]">
                        {t.configurator.fulfillmentDelivery}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#6B5244]">
                        {t.configurator.fulfillmentDeliverySub}
                      </span>
                    </div>
                  </button>
                </div>

                {fulfillmentType === "delivery" && (
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.configurator.deliveryZoneLabel}
                    </label>
                    <select
                      value={deliveryZone}
                      onChange={(e) => setDeliveryZone(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                    >
                      {DELIVERY_ZONES.map((z) => (
                        <option key={z.id} value={z.value}>
                          {lang === "fr" ? z.labelFr : z.labelEn} —{" "}
                          {formatXaf(z.feeXaf, lang)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="atelier-hairline" />

              {/* Step 4: Customer Info */}
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-semibold text-[#231712]">
                  {t.configurator.stepCustomer}
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.configurator.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.configurator.namePlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] placeholder:text-[#9C8474] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.configurator.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      required
                      minLength={6}
                      maxLength={40}
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={t.configurator.phonePlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] placeholder:text-[#9C8474] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.configurator.emailLabel}
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder={t.configurator.emailPlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] placeholder:text-[#9C8474] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                      {t.configurator.notesLabel}
                    </label>
                    <textarea
                      rows={3}
                      maxLength={600}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.configurator.notesPlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 py-3 text-sm text-[#231712] placeholder:text-[#9C8474] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                    />
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B97335] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-[#FCF9F4] shadow-md transition-all hover:bg-[#965923] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {submitting
                    ? t.configurator.submitting
                    : `${t.configurator.submitCta} · ${
                        estimate ? formatXaf(estimate.totalXaf, lang) : ""
                      }`}
                </span>
              </button>
            </form>

            {/* Right Column: Sticky Parisian Atelier Order Ticket */}
            <aside className="lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4">
              <div className="overflow-hidden rounded-3xl border border-[#DFC7AC] bg-[#231712] text-[#FCF9F4] patisserie-ticket-shadow">
                <div className="border-b border-[#FCF9F4]/12 px-6 py-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E5A76A]">
                    Caramel · Bonapriso
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">
                    {t.configurator.summaryTitle}
                  </h3>
                </div>

                <div className="space-y-4 px-6 py-6 text-sm">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#D3BEA8]">
                      {t.configurator.productLabel}
                    </span>
                    <p className="mt-1 font-display text-xl font-semibold text-[#FCF9F4]">
                      {lang === "fr" ? selectedItem.nameFr : selectedItem.nameEn}
                    </p>
                    {flavorOrMenu && (
                      <p className="mt-1 text-xs text-[#E5A76A]">
                        {flavorOrMenu}
                      </p>
                    )}
                  </div>

                  {orderType === "custom_cake" && inscription.trim() && (
                    <div className="rounded-xl border border-[#E5A76A]/30 bg-[#FCF9F4]/5 px-4 py-2.5">
                      <span className="block text-[10px] uppercase tracking-widest text-[#D3BEA8]">
                        {t.tracker.inscription}
                      </span>
                      <span className="font-display text-lg italic text-[#F3D9BA]">
                        « {inscription.trim()} »
                      </span>
                    </div>
                  )}

                  <div className="space-y-2.5 border-y border-[#FCF9F4]/12 py-4">
                    <div className="flex justify-between text-[#E8DCCB]">
                      <span>{t.configurator.summaryUnit}</span>
                      <span className="font-medium text-[#FCF9F4]">
                        {formatXaf(selectedItem.priceXaf, lang)}
                      </span>
                    </div>

                    <div className="flex justify-between text-[#E8DCCB]">
                      <span>
                        {orderType === "catering"
                          ? t.configurator.summaryGuests
                          : t.configurator.summaryQty}
                      </span>
                      <span className="font-medium text-[#FCF9F4]">
                        × {servingsOrQty}
                      </span>
                    </div>

                    <div className="flex justify-between text-[#E8DCCB]">
                      <span>{t.configurator.summarySubtotal}</span>
                      <span className="font-medium text-[#FCF9F4]">
                        {estimate ? formatXaf(estimate.subtotalXaf, lang) : "—"}
                      </span>
                    </div>

                    <div className="flex justify-between text-[#E8DCCB]">
                      <span>{t.configurator.summaryDelivery}</span>
                      <span className="font-medium text-[#E5A76A]">
                        {fulfillmentType === "pickup"
                          ? t.configurator.summaryPickupFree
                          : estimate
                            ? formatXaf(estimate.deliveryFeeXaf, lang)
                            : "—"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between pt-1">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D3BEA8]">
                      {t.configurator.summaryTotal}
                    </span>
                    <span className="font-display text-3xl font-bold text-[#F3D9BA]">
                      {estimate ? formatXaf(estimate.totalXaf, lang) : "—"}
                    </span>
                  </div>

                  <p className="rounded-xl bg-[#FCF9F4]/6 p-3.5 text-xs leading-relaxed text-[#D3BEA8]">
                    {t.configurator.summaryAssurance}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
