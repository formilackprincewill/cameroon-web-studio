"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChefHat,
  Clock,
  Coffee,
  Copy,
  Croissant,
  ExternalLink,
  Gift,
  Lock,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_LANDLINE,
  BUSINESS_PHONE_MOBILE,
  MENU_CATEGORIES,
  MENU_ITEMS,
  SAMPLE_LOOKUP_CODE,
  buildWhatsAppLink,
  formatXaf,
  type MenuCategoryId,
} from "@/lib/menu";

interface BookingConfirmation {
  reference_code: string;
  record_kind: "reservation" | "takeaway";
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

interface LookupRecord {
  reference_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; description: string }
> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "bg-[#C68B3C]/15 text-[#8A5A17] border-[#C68B3C]/35",
    description:
      "Votre demande a bien été transmise à notre équipe à Bonamoussadi.",
  },
  confirmed: {
    label: "Confirmée par le Café",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    description:
      "Votre table est réservée ou votre commande est en cours de préparation.",
  },
  completed: {
    label: "Servie / Retirée",
    badgeClass: "bg-[#2B1B14]/10 text-[#2B1B14] border-[#2B1B14]/20",
    description:
      "Merci pour votre visite au Café Vienna Bonamoussadi. À très bientôt !",
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "bg-[#7C2434]/10 text-[#7C2434] border-[#7C2434]/25",
    description:
      "Cette référence a été annulée. Contactez-nous sur WhatsApp pour toute question.",
  },
};

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function CafeViennaApp() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("brunch");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  // Booking / Takeaway form state
  const [bookingMode, setBookingMode] = useState<"reservation" | "takeaway">(
    "reservation"
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTodayDateString);
  const [scheduledTime, setScheduledTime] = useState("10:00");
  const [guestCount, setGuestCount] = useState(2);
  const [seatingArea, setSeatingArea] = useState<
    "salle_viennoise" | "terrasse_jardin" | "coin_cafe"
  >("salle_viennoise");
  const [pickupMode, setPickupMode] = useState<
    "retrait_comptoir" | "livraison_bonamoussadi"
  >("retrait_comptoir");
  const [notes, setNotes] = useState("");
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingConfirmation, setBookingConfirmation] =
    useState<BookingConfirmation | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Lookup state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupRecord | null>(null);

  // Inquiry state
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<
    | "Petit-Déjeuner d'Entreprise"
    | "Gâteau d'Anniversaire sur Mesure"
    | "Traiteur & Cocktail"
    | "Autre Demande"
  >("Petit-Déjeuner d'Entreprise");
  const [inquiryDate, setInquiryDate] = useState("");
  const [inquiryGuests, setInquiryGuests] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState<string | null>(null);

  const visibleItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeCategory)!,
    [activeCategory]
  );

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        if (!item) return null;
        return {
          ...item,
          quantity,
          subtotal: item.priceXaf * quantity,
        };
      })
      .filter((line): line is NonNullable<typeof line> => line !== null);
  }, [cart]);

  const cartCount = useMemo(
    () => cartLines.reduce((acc, line) => acc + line.quantity, 0),
    [cartLines]
  );

  const cartSubtotal = useMemo(
    () => cartLines.reduce((acc, line) => acc + line.subtotal, 0),
    [cartLines]
  );

  const deliveryFee =
    bookingMode === "takeaway" && pickupMode === "livraison_bonamoussadi"
      ? 1500
      : 0;
  const grandTotal = cartSubtotal + deliveryFee;

  function addToCart(id: string) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  function decrementCart(id: string) {
    setCart((prev) => {
      const next = (prev[id] ?? 0) - 1;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  }

  function removeFromCart(id: string) {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }

  function clearCart() {
    setCart({});
  }

  function proceedToTakeawayOrder() {
    setBookingMode("takeaway");
    setCartDrawerOpen(false);
    const el = document.getElementById("reservation");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookingError(null);

    if (bookingMode === "takeaway" && cartLines.length === 0) {
      setBookingError(
        "Ajoutez au moins une pâtisserie, un plat ou un café depuis la carte avant de valider votre commande à emporter."
      );
      return;
    }

    setBookingSubmitting(true);
    try {
      const itemsPayload = cartLines.map((line) => ({
        id: line.id,
        quantity: line.quantity,
      }));

      const payload =
        bookingMode === "reservation"
          ? {
              record_kind: "reservation" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              guest_count: Number(guestCount),
              seating_area: seatingArea,
              items: itemsPayload,
              notes,
            }
          : {
              record_kind: "takeaway" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              pickup_mode: pickupMode,
              items: itemsPayload,
              notes,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setBookingError(
          json.error || "Une erreur est survenue lors de l'enregistrement."
        );
        return;
      }

      setBookingConfirmation(json as BookingConfirmation);
      setLookupCode(json.reference_code);
      if (bookingMode === "takeaway") {
        clearCart();
      }
    } catch {
      setBookingError(
        "Erreur de connexion. Vérifiez votre réseau et réessayez."
      );
    } finally {
      setBookingSubmitting(false);
    }
  }

  async function handleLookup(codeOverride?: string) {
    const targetCode = (codeOverride ?? lookupCode).trim().toUpperCase();
    if (!targetCode) {
      setLookupError("Veuillez entrer un code de référence (ex. CVN-2026-7001).");
      return;
    }

    setLookupCode(targetCode);
    setLookupError(null);
    setLookupResult(null);
    setLookupLoading(true);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(targetCode)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setLookupError(
          json.error || "Aucune réservation trouvée pour cette référence."
        );
        return;
      }
      setLookupResult(json.record as LookupRecord);
    } catch {
      setLookupError("Impossible de contacter le serveur pour le moment.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInquiryError(null);
    setInquirySuccess(null);
    setInquirySubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: inquiryName,
          customer_phone: inquiryPhone,
          customer_email: inquiryEmail,
          inquiry_type: inquiryType,
          event_date: inquiryDate,
          guest_estimate: inquiryGuests,
          message: inquiryMessage,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setInquiryError(
          json.error || "Veuillez vérifier les informations saisies."
        );
        return;
      }

      setInquirySuccess(
        json.message ||
          "Merci ! Notre équipe vous contactera très prochainement."
      );
      setInquiryName("");
      setInquiryPhone("");
      setInquiryEmail("");
      setInquiryDate("");
      setInquiryGuests("");
      setInquiryMessage("");
    } catch {
      setInquiryError("Erreur réseau. Veuillez réessayer.");
    } finally {
      setInquirySubmitting(false);
    }
  }

  function copyReference(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => null);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  }

  const directWhatsApp = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite avoir des informations sur votre carte ou réserver une table.`
  );

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B1B14]">
      {/* Top Announcement Ribbon */}
      <div className="bg-[#2B1B14] text-[#F5EFE6] text-xs tracking-wide py-2 px-4 border-b border-[#C68B3C]/25">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#C68B3C] shrink-0" />
            <span>Face Lycée d&apos;Akwa Nord · Bonamoussadi, Douala</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-[#EAE0D1]/80">
              Ouvert tous les jours · 06h30 – 22h30
            </span>
            <a
              href={`tel:${BUSINESS_PHONE_MOBILE.replace(/\s+/g, "")}`}
              className="hover:text-[#C68B3C] transition-colors font-medium"
            >
              {BUSINESS_PHONE_MOBILE}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#2B1B14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full bg-[#2B1B14] text-[#FDFBF7] flex items-center justify-center border border-[#C68B3C]/50 shadow-sm group-hover:bg-[#7C2434] transition-colors">
              <Coffee className="w-5 h-5 text-[#C68B3C]" />
            </div>
            <div>
              <div className="font-editorial text-2xl font-semibold tracking-tight leading-none text-[#2B1B14]">
                Café Vienna
              </div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#7C2434] font-medium mt-0.5">
                Bonamoussadi · Douala
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A3329]">
            <a href="#carte" className="hover:text-[#7C2434] transition-colors">
              La Carte
            </a>
            <a
              href="#reservation"
              className="hover:text-[#7C2434] transition-colors"
            >
              Réserver & Commander
            </a>
            <a href="#suivi" className="hover:text-[#7C2434] transition-colors">
              Suivi en Direct
            </a>
            <a
              href="#traiteur"
              className="hover:text-[#7C2434] transition-colors"
            >
              Traiteur & Gâteaux
            </a>
            <a
              href="#contact"
              className="hover:text-[#7C2434] transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="relative inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#F5EFE6] hover:bg-[#EAE0D1] border border-[#2B1B14]/15 text-sm font-medium text-[#2B1B14] transition-colors cursor-pointer"
              aria-label="Ouvrir le panier"
            >
              <ShoppingBag className="w-4 h-4 text-[#7C2434]" />
              <span className="hidden sm:inline">Panier</span>
              {cartCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#7C2434] text-[#FDFBF7] text-xs font-semibold">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href="#reservation"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B1B14] hover:bg-[#7C2434] text-[#FDFBF7] text-sm font-medium transition-colors shadow-sm"
            >
              Réserver une table
            </a>

            <Link
              href="/admin"
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#2B1B14]/15 text-[#735B4E] hover:text-[#2B1B14] hover:bg-[#F5EFE6] transition-colors"
              title="Portail Équipe / Admin"
            >
              <Lock className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#2B1B14]/15 text-[#2B1B14]"
              aria-label="Menu de navigation"
            >
              {mobileNavOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileNavOpen && (
          <div className="lg:hidden border-t border-[#2B1B14]/10 bg-[#FDFBF7] px-4 py-4 space-y-3">
            {[
              { href: "#carte", label: "La Carte & Pâtisseries" },
              { href: "#reservation", label: "Réserver / Commander" },
              { href: "#suivi", label: "Suivi de Commande" },
              { href: "#traiteur", label: "Traiteur & Gâteaux sur Mesure" },
              { href: "#contact", label: "Horaires & Accès" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className="block py-2 text-base font-medium text-[#2B1B14] hover:text-[#7C2434]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[#2B1B14]/10 flex items-center justify-between">
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 text-sm text-[#735B4E] hover:text-[#2B1B14]"
              >
                <Lock className="w-4 h-4" />
                Espace Équipe
              </Link>
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7C2434]"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden bg-[#2B1B14] text-[#FDFBF7]">
        <div className="absolute inset-0">
          <img
            src="/images/hero.jpg"
            alt="Café Vienna Bonamoussadi — Ambiance café viennois, boulangerie et bistro à Douala"
            className="w-full h-full object-cover object-center scale-105 opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2B1B14]/95 via-[#2B1B14]/75 to-[#2B1B14]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B14] via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FDFBF7]/10 border border-[#C68B3C]/40 backdrop-blur-sm text-xs uppercase tracking-[0.2em] text-[#F5EFE6] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#C68B3C]" />
              Face Lycée d&apos;Akwa Nord · Bonamoussadi
            </div>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03] text-[#FDFBF7]">
              L&apos;élégance d&apos;un café viennois,{" "}
              <span className="italic text-[#E4B46A] font-normal">
                la chaleur de Douala.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#EAE0D1]/90 leading-relaxed max-w-xl">
              Boulangerie artisanale au levain, pâtisseries viennoises sorties
              du four, brunchs gourmands, cuisine bistro et cafés de spécialité
              au cœur de Bonamoussadi.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#carte"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C68B3C] hover:bg-[#A66E24] text-[#2B1B14] font-semibold text-sm tracking-wide transition-colors shadow-lg shadow-black/20"
              >
                Découvrir la Carte
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#reservation"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FDFBF7]/10 hover:bg-[#FDFBF7]/20 border border-[#FDFBF7]/30 text-[#FDFBF7] font-medium text-sm tracking-wide transition-colors backdrop-blur-sm"
              >
                <Calendar className="w-4 h-4 text-[#C68B3C]" />
                Réserver ou Commander
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-[#FDFBF7]/15 grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <div className="font-editorial text-2xl text-[#E4B46A] font-semibold">
                  06h30 – 22h30
                </div>
                <div className="text-[#EAE0D1]/75 text-xs mt-0.5">
                  Petit-déjeuner, brunch & dîner
                </div>
              </div>
              <div>
                <div className="font-editorial text-2xl text-[#E4B46A] font-semibold">
                  100 % Maison
                </div>
                <div className="text-[#EAE0D1]/75 text-xs mt-0.5">
                  Fournil & pâtisserie chaque matin
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-editorial text-2xl text-[#E4B46A] font-semibold">
                  Bonamoussadi
                </div>
                <div className="text-[#EAE0D1]/75 text-xs mt-0.5">
                  Face Lycée d&apos;Akwa Nord, Douala
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Strip */}
      <section className="bg-[#F5EFE6] border-b border-[#2B1B14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#2B1B14] text-[#C68B3C] flex items-center justify-center shrink-0">
              <Croissant className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#2B1B14]">
                Fournil & Pâtisserie Viennoise
              </h3>
              <p className="mt-1.5 text-sm text-[#4A3329]/85 leading-relaxed">
                Croissants pur beurre, Apfelstrudel tiède, Sachertorte et pains
                spéciaux façonnés dès l&apos;aube.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#7C2434] text-[#FDFBF7] flex items-center justify-center shrink-0">
              <UtensilsCrossed className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#2B1B14]">
                Brunch & Table Bistro
              </h3>
              <p className="mt-1.5 text-sm text-[#4A3329]/85 leading-relaxed">
                Œufs Bénédicte, escalope viennoise, salades croquantes et plats
                du jour dans une salle climatisée ou en terrasse.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#C68B3C]/20 text-[#8A5A17] border border-[#C68B3C]/35 flex items-center justify-center shrink-0">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#2B1B14]">
                Barista & Saveurs Tropicales
              </h3>
              <p className="mt-1.5 text-sm text-[#4A3329]/85 leading-relaxed">
                Wiener Melange, cappuccinos veloutés, chocolats chauds au cacao
                du Cameroun et smoothies pressés minute.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu & Bakery Ordering Section */}
      <section id="carte" className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.24em] text-[#7C2434] font-semibold">
                La Carte du Café Vienna
              </p>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#2B1B14] leading-tight">
                Savourez sur place ou composez votre panier à emporter.
              </h2>
              <p className="mt-4 text-base text-[#4A3329]/85 max-w-2xl leading-relaxed">
                Explorez nos quatre univers culinaires et ajoutez vos favoris au
                panier pour un retrait rapide au comptoir de Bonamoussadi, une
                livraison locale ou une précommande à votre table.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-[#2B1B14]/15 shadow-xl shadow-[#2B1B14]/10 aspect-[16/10]">
                <img
                  src="/images/bakery.jpg"
                  alt="Viennoiseries et pâtisseries artisanales du Café Vienna Bonamoussadi"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B14]/80 via-[#2B1B14]/15 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-[#FDFBF7]">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-[#E4B46A]">
                      Sorti du four chaque matin
                    </div>
                    <div className="font-editorial text-2xl font-semibold">
                      Pâtisserie & Boulangerie Viennoise
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Category Tabs */}
          <div className="flex flex-wrap gap-2.5 pb-6 border-b border-[#2B1B14]/10">
            {MENU_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-5 py-3 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#2B1B14] text-[#FDFBF7] shadow-md shadow-[#2B1B14]/15"
                      : "bg-[#F5EFE6] text-[#4A3329] hover:bg-[#EAE0D1] border border-[#2B1B14]/10"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-editorial text-3xl font-semibold text-[#2B1B14]">
                {activeCategoryMeta.label}
              </h3>
              <p className="text-sm text-[#735B4E] mt-0.5">
                {activeCategoryMeta.subtitle}
              </p>
            </div>
            {cartCount > 0 && (
              <button
                type="button"
                onClick={proceedToTakeawayOrder}
                className="inline-flex items-center gap-2.5 self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#7C2434] hover:bg-[#5E1825] text-[#FDFBF7] text-sm font-medium transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Finaliser ma commande ({cartCount} · {formatXaf(cartSubtotal)})
              </button>
            )}
          </div>

          {/* Menu Items Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => {
              const qty = cart[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-[#2B1B14]/10 p-6 hover:border-[#C68B3C]/60 hover:shadow-lg hover:shadow-[#2B1B14]/5 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-editorial text-2xl font-semibold text-[#2B1B14] leading-snug">
                        {item.name}
                      </h4>
                      <span className="shrink-0 font-semibold text-sm text-[#7C2434] bg-[#7C2434]/8 px-3 py-1 rounded-full">
                        {formatXaf(item.priceXaf)}
                      </span>
                    </div>

                    {item.badge && (
                      <span className="inline-block mt-2 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#A66E24] bg-[#C68B3C]/12 px-2.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}

                    <p className="mt-3 text-sm text-[#4A3329]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#2B1B14]/8 flex items-center justify-between">
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => addToCart(item.id)}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#F5EFE6] hover:bg-[#2B1B14] text-[#2B1B14] hover:text-[#FDFBF7] text-sm font-medium transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        Ajouter au panier
                      </button>
                    ) : (
                      <div className="w-full flex items-center justify-between bg-[#2B1B14] text-[#FDFBF7] rounded-xl px-3 py-1.5">
                        <button
                          type="button"
                          onClick={() => decrementCart(item.id)}
                          className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer"
                          aria-label={`Retirer un ${item.name}`}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-sm font-semibold">
                          {qty} dans le panier
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(item.id)}
                          className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer"
                          aria-label={`Ajouter un ${item.name}`}
                        >
                          <Plus className="w-4 h-4" />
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

      {/* Reservation & Takeaway Order Form Section */}
      <section
        id="reservation"
        className="py-20 sm:py-24 bg-[#F5EFE6] border-y border-[#2B1B14]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#7C2434] font-semibold">
              Réservation & Commande en Ligne
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#2B1B14]">
              Réservez votre table ou commandez au comptoir.
            </h2>
            <p className="mt-3 text-base text-[#4A3329]/85">
              Enregistrement instantané avec code de suivi personnel{" "}
              <span className="font-mono font-semibold text-[#7C2434]">
                CVN-2026-XXXX
              </span>{" "}
              et confirmation directe par WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Card */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-[#2B1B14]/12 p-6 sm:p-8 shadow-sm">
              {/* Mode Switch */}
              <div className="grid grid-cols-2 gap-3 p-1.5 rounded-2xl bg-[#F5EFE6] mb-8">
                <button
                  type="button"
                  onClick={() => {
                    setBookingMode("reservation");
                    setBookingError(null);
                  }}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    bookingMode === "reservation"
                      ? "bg-[#2B1B14] text-[#FDFBF7] shadow-sm"
                      : "text-[#4A3329] hover:text-[#2B1B14]"
                  }`}
                >
                  <UtensilsCrossed className="w-4 h-4 text-[#C68B3C]" />
                  Réserver une table
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBookingMode("takeaway");
                    setBookingError(null);
                  }}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    bookingMode === "takeaway"
                      ? "bg-[#7C2434] text-[#FDFBF7] shadow-sm"
                      : "text-[#4A3329] hover:text-[#2B1B14]"
                  }`}
                >
                  <ShoppingBag className="w-4 h-4 text-[#E4B46A]" />
                  Commande à emporter ({cartCount})
                </button>
              </div>

              {bookingConfirmation ? (
                <div className="rounded-2xl bg-[#FDFBF7] border border-emerald-200 p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs uppercase tracking-[0.2em] text-emerald-700 font-semibold">
                        Demande enregistrée
                      </div>
                      <h3 className="font-editorial text-3xl font-semibold text-[#2B1B14] mt-1">
                        Merci ! Votre code de suivi est prêt.
                      </h3>

                      <div className="mt-4 inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#2B1B14] text-[#FDFBF7]">
                        <span className="font-mono text-lg font-bold tracking-wider text-[#E4B46A]">
                          {bookingConfirmation.reference_code}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            copyReference(bookingConfirmation.reference_code)
                          }
                          className="inline-flex items-center gap-1 text-xs bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          {copiedCode ? "Copié !" : "Copier"}
                        </button>
                      </div>

                      <div className="mt-5 space-y-2 text-sm text-[#4A3329]">
                        <p>
                          <strong>Date & Heure :</strong>{" "}
                          {bookingConfirmation.scheduled_date} à{" "}
                          {bookingConfirmation.scheduled_time}
                        </p>
                        <p>
                          <strong>Résumé :</strong>{" "}
                          {bookingConfirmation.summary}
                        </p>
                        {bookingConfirmation.total_xaf > 0 && (
                          <p>
                            <strong>Montant estimé :</strong>{" "}
                            <span className="font-semibold text-[#7C2434]">
                              {formatXaf(bookingConfirmation.total_xaf)}
                            </span>
                          </p>
                        )}
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <a
                          href={bookingConfirmation.whatsapp_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Envoyer sur WhatsApp
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            const code = bookingConfirmation.reference_code;
                            setBookingConfirmation(null);
                            handleLookup(code);
                            document
                              .getElementById("suivi")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5EFE6] hover:bg-[#EAE0D1] text-[#2B1B14] text-sm font-medium cursor-pointer"
                        >
                          Suivre mon statut
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookingConfirmation(null)}
                          className="text-sm text-[#735B4E] hover:text-[#2B1B14] px-3 py-2 cursor-pointer"
                        >
                          Nouvelle demande
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex. Nadège Tchamba"
                        className="w-full rounded-xl border border-[#2B1B14]/20 bg-[#FDFBF7] px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="w-full rounded-xl border border-[#2B1B14]/20 bg-[#FDFBF7] px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-[#2B1B14]/20 bg-[#FDFBF7] px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                        Heure *
                      </label>
                      <input
                        type="time"
                        required
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full rounded-xl border border-[#2B1B14]/20 bg-[#FDFBF7] px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                        E-mail (optionnel)
                      </label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="vous@exemple.cm"
                        className="w-full rounded-xl border border-[#2B1B14]/20 bg-[#FDFBF7] px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                      />
                    </div>
                  </div>

                  {bookingMode === "reservation" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                          Nombre de convives *
                        </label>
                        <select
                          value={guestCount}
                          onChange={(e) =>
                            setGuestCount(Number(e.target.value))
                          }
                          className="w-full rounded-xl border border-[#2B1B14]/20 bg-[#FDFBF7] px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "personne" : "personnes"}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                          Espace souhaité
                        </label>
                        <select
                          value={seatingArea}
                          onChange={(e) =>
                            setSeatingArea(
                              e.target.value as
                                | "salle_viennoise"
                                | "terrasse_jardin"
                                | "coin_cafe"
                            )
                          }
                          className="w-full rounded-xl border border-[#2B1B14]/20 bg-[#FDFBF7] px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                        >
                          <option value="salle_viennoise">
                            Salle Viennoise Climatisée
                          </option>
                          <option value="terrasse_jardin">
                            Terrasse & Jardin
                          </option>
                          <option value="coin_cafe">
                            Coin Café & Pâtisserie
                          </option>
                        </select>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                        Mode de réception *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setPickupMode("retrait_comptoir")}
                          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                            pickupMode === "retrait_comptoir"
                              ? "border-[#7C2434] bg-[#7C2434]/5"
                              : "border-[#2B1B14]/15 bg-[#FDFBF7]"
                          }`}
                        >
                          <div className="font-semibold text-sm text-[#2B1B14]">
                            Retrait au comptoir
                          </div>
                          <div className="text-xs text-[#735B4E] mt-0.5">
                            Gratuit · Face Lycée d&apos;Akwa Nord
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPickupMode("livraison_bonamoussadi")
                          }
                          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                            pickupMode === "livraison_bonamoussadi"
                              ? "border-[#7C2434] bg-[#7C2434]/5"
                              : "border-[#2B1B14]/15 bg-[#FDFBF7]"
                          }`}
                        >
                          <div className="font-semibold text-sm text-[#2B1B14]">
                            Livraison Bonamoussadi / Akwa Nord
                          </div>
                          <div className="text-xs text-[#735B4E] mt-0.5">
                            + 1 500 XAF · Coursier dédié
                          </div>
                        </button>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                      Précisions (allergies, adresse de livraison, occasion)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        bookingMode === "reservation"
                          ? "Ex. Table calme près de la fenêtre, anniversaire, chaise bébé..."
                          : "Ex. Quartier exact pour la livraison, cuisson souhaitée, sans sucre..."
                      }
                      className="w-full rounded-xl border border-[#2B1B14]/20 bg-[#FDFBF7] px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                    />
                  </div>

                  {bookingError && (
                    <div className="rounded-xl bg-[#7C2434]/10 border border-[#7C2434]/25 px-4 py-3 text-sm text-[#7C2434]">
                      {bookingError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={bookingSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#2B1B14] hover:bg-[#7C2434] disabled:opacity-60 text-[#FDFBF7] text-sm font-semibold tracking-wide transition-colors cursor-pointer"
                  >
                    {bookingSubmitting
                      ? "Enregistrement en cours..."
                      : bookingMode === "reservation"
                        ? "Confirmer ma réservation de table"
                        : `Valider ma commande (${formatXaf(grandTotal)})`}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Live Order Summary Sidebar */}
            <aside className="lg:col-span-4 rounded-3xl bg-[#2B1B14] text-[#FDFBF7] p-6 sm:p-7 shadow-xl shadow-[#2B1B14]/15">
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#C68B3C]" />
                  <h3 className="font-editorial text-2xl font-semibold">
                    Votre Sélection
                  </h3>
                </div>
                {cartLines.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-[#EAE0D1]/70 hover:text-[#E4B46A] cursor-pointer"
                  >
                    Vider
                  </button>
                )}
              </div>

              {cartLines.length === 0 ? (
                <div className="py-8 text-center">
                  <Croissant className="w-10 h-10 text-[#C68B3C]/60 mx-auto mb-3" />
                  <p className="text-sm text-[#EAE0D1]/80 leading-relaxed">
                    Votre panier est vide. Pour une commande à emporter ou une
                    précommande à table, sélectionnez vos articles dans la
                    carte.
                  </p>
                  <a
                    href="#carte"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#E4B46A] hover:underline"
                  >
                    Parcourir la carte
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ) : (
                <div className="mt-4 space-y-3.5">
                  {cartLines.map((line) => (
                    <div
                      key={line.id}
                      className="flex items-center justify-between gap-3 text-sm pb-3 border-b border-white/10"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-[#FDFBF7] truncate">
                          {line.name}
                        </div>
                        <div className="text-xs text-[#EAE0D1]/70">
                          {line.quantity} × {formatXaf(line.priceXaf)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-semibold text-[#E4B46A]">
                          {formatXaf(line.subtotal)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.id)}
                          className="text-[#EAE0D1]/50 hover:text-rose-300 cursor-pointer"
                          aria-label={`Supprimer ${line.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2 space-y-2 text-sm">
                    <div className="flex justify-between text-[#EAE0D1]/80">
                      <span>Sous-total</span>
                      <span>{formatXaf(cartSubtotal)}</span>
                    </div>
                    {deliveryFee > 0 && (
                      <div className="flex justify-between text-[#EAE0D1]/80">
                        <span>Livraison Bonamoussadi</span>
                        <span>{formatXaf(deliveryFee)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-base font-semibold text-[#FDFBF7] pt-2 border-t border-white/15">
                      <span>Total estimé</span>
                      <span className="text-[#E4B46A]">
                        {formatXaf(grandTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-white/15 text-xs text-[#EAE0D1]/75 space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C68B3C] shrink-0" />
                  <span>Préparation moyenne : 15 à 25 minutes.</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#C68B3C] shrink-0" />
                  <span>
                    Paiement sur place, Orange Money, MTN MoMo ou espèces.
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Live Order / Booking Status Tracker */}
      <section id="suivi" className="py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.24em] text-[#7C2434] font-semibold">
              Suivi en Temps Réel
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold text-[#2B1B14]">
              Vérifiez l&apos;état de votre réservation ou commande.
            </h2>
            <p className="mt-3 text-base text-[#4A3329]/85 max-w-xl mx-auto">
              Saisissez votre référence{" "}
              <span className="font-mono font-semibold text-[#2B1B14]">
                CVN-2026-XXXX
              </span>{" "}
              pour consulter le statut en direct.
            </p>
          </div>

          <div className="mt-8 rounded-3xl bg-white border border-[#2B1B14]/12 p-6 sm:p-8 shadow-sm">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLookup();
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#735B4E] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value.toUpperCase())}
                  placeholder="Ex. CVN-2026-7001"
                  className="w-full rounded-full border border-[#2B1B14]/20 bg-[#FDFBF7] pl-11 pr-4 py-3.5 text-sm font-mono uppercase tracking-wider focus:outline-none focus:border-[#C68B3C]"
                />
              </div>
              <button
                type="submit"
                disabled={lookupLoading}
                className="px-7 py-3.5 rounded-full bg-[#2B1B14] hover:bg-[#7C2434] disabled:opacity-60 text-[#FDFBF7] text-sm font-semibold transition-colors cursor-pointer"
              >
                {lookupLoading ? "Recherche..." : "Vérifier le statut"}
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#735B4E]">
              <span>Essayer un exemple enregistré :</span>
              <button
                type="button"
                onClick={() => handleLookup(SAMPLE_LOOKUP_CODE)}
                className="font-mono font-semibold text-[#7C2434] bg-[#7C2434]/8 hover:bg-[#7C2434]/15 px-3 py-1 rounded-full transition-colors cursor-pointer"
              >
                {SAMPLE_LOOKUP_CODE}
              </button>
            </div>

            {lookupError && (
              <div className="mt-6 rounded-2xl bg-[#7C2434]/10 border border-[#7C2434]/25 px-5 py-4 text-sm text-[#7C2434]">
                {lookupError}
              </div>
            )}

            {lookupResult && (
              <div className="mt-6 rounded-2xl bg-[#FDFBF7] border border-[#2B1B14]/12 p-6">
                {(() => {
                  const statusKey = (
                    lookupResult.status || "pending"
                  ).toLowerCase();
                  const meta = STATUS_META[statusKey] ?? STATUS_META.pending;
                  return (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#2B1B14]/10">
                        <div>
                          <div className="text-xs uppercase tracking-wider text-[#735B4E]">
                            Référence
                          </div>
                          <div className="font-mono text-xl font-bold text-[#2B1B14]">
                            {lookupResult.reference_code || lookupCode}
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold border ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-[#4A3329]">
                        {meta.description}
                      </p>

                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        {lookupResult.customer_name && (
                          <div>
                            <span className="text-[#735B4E] block text-xs uppercase tracking-wider">
                              Client
                            </span>
                            <span className="font-medium text-[#2B1B14]">
                              {lookupResult.customer_name}
                            </span>
                          </div>
                        )}
                        {(lookupResult.scheduled_date ||
                          lookupResult.scheduled_time) && (
                          <div>
                            <span className="text-[#735B4E] block text-xs uppercase tracking-wider">
                              Date & Heure
                            </span>
                            <span className="font-medium text-[#2B1B14]">
                              {lookupResult.scheduled_date}{" "}
                              {lookupResult.scheduled_time
                                ? `à ${lookupResult.scheduled_time}`
                                : ""}
                            </span>
                          </div>
                        )}
                        {lookupResult.summary && (
                          <div className="sm:col-span-2">
                            <span className="text-[#735B4E] block text-xs uppercase tracking-wider">
                              Détails
                            </span>
                            <span className="font-medium text-[#2B1B14]">
                              {lookupResult.summary}
                            </span>
                          </div>
                        )}
                        {typeof lookupResult.total_xaf === "number" &&
                          lookupResult.total_xaf > 0 && (
                            <div>
                              <span className="text-[#735B4E] block text-xs uppercase tracking-wider">
                                Total estimé
                              </span>
                              <span className="font-semibold text-[#7C2434]">
                                {formatXaf(lookupResult.total_xaf)}
                              </span>
                            </div>
                          )}
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Corporate Breakfast / Birthday Cake / Catering Inquiry Section */}
      <section
        id="traiteur"
        className="py-20 sm:py-24 bg-[#2B1B14] text-[#FDFBF7]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[#E4B46A] font-semibold">
                Sur Mesure & Événements
              </p>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold leading-tight">
                Petits-déjeuners d&apos;entreprise, gâteaux d&apos;anniversaire
                & traiteur.
              </h2>
              <p className="mt-4 text-base text-[#EAE0D1]/85 leading-relaxed">
                Nos chefs pâtissiers et cuisiniers accompagnent vos réunions
                matinales à Douala, vos célébrations familiales et vos cocktails
                privés avec des coffrets viennois et entremets personnalisés.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Users,
                    title: "Petits-Déjeuners d'Entreprise",
                    desc: "Plateaux de mini-viennoiseries, jus pressés et thermos de café de spécialité livrés au bureau.",
                  },
                  {
                    icon: Gift,
                    title: "Gâteaux d'Anniversaire sur Mesure",
                    desc: "Sachertorte géante, fraisier, forêt noire ou entremets personnalisés (8 à 60 parts).",
                  },
                  {
                    icon: ChefHat,
                    title: "Traiteur, Brunch Privé & Cocktails",
                    desc: "Verrines salées, mini-quiches, canapés bistro et mignardises sucrées.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl bg-white/5 border border-white/10 p-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#C68B3C]/20 text-[#E4B46A] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-editorial text-xl font-semibold text-[#FDFBF7]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#EAE0D1]/75 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[#FDFBF7] text-[#2B1B14] p-6 sm:p-8 shadow-2xl">
              <h3 className="font-editorial text-3xl font-semibold text-[#2B1B14]">
                Demander un devis personnalisé
              </h3>
              <p className="text-sm text-[#735B4E] mt-1">
                Réponse rapide par téléphone ou WhatsApp sous 2 heures ouvrées.
              </p>

              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                      Nom ou Entreprise *
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder="Ex. Cabinet Akwa / Paul Mbarga"
                      className="w-full rounded-xl border border-[#2B1B14]/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      placeholder="+237 6 XX XX XX XX"
                      className="w-full rounded-xl border border-[#2B1B14]/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                      Type de prestation *
                    </label>
                    <select
                      value={inquiryType}
                      onChange={(e) =>
                        setInquiryType(
                          e.target.value as
                            | "Petit-Déjeuner d'Entreprise"
                            | "Gâteau d'Anniversaire sur Mesure"
                            | "Traiteur & Cocktail"
                            | "Autre Demande"
                        )
                      }
                      className="w-full rounded-xl border border-[#2B1B14]/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                    >
                      <option value="Petit-Déjeuner d'Entreprise">
                        Petit-Déjeuner d&apos;Entreprise
                      </option>
                      <option value="Gâteau d'Anniversaire sur Mesure">
                        Gâteau d&apos;Anniversaire sur Mesure
                      </option>
                      <option value="Traiteur & Cocktail">
                        Traiteur & Cocktail
                      </option>
                      <option value="Autre Demande">Autre Demande</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                      E-mail (optionnel)
                    </label>
                    <input
                      type="email"
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      placeholder="contact@entreprise.cm"
                      className="w-full rounded-xl border border-[#2B1B14]/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      value={inquiryDate}
                      onChange={(e) => setInquiryDate(e.target.value)}
                      className="w-full rounded-xl border border-[#2B1B14]/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                      Nombre de convives / parts
                    </label>
                    <input
                      type="text"
                      value={inquiryGuests}
                      onChange={(e) => setInquiryGuests(e.target.value)}
                      placeholder="Ex. 25 personnes ou gâteau 15 parts"
                      className="w-full rounded-xl border border-[#2B1B14]/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                    Détails de votre projet *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="Parfums souhaités, inscription sur le gâteau, horaire de livraison à Douala..."
                    className="w-full rounded-xl border border-[#2B1B14]/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C68B3C]"
                  />
                </div>

                {inquiryError && (
                  <div className="rounded-xl bg-[#7C2434]/10 border border-[#7C2434]/25 px-4 py-3 text-sm text-[#7C2434]">
                    {inquiryError}
                  </div>
                )}

                {inquirySuccess && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{inquirySuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={inquirySubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#7C2434] hover:bg-[#5E1825] disabled:opacity-60 text-[#FDFBF7] text-sm font-semibold transition-colors cursor-pointer"
                >
                  {inquirySubmitting
                    ? "Envoi en cours..."
                    : "Envoyer ma demande de devis"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer
        id="contact"
        className="bg-[#F5EFE6] border-t border-[#2B1B14]/12 pt-16 pb-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#2B1B14]/12">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2B1B14] text-[#C68B3C] flex items-center justify-center">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-editorial text-2xl font-semibold text-[#2B1B14]">
                    {BUSINESS_NAME}
                  </div>
                  <div className="text-xs uppercase tracking-[0.2em] text-[#7C2434]">
                    Café · Boulangerie · Bistro
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#4A3329]/85 leading-relaxed">
                Votre adresse conviviale de Bonamoussadi pour un espresso
                viennois, des pâtisseries artisanales, un brunch en famille ou
                un déjeuner d&apos;affaires.
              </p>
            </div>

            <div>
              <h4 className="font-editorial text-2xl font-semibold text-[#2B1B14]">
                Nous trouver
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#4A3329]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#7C2434] shrink-0 mt-0.5" />
                  <span>{BUSINESS_LOCATION}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#7C2434] shrink-0" />
                  <span>Lundi – Dimanche : 06h30 – 22h30</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-editorial text-2xl font-semibold text-[#2B1B14]">
                Contact direct
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#4A3329]">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#7C2434] shrink-0" />
                  <a
                    href={`tel:${BUSINESS_PHONE_MOBILE.replace(/\s+/g, "")}`}
                    className="hover:text-[#7C2434] font-medium"
                  >
                    Mobile / WhatsApp : {BUSINESS_PHONE_MOBILE}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#7C2434] shrink-0" />
                  <a
                    href={`tel:${BUSINESS_PHONE_LANDLINE.replace(/\s+/g, "")}`}
                    className="hover:text-[#7C2434]"
                  >
                    Fixe : {BUSINESS_PHONE_LANDLINE}
                  </a>
                </li>
                <li className="pt-1">
                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2B1B14] hover:bg-[#7C2434] text-[#FDFBF7] text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C68B3C]" />
                    Écrire sur WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#735B4E]">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits
              réservés.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 hover:text-[#2B1B14] font-medium"
              >
                <Lock className="w-3.5 h-3.5" />
                Portail Équipe (Admin)
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Slide-over Cart Drawer */}
      {cartDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#FDFBF7] h-full flex flex-col shadow-2xl">
            <div className="px-6 py-5 border-b border-[#2B1B14]/12 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#7C2434]" />
                <h3 className="font-editorial text-2xl font-semibold text-[#2B1B14]">
                  Votre Panier ({cartCount})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-[#F5EFE6] flex items-center justify-center cursor-pointer"
                aria-label="Fermer le panier"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cartLines.length === 0 ? (
                <div className="py-16 text-center text-[#735B4E]">
                  <Croissant className="w-10 h-10 mx-auto mb-3 text-[#C68B3C]" />
                  <p className="text-sm">
                    Aucun article sélectionné pour le moment.
                  </p>
                </div>
              ) : (
                cartLines.map((line) => (
                  <div
                    key={line.id}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-[#2B1B14]/10 p-4"
                  >
                    <div className="min-w-0">
                      <div className="font-medium text-sm text-[#2B1B14]">
                        {line.name}
                      </div>
                      <div className="text-xs text-[#735B4E] mt-0.5">
                        {formatXaf(line.priceXaf)} / unité
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => decrementCart(line.id)}
                        className="w-7 h-7 rounded-lg bg-[#F5EFE6] hover:bg-[#EAE0D1] flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => addToCart(line.id)}
                        className="w-7 h-7 rounded-lg bg-[#F5EFE6] hover:bg-[#EAE0D1] flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartLines.length > 0 && (
              <div className="px-6 py-5 border-t border-[#2B1B14]/12 bg-[#F5EFE6] space-y-4">
                <div className="flex items-center justify-between text-base font-semibold text-[#2B1B14]">
                  <span>Sous-total</span>
                  <span className="text-[#7C2434]">
                    {formatXaf(cartSubtotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={proceedToTakeawayOrder}
                  className="w-full py-3.5 rounded-full bg-[#7C2434] hover:bg-[#5E1825] text-[#FDFBF7] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Passer à la commande à emporter
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
