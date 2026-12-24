"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  RefreshCw,
  ArrowLeft,
  TrendingUp,
  Clock,
  ChefHat,
  Mail,
  MessageCircle,
  Sparkles,
  Calendar,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Package,
  XCircle,
  Truck,
} from "lucide-react";
import {
  BUSINESS_INFO,
  ORDER_STATUS_META,
  ORDER_TYPE_META,
  formatXaf,
  type InquiryStatus,
  type Language,
  type OrderStatus,
  type OrderType,
} from "@/lib/catalog";
import { DICTIONARY } from "@/lib/i18n";

interface AdminOrder {
  id: string;
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  order_type: OrderType;
  product_name: string;
  flavor_or_menu?: string | null;
  servings_or_qty: number;
  inscription?: string | null;
  event_date: string;
  fulfillment_type: "pickup" | "delivery";
  delivery_zone?: string | null;
  estimated_total_xaf: number;
  preferred_language?: string;
  notes?: string | null;
  status: OrderStatus;
  created_at?: string;
}

interface AdminInquiry {
  id: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject: string;
  message: string;
  status: InquiryStatus;
  created_at?: string;
}

const INQUIRY_STATUS_CLASSES: Record<string, string> = {
  new: "bg-amber-50 text-amber-900 border-amber-200",
  read: "bg-sky-50 text-sky-900 border-sky-200",
  replied: "bg-emerald-50 text-emerald-900 border-emerald-200",
  archived: "bg-stone-100 text-stone-700 border-stone-200",
};

function sanitizePhoneForWa(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 9 && digits.startsWith("6")) {
    return `237${digits}`;
  }
  return digits;
}

export function AdminDashboard() {
  const [lang, setLang] = useState<Language>("fr");
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [activeTab, setActiveTab] = useState<"orders" | "inquiries">("orders");
  const [typeFilter, setTypeFilter] = useState<"all" | OrderType>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const t = DICTIONARY[lang];

  const fetchDashboard = useCallback(
    async (pinToUse: string) => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await fetch("/api/admin/dashboard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pin: pinToUse }),
        });
        const data = await res.json();
        if (!res.ok) {
          setErrorMsg(res.status === 401 ? t.admin.invalidPin : data.error);
          return false;
        }
        setActivePin(pinToUse);
        setOrders((data.bookings ?? []) as AdminOrder[]);
        setInquiries((data.inquiries ?? []) as AdminInquiry[]);
        return true;
      } catch {
        setErrorMsg(
          lang === "fr"
            ? "Erreur réseau lors de la connexion à l'atelier."
            : "Network error while loading atelier dashboard."
        );
        return false;
      } finally {
        setLoading(false);
      }
    },
    [lang, t.admin.invalidPin]
  );

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) return;
    await fetchDashboard(pinInput.trim());
  };

  const handleUpdateStatus = async (
    recordType: "booking" | "inquiry",
    id: string,
    nextStatus: string
  ) => {
    if (!activePin) return;
    setUpdatingId(id);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: nextStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Update failed");
        return;
      }

      if (recordType === "booking") {
        setOrders((prev) =>
          prev.map((o) =>
            o.id === id ? { ...o, status: nextStatus as OrderStatus } : o
          )
        );
      } else {
        setInquiries((prev) =>
          prev.map((inq) =>
            inq.id === id
              ? { ...inq, status: nextStatus as InquiryStatus }
              : inq
          )
        );
      }
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Impossible de mettre à jour le statut."
          : "Unable to update status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const kpis = useMemo(() => {
    const projectedRevenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + (Number(o.estimated_total_xaf) || 0), 0);

    const pendingCount = orders.filter((o) => o.status === "pending").length;
    const activeKitchenCount = orders.filter(
      (o) =>
        o.status === "confirmed" ||
        o.status === "in_kitchen" ||
        o.status === "ready"
    ).length;

    return {
      projectedRevenue,
      pendingCount,
      activeKitchenCount,
      inquiriesCount: inquiries.length,
    };
  }, [orders, inquiries]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (typeFilter !== "all" && o.order_type !== typeFilter) return false;
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      return true;
    });
  }, [orders, typeFilter, statusFilter]);

  return (
    <div className="min-h-screen bg-[#FCF9F4] text-[#231712]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[#E8DCCB] bg-[#FCF9F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2C0] bg-[#F3ECE1]/60 px-3.5 py-1.5 text-xs font-semibold text-[#4A352A] transition-colors hover:border-[#B97335] hover:text-[#231712]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.admin.backToSite}</span>
            </Link>
            <div className="hidden sm:block">
              <span className="font-display text-xl font-semibold text-[#231712]">
                {BUSINESS_INFO.name}
              </span>
              <span className="ml-2 text-xs uppercase tracking-[0.2em] text-[#B97335]">
                · Atelier
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* FR | EN Toggle */}
            <div className="flex items-center rounded-full border border-[#DFD2C0] bg-[#F3ECE1] p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`cursor-pointer rounded-full px-2.5 py-1 ${
                  lang === "fr"
                    ? "bg-[#231712] text-[#FCF9F4]"
                    : "text-[#4A352A]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`cursor-pointer rounded-full px-2.5 py-1 ${
                  lang === "en"
                    ? "bg-[#231712] text-[#FCF9F4]"
                    : "text-[#4A352A]"
                }`}
              >
                EN
              </button>
            </div>

            {activePin && (
              <>
                <button
                  type="button"
                  onClick={() => void fetchDashboard(activePin)}
                  disabled={loading}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DFD2C0] bg-[#FCF9F4] px-3.5 py-1.5 text-xs font-semibold text-[#231712] hover:border-[#B97335]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 text-[#B97335] ${loading ? "animate-spin" : ""}`}
                  />
                  <span className="hidden sm:inline">{t.admin.refresh}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePin(null);
                    setPinInput("");
                    setOrders([]);
                    setInquiries([]);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#231712] px-3.5 py-1.5 text-xs font-semibold text-[#FCF9F4] hover:bg-[#8F434C]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.admin.lock}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!activePin ? (
          /* PIN Gate */
          <div className="mx-auto mt-10 max-w-md overflow-hidden rounded-3xl border border-[#DFC7AC] bg-[#FCF9F4] patisserie-ticket-shadow">
            <div className="bg-[#231712] px-8 py-8 text-center text-[#FCF9F4]">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E5A76A]/40 bg-[#B97335]/20 text-[#E5A76A]">
                <Lock className="h-6 w-6" />
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E5A76A]">
                {t.admin.eyebrow}
              </p>
              <h1 className="mt-1 font-display text-3xl font-semibold">
                {t.admin.title}
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-[#D3BEA8]">
                {t.admin.subtitle}
              </p>
            </div>

            <form onSubmit={handleUnlock} className="space-y-5 p-8">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4538]">
                  {t.admin.pinLabel}
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder={t.admin.pinPlaceholder}
                  className="mt-2 h-12 w-full rounded-xl border border-[#DFD2C0] bg-[#FCF9F4] px-4 text-center font-mono text-xl tracking-[0.35em] text-[#231712] focus:border-[#B97335] focus:outline-none focus:ring-2 focus:ring-[#B97335]/20"
                />
                <p className="mt-2 text-center text-xs font-medium text-[#B97335]">
                  {t.admin.pinHint}
                </p>
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#231712] text-xs font-semibold uppercase tracking-wider text-[#FCF9F4] transition-colors hover:bg-[#B97335] disabled:opacity-60"
              >
                {loading ? t.admin.unlocking : t.admin.unlockCta}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Atelier Dashboard */
          <div className="space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B97335]">
                {t.admin.eyebrow}
              </p>
              <h1 className="mt-1 font-display text-4xl font-semibold text-[#231712]">
                {t.admin.title}
              </h1>
            </div>

            {errorMsg && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#DFC7AC] bg-[#231712] p-5 text-[#FCF9F4]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#D3BEA8]">
                    {t.admin.kpiRevenue}
                  </span>
                  <TrendingUp className="h-4 w-4 text-[#E5A76A]" />
                </div>
                <p className="mt-3 font-display text-3xl font-bold text-[#F3D9BA]">
                  {formatXaf(kpis.projectedRevenue, lang)}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E4D7C5] bg-[#FCF9F4] p-5 patisserie-card-shadow">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7A5E4D]">
                    {t.admin.kpiPending}
                  </span>
                  <Clock className="h-4 w-4 text-amber-600" />
                </div>
                <p className="mt-3 font-display text-4xl font-bold text-[#231712]">
                  {kpis.pendingCount}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E4D7C5] bg-[#FCF9F4] p-5 patisserie-card-shadow">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7A5E4D]">
                    {t.admin.kpiActive}
                  </span>
                  <ChefHat className="h-4 w-4 text-[#B97335]" />
                </div>
                <p className="mt-3 font-display text-4xl font-bold text-[#231712]">
                  {kpis.activeKitchenCount}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E4D7C5] bg-[#FCF9F4] p-5 patisserie-card-shadow">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7A5E4D]">
                    {t.admin.kpiInquiries}
                  </span>
                  <Mail className="h-4 w-4 text-[#8F434C]" />
                </div>
                <p className="mt-3 font-display text-4xl font-bold text-[#231712]">
                  {kpis.inquiriesCount}
                </p>
              </div>
            </div>

            {/* Section Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8DCCB] pb-4">
              <div className="inline-flex rounded-full border border-[#DFD2C0] bg-[#F3ECE1] p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("orders")}
                  className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                    activeTab === "orders"
                      ? "bg-[#231712] text-[#FCF9F4]"
                      : "text-[#4A352A] hover:text-[#231712]"
                  }`}
                >
                  {t.admin.tabOrders} ({orders.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("inquiries")}
                  className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                    activeTab === "inquiries"
                      ? "bg-[#231712] text-[#FCF9F4]"
                      : "text-[#4A352A] hover:text-[#231712]"
                  }`}
                >
                  {t.admin.tabInquiries} ({inquiries.length})
                </button>
              </div>

              {activeTab === "orders" && (
                <div className="flex flex-wrap items-center gap-2">
                  {(["all", "custom_cake", "catering", "pastry_box"] as const).map(
                    (filterKey) => (
                      <button
                        key={filterKey}
                        type="button"
                        onClick={() => setTypeFilter(filterKey)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          typeFilter === filterKey
                            ? "border-[#B97335] bg-[#B97335] text-[#FCF9F4]"
                            : "border-[#DFD2C0] bg-[#FCF9F4] text-[#5C4538] hover:border-[#B97335]"
                        }`}
                      >
                        {filterKey === "all"
                          ? t.admin.filterAll
                          : lang === "fr"
                            ? ORDER_TYPE_META[filterKey].labelFr
                            : ORDER_TYPE_META[filterKey].labelEn}
                      </button>
                    )
                  )}

                  <select
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as "all" | OrderStatus)
                    }
                    className="rounded-full border border-[#DFD2C0] bg-[#FCF9F4] px-3.5 py-1.5 text-xs font-semibold text-[#231712] focus:border-[#B97335] focus:outline-none"
                  >
                    <option value="all">{t.admin.filterAll} (Statuts)</option>
                    {(Object.keys(ORDER_STATUS_META) as OrderStatus[]).map(
                      (st) => (
                        <option key={st} value={st}>
                          {lang === "fr"
                            ? ORDER_STATUS_META[st].labelFr
                            : ORDER_STATUS_META[st].labelEn}
                        </option>
                      )
                    )}
                  </select>
                </div>
              )}
            </div>

            {/* Orders Table */}
            {activeTab === "orders" ? (
              filteredOrders.length === 0 ? (
                <div className="rounded-2xl border border-[#E4D7C5] bg-[#F3ECE1]/45 p-12 text-center text-sm text-[#6B5244]">
                  {t.admin.emptyOrders}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map((order) => {
                    const typeMeta =
                      ORDER_TYPE_META[order.order_type] ??
                      ORDER_TYPE_META.pastry_box;
                    const statusMeta =
                      ORDER_STATUS_META[order.status] ??
                      ORDER_STATUS_META.pending;
                    const isUpdating = updatingId === order.id;
                    const waPhone = sanitizePhoneForWa(order.customer_phone);

                    return (
                      <article
                        key={order.id}
                        className="overflow-hidden rounded-2xl border border-[#E4D7C5] bg-[#FCF9F4] p-5 patisserie-card-shadow sm:p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFE5D8] pb-4">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-base font-bold text-[#231712]">
                                {order.booking_code}
                              </span>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${typeMeta.badgeClass}`}
                              >
                                {lang === "fr"
                                  ? typeMeta.labelFr
                                  : typeMeta.labelEn}
                              </span>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusMeta.badgeClass}`}
                              >
                                {lang === "fr"
                                  ? statusMeta.labelFr
                                  : statusMeta.labelEn}
                              </span>
                            </div>

                            <h3 className="font-display text-2xl font-semibold text-[#231712]">
                              {order.product_name}{" "}
                              <span className="text-base font-normal text-[#B97335]">
                                × {order.servings_or_qty}{" "}
                                {order.order_type === "catering"
                                  ? t.admin.guestsUnit
                                  : t.admin.qtyUnit}
                              </span>
                            </h3>
                          </div>

                          <div className="text-right">
                            <span className="block font-display text-2xl font-bold text-[#231712]">
                              {formatXaf(order.estimated_total_xaf, lang)}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs text-[#6B5244]">
                              <Calendar className="h-3.5 w-3.5 text-[#B97335]" />
                              {order.event_date}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-4 text-sm md:grid-cols-3">
                          {/* Client */}
                          <div className="space-y-1">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A5E4D]">
                              {t.admin.colCustomer}
                            </span>
                            <p className="font-semibold text-[#231712]">
                              {order.customer_name}
                            </p>
                            <p className="text-xs text-[#5C4538]">
                              {order.customer_phone}
                            </p>
                            {order.customer_email && (
                              <p className="text-xs text-[#7A5E4D]">
                                {order.customer_email}
                              </p>
                            )}
                            {waPhone && (
                              <a
                                href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                                  `Bonjour ${order.customer_name}, ici Caramel Artisan Pâtissier (Bonapriso) concernant votre commande ${order.booking_code}.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                              >
                                <MessageCircle className="h-3 w-3" />
                                <span>{t.admin.whatsappReply}</span>
                              </a>
                            )}
                          </div>

                          {/* Flavor, Inscription & Notes */}
                          <div className="space-y-2">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A5E4D]">
                              {t.admin.colOrder}
                            </span>
                            {order.flavor_or_menu && (
                              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#8F434C]">
                                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                                <span>{order.flavor_or_menu}</span>
                              </p>
                            )}
                            {order.inscription && (
                              <div className="rounded-xl border border-[#DFC7AC] bg-[#231712] px-3.5 py-2 text-[#FCF9F4]">
                                <span className="block text-[9px] uppercase tracking-[0.2em] text-[#E5A76A]">
                                  Inscription
                                </span>
                                <span className="font-display text-base italic text-[#F3D9BA]">
                                  « {order.inscription} »
                                </span>
                              </div>
                            )}
                            {order.notes && (
                              <p className="rounded-lg bg-[#F3ECE1]/70 p-2.5 text-xs text-[#5C4538]">
                                {order.notes}
                              </p>
                            )}
                          </div>

                          {/* Fulfillment */}
                          <div className="space-y-1">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A5E4D]">
                              {t.admin.colFulfillment}
                            </span>
                            <p className="flex items-start gap-1.5 font-medium text-[#231712]">
                              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B97335]" />
                              <span>
                                {order.fulfillment_type === "delivery"
                                  ? `${t.tracker.deliveryLabel} — ${order.delivery_zone ?? "Douala"}`
                                  : t.tracker.pickupLabel}
                              </span>
                            </p>
                          </div>
                        </div>

                        {/* 1-Click Status Workflow */}
                        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#EFE5D8] pt-4">
                          <button
                            type="button"
                            disabled={isUpdating || order.status === "confirmed"}
                            onClick={() =>
                              void handleUpdateStatus(
                                "booking",
                                order.id,
                                "confirmed"
                              )
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-semibold text-sky-900 transition-colors hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{t.admin.actionConfirm}</span>
                          </button>

                          <button
                            type="button"
                            disabled={
                              isUpdating || order.status === "in_kitchen"
                            }
                            onClick={() =>
                              void handleUpdateStatus(
                                "booking",
                                order.id,
                                "in_kitchen"
                              )
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DFB992] bg-[#FAF0E4] px-3.5 py-1.5 text-xs font-semibold text-[#8A4D18] transition-colors hover:bg-[#F3DFC8] disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <ChefHat className="h-3.5 w-3.5" />
                            <span>{t.admin.actionKitchen}</span>
                          </button>

                          <button
                            type="button"
                            disabled={isUpdating || order.status === "ready"}
                            onClick={() =>
                              void handleUpdateStatus(
                                "booking",
                                order.id,
                                "ready"
                              )
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <Package className="h-3.5 w-3.5" />
                            <span>{t.admin.actionReady}</span>
                          </button>

                          <button
                            type="button"
                            disabled={isUpdating || order.status === "delivered"}
                            onClick={() =>
                              void handleUpdateStatus(
                                "booking",
                                order.id,
                                "delivered"
                              )
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#231712] px-3.5 py-1.5 text-xs font-semibold text-[#FCF9F4] transition-colors hover:bg-[#B97335] disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <Truck className="h-3.5 w-3.5" />
                            <span>{t.admin.actionDelivered}</span>
                          </button>

                          <button
                            type="button"
                            disabled={isUpdating || order.status === "cancelled"}
                            onClick={() =>
                              void handleUpdateStatus(
                                "booking",
                                order.id,
                                "cancelled"
                              )
                            }
                            className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-900 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            <span>{t.admin.actionCancel}</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )
            ) : /* Inquiries Inbox */
            inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#E4D7C5] bg-[#F3ECE1]/45 p-12 text-center text-sm text-[#6B5244]">
                {t.admin.emptyInquiries}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {inquiries.map((inq) => {
                  const isUpdating = updatingId === inq.id;
                  const badgeClass =
                    INQUIRY_STATUS_CLASSES[inq.status] ??
                    INQUIRY_STATUS_CLASSES.new;
                  const waPhone = sanitizePhoneForWa(inq.sender_phone);

                  return (
                    <article
                      key={inq.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#E4D7C5] bg-[#FCF9F4] p-6 patisserie-card-shadow"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-display text-2xl font-semibold text-[#231712]">
                              {inq.subject}
                            </h3>
                            <p className="mt-1 text-xs font-semibold text-[#5C4538]">
                              {inq.sender_name} · {inq.sender_phone}
                              {inq.sender_email ? ` · ${inq.sender_email}` : ""}
                            </p>
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase ${badgeClass}`}
                          >
                            {inq.status}
                          </span>
                        </div>

                        <p className="mt-4 rounded-xl bg-[#F3ECE1]/60 p-4 text-sm leading-relaxed text-[#4A352A]">
                          {inq.message}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#EFE5D8] pt-4">
                        {waPhone && (
                          <a
                            href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                              `Bonjour ${inq.sender_name}, merci d'avoir contacté Caramel Artisan Pâtissier concernant "${inq.subject}".`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>{t.admin.whatsappReply}</span>
                          </a>
                        )}

                        {(
                          [
                            ["read", t.admin.inquiryMarkRead],
                            ["replied", t.admin.inquiryMarkReplied],
                            ["archived", t.admin.inquiryMarkArchived],
                          ] as const
                        ).map(([st, label]) => (
                          <button
                            key={st}
                            type="button"
                            disabled={isUpdating || inq.status === st}
                            onClick={() =>
                              void handleUpdateStatus("inquiry", inq.id, st)
                            }
                            className="cursor-pointer rounded-full border border-[#DFD2C0] bg-[#FCF9F4] px-3 py-1.5 text-xs font-semibold text-[#231712] hover:border-[#B97335] disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
