"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  IceCream,
  Loader2,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Users,
  Utensils,
} from "lucide-react";
import {
  BRANCHES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatXaf,
  getMenuItemById,
  type BranchId,
  type MenuCategoryId,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  branch: string;
  record_kind: "order" | "reservation";
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getDefaultDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function BranchAndMenuExperience() {
  const [selectedBranch, setSelectedBranch] = useState<BranchId>("bonapriso");
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("glaces");
  const [bookingMode, setBookingMode] = useState<"order" | "reservation">(
    "order"
  );

  // Cart state: menuItemId -> quantity
  const [cart, setCart] = useState<Record<string, number>>({
    "vacherin-framboise-vanille": 1,
  });

  // Form fields
  const [fulfillmentMode, setFulfillmentMode] = useState<
    "pickup" | "delivery" | "dine_in"
  >("pickup");
  const [inscription, setInscription] = useState("");
  const [guestCount, setGuestCount] = useState(4);
  const [seatingPreference, setSeatingPreference] = useState<
    "salon" | "terrasse" | "famille"
  >("terrasse");
  const [occasion, setOccasion] = useState("");

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("16:30");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const activeBranchInfo = useMemo(
    () => BRANCHES.find((b) => b.id === selectedBranch) ?? BRANCHES[0],
    [selectedBranch]
  );

  const activeCategoryInfo = useMemo(
    () =>
      MENU_CATEGORIES.find((c) => c.id === activeCategory) ??
      MENU_CATEGORIES[0],
    [activeCategory]
  );

  const visibleItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = getMenuItemById(id);
        return item ? { item, quantity: qty } : null;
      })
      .filter(Boolean) as Array<{
      item: (typeof MENU_ITEMS)[number];
      quantity: number;
    }>;
  }, [cart]);

  const cartTotalXaf = useMemo(
    () =>
      cartLines.reduce(
        (sum, line) => sum + line.item.priceXaf * line.quantity,
        0
      ),
    [cartLines]
  );

  const totalItemsCount = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.quantity, 0),
    [cartLines]
  );

  function updateQuantity(itemId: string, delta: number) {
    setCart((prev) => {
      const nextQty = (prev[itemId] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: Math.min(30, nextQty) };
    });
    if (delta > 0) {
      setBookingMode("order");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setConfirmation(null);

    if (bookingMode === "order" && cartLines.length === 0) {
      setError(
        "Votre panier est vide. Ajoutez au moins une glace, un gâteau ou une boisson depuis la carte."
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload =
        bookingMode === "order"
          ? {
              record_kind: "order" as const,
              branch: selectedBranch,
              fulfillment_mode: fulfillmentMode,
              inscription,
              items: cartLines.map((line) => ({
                id: line.item.id,
                quantity: line.quantity,
              })),
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes,
            }
          : {
              record_kind: "reservation" as const,
              branch: selectedBranch,
              guest_count: guestCount,
              seating_preference: seatingPreference,
              occasion,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(
          json.error ||
            "Impossible de valider votre demande. Vérifiez les champs saisis."
        );
        return;
      }

      setConfirmation({
        reference_code: json.reference_code,
        branch: json.branch,
        record_kind: json.record_kind,
        total_xaf: json.total_xaf ?? 0,
        summary: json.summary,
        scheduled_date: json.scheduled_date,
        scheduled_time: json.scheduled_time,
        whatsapp_url: json.whatsapp_url,
      });

      if (bookingMode === "order") {
        setCart({});
        setInscription("");
      }
      setNotes("");
    } catch {
      setError(
        "Erreur de connexion au serveur. Veuillez réessayer dans un instant."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* SECTION 1: MULTI-BRANCH SELECTOR */}
      <section
        id="nos-salons"
        className="border-b border-[#2C1A12]/10 bg-[#F6EFE6]/65 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#B83B5E] uppercase">
                Trois Adresses à Douala
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#2C1A12] sm:text-5xl">
                Choisissez votre salon LGM
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4E3428]">
              Sélectionnez votre quartier ci-dessous : votre choix est
              automatiquement appliqué à votre commande de gâteau glacé ou votre
              réservation de table.
            </p>
          </div>

          {/* Branch Selector Tabs */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {BRANCHES.map((branch) => {
              const isSelected = branch.id === selectedBranch;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedBranch(branch.id)}
                  className={`group rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? "border-[#2C1A12] bg-[#2C1A12] text-[#FDFBF7] shadow-lg shadow-[#2C1A12]/15"
                      : "border-[#2C1A12]/12 bg-[#FDFBF7] text-[#2C1A12] hover:border-[#D4A359]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold tracking-[0.18em] uppercase ${
                        isSelected ? "text-[#D4A359]" : "text-[#B83B5E]"
                      }`}
                    >
                      Douala · {branch.subtitle}
                    </span>
                    {isSelected && (
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#B83B5E] text-[#FDFBF7]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                  <h3 className="font-editorial mt-2 text-2xl font-semibold">
                    LGM {branch.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs ${
                      isSelected ? "text-[#F6EFE6]/80" : "text-[#4E3428]"
                    }`}
                  >
                    {branch.address}
                  </p>
                  <div
                    className={`mt-3 inline-flex items-center gap-1.5 text-xs font-medium ${
                      isSelected ? "text-[#D4A359]" : "text-[#2C1A12]/70"
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    {branch.hours}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Branch Detail Card */}
          <div className="mt-6 grid gap-6 rounded-3xl border border-[#D4A359]/35 bg-[#FDFBF7] p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F6EFE6] px-3.5 py-1 text-xs font-semibold text-[#B83B5E]">
                <MapPin className="h-3.5 w-3.5" />
                Salon sélectionné : {activeBranchInfo.name}
              </div>
              <h3 className="font-editorial mt-3 text-3xl font-semibold text-[#2C1A12]">
                Le Glacier Moderne — {activeBranchInfo.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E3428]">
                {activeBranchInfo.ambiance}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeBranchInfo.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#2C1A12]/10 bg-[#F6EFE6]/80 px-3 py-1 text-xs font-medium text-[#2C1A12]"
                  >
                    <Sparkles className="h-3 w-3 text-[#D4A359]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-[#2C1A12]/10 bg-[#F6EFE6]/55 p-5 lg:col-span-5">
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B83B5E]" />
                <div>
                  <p className="font-semibold text-[#2C1A12]">Adresse</p>
                  <p className="text-xs text-[#4E3428]">
                    {activeBranchInfo.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A359]" />
                <div>
                  <p className="font-semibold text-[#2C1A12]">Horaires</p>
                  <p className="text-xs text-[#4E3428]">
                    {activeBranchInfo.hours} · {activeBranchInfo.seating}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B83B5E]" />
                <div>
                  <p className="font-semibold text-[#2C1A12]">Ligne Directe</p>
                  <p className="text-xs text-[#4E3428]">
                    {activeBranchInfo.phone}
                  </p>
                </div>
              </div>
              <a
                href="#commander"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2C1A12] px-4 py-2.5 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[#B83B5E]"
              >
                Commander ou réserver à {activeBranchInfo.name}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE MENU WITH 4 TABS */}
      <section id="la-carte" className="bg-[#FDFBF7] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#B83B5E] uppercase">
                La Carte Gourmande
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#2C1A12] sm:text-5xl">
                Glaces, Pâtisseries, Crêpes & Café
              </h2>
            </div>

            {totalItemsCount > 0 && (
              <a
                href="#commander"
                className="inline-flex items-center gap-3 self-start rounded-full border border-[#B83B5E]/30 bg-[#B83B5E]/10 px-5 py-2.5 text-sm font-semibold text-[#B83B5E] transition-colors hover:bg-[#B83B5E] hover:text-[#FDFBF7]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  Mon Panier ({totalItemsCount}) · {formatXaf(cartTotalXaf)}
                </span>
              </a>
            )}
          </div>

          {/* 4 Category Tabs */}
          <div className="mt-8 flex flex-wrap gap-2.5 border-b border-[#2C1A12]/10 pb-5">
            {MENU_CATEGORIES.map((category) => {
              const active = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                    active
                      ? "bg-[#2C1A12] text-[#FDFBF7] shadow-md shadow-[#2C1A12]/15"
                      : "border border-[#2C1A12]/15 bg-[#F6EFE6]/60 text-[#2C1A12] hover:border-[#B83B5E]/50 hover:text-[#B83B5E]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="mt-5 max-w-2xl text-sm italic text-[#4E3428]">
            {activeCategoryInfo.tagline}
          </p>

          {/* Menu Items Grid */}
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const qty = cart[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                    qty > 0
                      ? "border-[#B83B5E]/50 bg-[#FDFBF7] shadow-md shadow-[#B83B5E]/10"
                      : "border-[#2C1A12]/10 bg-[#FDFBF7] hover:border-[#D4A359]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.badge && (
                          <span className="rounded-full bg-[#B83B5E]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#B83B5E]">
                            {item.badge}
                          </span>
                        )}
                        {item.serving && (
                          <span className="rounded-full bg-[#F6EFE6] px-2.5 py-0.5 text-[11px] font-medium text-[#4E3428]">
                            {item.serving}
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#2C1A12]">
                        {formatXaf(item.priceXaf)}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-2xl font-semibold leading-snug text-[#2C1A12]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4E3428]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#2C1A12]/8 pt-4">
                    <span className="text-[11px] font-medium text-[#4E3428]/75">
                      Disponible à {activeBranchInfo.name}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#2C1A12]/20 bg-[#F6EFE6] px-3.5 py-1.5 text-xs font-semibold text-[#2C1A12] transition-colors hover:border-[#B83B5E] hover:bg-[#B83B5E] hover:text-[#FDFBF7]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Ajouter
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#2C1A12] px-2 py-1 text-[#FDFBF7]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Retirer"
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FDFBF7]/15 hover:bg-[#B83B5E]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.25rem] text-center text-xs font-bold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Ajouter"
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FDFBF7]/15 hover:bg-[#B83B5E]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: ONLINE ORDER & TABLE BOOKING FORM */}
      <section
        id="commander"
        className="border-y border-[#2C1A12]/10 bg-[#2C1A12] py-16 text-[#FDFBF7] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info + Basket Summary */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#D4A359] uppercase">
                Commande en Ligne & Réservation
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold leading-tight text-[#FDFBF7] sm:text-5xl">
                Gâteaux glacés sur mesure ou table au salon.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F6EFE6]/80">
                Passez votre commande pour un retrait rapide ou une livraison à
                Douala, ou réservez votre table dans l&apos;un de nos 3 salons.
                Vous recevez instantanément un code de suivi{" "}
                <span className="font-semibold text-[#D4A359]">
                  LGM-2026-XXXX
                </span>
                .
              </p>

              {/* Mode Switcher */}
              <div className="mt-7 grid grid-cols-2 gap-2 rounded-2xl border border-[#FDFBF7]/15 bg-[#FDFBF7]/5 p-1.5">
                <button
                  type="button"
                  onClick={() => setBookingMode("order")}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                    bookingMode === "order"
                      ? "bg-[#B83B5E] text-[#FDFBF7] shadow"
                      : "text-[#F6EFE6]/75 hover:text-[#FDFBF7]"
                  }`}
                >
                  <IceCream className="h-4 w-4" />
                  Commande Glaces & Gâteaux
                </button>
                <button
                  type="button"
                  onClick={() => setBookingMode("reservation")}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                    bookingMode === "reservation"
                      ? "bg-[#B83B5E] text-[#FDFBF7] shadow"
                      : "text-[#F6EFE6]/75 hover:text-[#FDFBF7]"
                  }`}
                >
                  <Utensils className="h-4 w-4" />
                  Réserver une Table
                </button>
              </div>

              {/* Cart Summary Box (when in Order mode) */}
              {bookingMode === "order" ? (
                <div className="mt-6 rounded-2xl border border-[#D4A359]/30 bg-[#FDFBF7]/5 p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-editorial text-xl font-semibold text-[#FDFBF7]">
                      Votre Sélection ({totalItemsCount})
                    </h3>
                    <span className="text-sm font-bold text-[#D4A359]">
                      {formatXaf(cartTotalXaf)}
                    </span>
                  </div>

                  {cartLines.length === 0 ? (
                    <p className="mt-3 text-xs text-[#F6EFE6]/70">
                      Aucun article sélectionné. Remontez vers{" "}
                      <a
                        href="#la-carte"
                        className="underline decoration-[#D4A359] underline-offset-4"
                      >
                        La Carte
                      </a>{" "}
                      pour ajouter des glaces, gâteaux glacés ou crêpes.
                    </p>
                  ) : (
                    <ul className="mt-4 space-y-2.5">
                      {cartLines.map(({ item, quantity }) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 border-b border-[#FDFBF7]/10 pb-2.5 text-xs"
                        >
                          <div>
                            <p className="font-medium text-[#FDFBF7]">
                              {quantity}× {item.name}
                            </p>
                            <p className="text-[#F6EFE6]/65">
                              {formatXaf(item.priceXaf * quantity)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -quantity)}
                            aria-label={`Supprimer ${item.name}`}
                            className="rounded-full p-1.5 text-[#F6EFE6]/60 hover:bg-[#FDFBF7]/10 hover:text-[#FDFBF7]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-[#D4A359]/30 bg-[#FDFBF7]/5 p-5">
                  <div className="flex items-center gap-2 text-[#D4A359]">
                    <Coffee className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Accueil Salon & Terrasse
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#F6EFE6]/80">
                    Réservation gratuite et confirmée par notre équipe à{" "}
                    <strong>{activeBranchInfo.name}</strong>. Idéal pour un
                    goûter en famille, un anniversaire ou un café d&apos;affaires.
                  </p>
                </div>
              )}
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#D4A359]/25 bg-[#FDFBF7] p-6 text-[#2C1A12] shadow-2xl sm:p-8">
                {confirmation ? (
                  <div className="space-y-5 py-4">
                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4" />
                      Demande enregistrée avec succès
                    </div>

                    <h3 className="font-editorial text-3xl font-semibold text-[#2C1A12]">
                      Merci ! Voici votre référence de suivi
                    </h3>

                    <div className="rounded-2xl border border-[#D4A359]/50 bg-[#F6EFE6] p-5">
                      <p className="text-xs font-semibold tracking-widest text-[#B83B5E] uppercase">
                        Code de Suivi LGM
                      </p>
                      <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#2C1A12]">
                        {confirmation.reference_code}
                      </p>
                      <p className="mt-3 text-sm text-[#4E3428]">
                        <strong>Salon :</strong> {confirmation.branch} ·{" "}
                        <strong>Date :</strong> {confirmation.scheduled_date} à{" "}
                        {confirmation.scheduled_time}
                      </p>
                      <p className="mt-1 text-xs text-[#4E3428]">
                        {confirmation.summary}
                      </p>
                      {confirmation.total_xaf > 0 && (
                        <p className="mt-2 text-sm font-bold text-[#2C1A12]">
                          Total estimé : {formatXaf(confirmation.total_xaf)}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#B83B5E] px-6 py-3 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[#942A48]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Confirmer sur WhatsApp
                      </a>
                      <a
                        href="#suivi"
                        className="inline-flex items-center gap-2 rounded-full border border-[#2C1A12]/20 px-5 py-3 text-xs font-semibold text-[#2C1A12] hover:bg-[#F6EFE6]"
                      >
                        Suivre ma commande
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="text-xs font-semibold text-[#4E3428] underline underline-offset-4 hover:text-[#B83B5E]"
                      >
                        Nouvelle demande
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex items-center justify-between border-b border-[#2C1A12]/10 pb-4">
                      <div>
                        <h3 className="font-editorial text-2xl font-semibold text-[#2C1A12]">
                          {bookingMode === "order"
                            ? "Finaliser votre Commande"
                            : "Réserver une Table"}
                        </h3>
                        <p className="text-xs text-[#4E3428]">
                          Salon actif :{" "}
                          <strong className="text-[#B83B5E]">
                            LGM {activeBranchInfo.name}
                          </strong>
                        </p>
                      </div>
                      <CalendarDays className="h-5 w-5 text-[#D4A359]" />
                    </div>

                    {/* Branch selector inside form */}
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                        Salon Le Glacier Moderne *
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {BRANCHES.map((branch) => (
                          <button
                            key={branch.id}
                            type="button"
                            onClick={() => setSelectedBranch(branch.id)}
                            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                              selectedBranch === branch.id
                                ? "border-[#2C1A12] bg-[#2C1A12] text-[#FDFBF7]"
                                : "border-[#2C1A12]/15 bg-[#F6EFE6]/50 text-[#2C1A12] hover:border-[#D4A359]"
                            }`}
                          >
                            {branch.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Conditional fields */}
                    {bookingMode === "order" ? (
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                            Mode de réception *
                          </label>
                          <select
                            value={fulfillmentMode}
                            onChange={(e) =>
                              setFulfillmentMode(
                                e.target.value as
                                  | "pickup"
                                  | "delivery"
                                  | "dine_in"
                              )
                            }
                            className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                          >
                            <option value="pickup">Retrait en boutique</option>
                            <option value="delivery">
                              Livraison à Douala
                            </option>
                            <option value="dine_in">
                              Dégustation sur place
                            </option>
                          </select>
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                            Inscription sur gâteau (optionnel)
                          </label>
                          <input
                            type="text"
                            value={inscription}
                            onChange={(e) => setInscription(e.target.value)}
                            placeholder="Ex. Joyeux Anniversaire Amina"
                            className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] placeholder:text-[#4E3428]/45 focus:border-[#B83B5E] focus:outline-none"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                            Convives *
                          </label>
                          <div className="relative">
                            <Users className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#4E3428]/60" />
                            <input
                              type="number"
                              min={1}
                              max={40}
                              value={guestCount}
                              onChange={(e) =>
                                setGuestCount(
                                  Math.max(1, Number(e.target.value) || 1)
                                )
                              }
                              className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] py-2.5 pl-9 pr-3 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                            Espace souhaité *
                          </label>
                          <select
                            value={seatingPreference}
                            onChange={(e) =>
                              setSeatingPreference(
                                e.target.value as
                                  | "salon"
                                  | "terrasse"
                                  | "famille"
                              )
                            }
                            className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3 py-2.5 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                          >
                            <option value="terrasse">Terrasse</option>
                            <option value="salon">Salon Climatisé</option>
                            <option value="famille">Espace Famille</option>
                          </select>
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                            Occasion (optionnel)
                          </label>
                          <input
                            type="text"
                            value={occasion}
                            onChange={(e) => setOccasion(e.target.value)}
                            placeholder="Goûter, Anniversaire…"
                            className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3 py-2.5 text-sm text-[#2C1A12] placeholder:text-[#4E3428]/45 focus:border-[#B83B5E] focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {/* Date & Time */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                          Date souhaitée *
                        </label>
                        <input
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                          Heure souhaitée *
                        </label>
                        <input
                          type="time"
                          required
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Customer Contact */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                          Nom complet *
                        </label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Ex. Nadège Ekollo"
                          className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] placeholder:text-[#4E3428]/45 focus:border-[#B83B5E] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                          Téléphone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+237 6 XX XX XX XX"
                          className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] placeholder:text-[#4E3428]/45 focus:border-[#B83B5E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                          E-mail (optionnel)
                        </label>
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="nom@exemple.cm"
                          className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] placeholder:text-[#4E3428]/45 focus:border-[#B83B5E] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                          Parfums préférés / Remarques
                        </label>
                        <input
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Ex. Mangue + Pistache, adresse de livraison…"
                          className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] placeholder:text-[#4E3428]/45 focus:border-[#B83B5E] focus:outline-none"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B83B5E] px-6 py-3.5 text-sm font-semibold text-[#FDFBF7] shadow-lg shadow-[#B83B5E]/20 transition-all hover:bg-[#942A48] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Enregistrement en cours…
                        </>
                      ) : bookingMode === "order" ? (
                        <>
                          Valider ma Commande ({formatXaf(cartTotalXaf)})
                        </>
                      ) : (
                        <>Confirmer ma Réservation de Table</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
