export type Language = "en" | "fr";
export type Currency = "XAF" | "EUR";

export type GuestOrigin =
  | "Cameroon"
  | "Diaspora / International"
  | "NGO / Corporate";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "checked_in"
  | "completed"
  | "cancelled";

export type InquiryStatus = "new" | "replied" | "resolved";

export const BUSINESS_SLUG = "rovie-estates" as const;
export const EUR_TO_XAF_RATE = 655.957;

export const BUSINESS_CONTACT = {
  brandName: "Rovie Estates",
  legalSubtitle: "Rovie Estate Apart Hotel",
  rating: "4.3",
  address:
    "5050 Rovie Street, Behind Molyko Police Station (near CUIB), Molyko, Buea, South West Region, Cameroon",
  addressShort:
    "5050 Rovie Street, Behind Molyko Police Station · Mount Cameroon Views",
  whatsappDigits: "237677136330",
  whatsappDisplay: "+237 6 77 13 63 30",
  whatsappUrl: "https://wa.me/237677136330",
  secondaryPhoneDisplay: "+237 6 79 40 12 63",
  secondaryPhoneTel: "+237679401263",
  email: "changmonjah@yahoo.fr",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Rovie+Estate+Apart+Hotel+5050+Rovie+Street+Molyko+Buea+Cameroon",
} as const;

export interface ApartmentTier {
  id: string;
  name: string;
  nameFr: string;
  taglineEn: string;
  taglineFr: string;
  descriptionEn: string;
  descriptionFr: string;
  nightlyRateXaf: number;
  maxGuests: number;
  bedroomsEn: string;
  bedroomsFr: string;
  areaSqm: number;
  image: string;
  imageAltEn: string;
  imageAltFr: string;
  featuredBadgeEn?: string;
  featuredBadgeFr?: string;
  highlightsEn: string[];
  highlightsFr: string[];
}

export const APARTMENT_TIERS: readonly ApartmentTier[] = [
  {
    id: "executive-studio",
    name: "Executive Furnished Studio",
    nameFr: "Studio Exécutif Meublé",
    taglineEn: "Refined solo & couple sanctuary with dedicated desk",
    taglineFr: "Sanctuaire raffiné pour solo ou couple avec bureau dédié",
    descriptionEn:
      "Thoughtfully appointed studio residence combining warm walnut cabinetry, a well-equipped kitchenette, Smart TV, air conditioning, high-speed Wi-Fi, and a quiet executive workspace.",
    descriptionFr:
      "Résidence studio aménagée avec soin : boiseries chaleureuses, kitchenette équipée, Smart TV, climatisation, Wi-Fi haut débit et espace de travail calme.",
    nightlyRateXaf: 35000,
    maxGuests: 2,
    bedroomsEn: "Open-Plan Studio",
    bedroomsFr: "Studio Ouvert",
    areaSqm: 38,
    image: "/images/apartment-bedroom.jpg",
    imageAltEn: "Executive Furnished Studio bedroom at Rovie Estates Buea",
    imageAltFr: "Chambre du Studio Exécutif Meublé à Rovie Estates Buea",
    highlightsEn: [
      "Equipped Kitchenette",
      "Smart TV & Fast Wi-Fi",
      "Executive Workspace",
      "Climate Control AC",
    ],
    highlightsFr: [
      "Kitchenette équipée",
      "Smart TV & Wi-Fi rapide",
      "Espace bureau exécutif",
      "Climatisation",
    ],
  },
  {
    id: "one-bedroom",
    name: "1-Bedroom Serviced Apartment",
    nameFr: "Appartement 1 Chambre Tout Équipé",
    taglineEn: "Home-away-from-home living with full kitchen & washer",
    taglineFr: "Confort comme à la maison avec cuisine complète et lave-linge",
    descriptionEn:
      "A generous private bedroom paired with a separate living lounge, a full modern kitchen with stone island, in-unit washing machine, and Smart TV—ideal for week-long business or diaspora trips.",
    descriptionFr:
      "Chambre privée spacieuse avec salon séparé, cuisine moderne entièrement équipée, machine à laver privative et Smart TV — idéal pour séjours professionnels ou diaspora.",
    nightlyRateXaf: 50000,
    maxGuests: 3,
    bedroomsEn: "1 Bedroom · Lounge",
    bedroomsFr: "1 Chambre · Salon",
    areaSqm: 62,
    image: "/images/equipped-kitchen.jpg",
    imageAltEn: "Modern equipped kitchen in 1-Bedroom Serviced Apartment",
    imageAltFr: "Cuisine moderne équipée de l'Appartement 1 Chambre",
    featuredBadgeEn: "Most Popular",
    featuredBadgeFr: "Le Plus Demandé",
    highlightsEn: [
      "Full Modern Kitchen",
      "In-Unit Washing Machine",
      "Separate Living Lounge",
      "Smart TV & High-Speed Wi-Fi",
    ],
    highlightsFr: [
      "Cuisine complète moderne",
      "Machine à laver intégrée",
      "Salon indépendant",
      "Smart TV & Wi-Fi haut débit",
    ],
  },
  {
    id: "two-bedroom-mountain",
    name: "2-Bedroom Mount Cameroon Executive Apartment",
    nameFr: "Appartement Exécutif 2 Chambres Vue Mont Cameroun",
    taglineEn: "Panoramic highland balcony & expansive dining lounge",
    taglineFr: "Balcon panoramique sur les hauteurs et vaste salon-salle à manger",
    descriptionEn:
      "Wake to crisp Buea highland light and lush Mount Cameroon views from your private balcony. Features two serene bedrooms, full kitchen, in-unit washer, and generous entertaining space.",
    descriptionFr:
      "Réveillez-vous face à la lumière fraîche de Buea et aux vues verdoyantes sur le Mont Cameroun depuis votre balcon privé. Deux chambres calmes, cuisine complète et lave-linge.",
    nightlyRateXaf: 75000,
    maxGuests: 5,
    bedroomsEn: "2 Bedrooms · Balcony",
    bedroomsFr: "2 Chambres · Balcon",
    areaSqm: 96,
    image: "/images/mountain-balcony.jpg",
    imageAltEn: "2-Bedroom apartment opening onto lush Mount Cameroon views",
    imageAltFr: "Appartement 2 chambres ouvrant sur la vue du Mont Cameroun",
    featuredBadgeEn: "Mount Cameroon Views",
    featuredBadgeFr: "Vue Mont Cameroun",
    highlightsEn: [
      "Panoramic Mountain Balcony",
      "Full Kitchen & Washer",
      "Spacious Dining & Lounge",
      "Ideal for Families & Teams",
    ],
    highlightsFr: [
      "Balcon panoramique montagne",
      "Cuisine complète & lave-linge",
      "Grand salon & salle à manger",
      "Idéal familles & missions",
    ],
  },
  {
    id: "three-bedroom-diplomatic",
    name: "3-Bedroom Diplomatic & Family Residence",
    nameFr: "Résidence Diplomatique & Familiale 3 Chambres",
    taglineEn: "Flagship residence for diaspora reunions & NGO delegations",
    taglineFr: "Résidence phare pour familles de la diaspora et délégations ONG",
    descriptionEn:
      "Our flagship architectural apartment offering three full bedrooms, an expansive sunlit salon, chef-ready kitchen, laundry facilities, and direct access to rooftop terrace, pool, gym, and 24h concierge.",
    descriptionFr:
      "Notre résidence phare offrant trois grandes chambres, un vaste salon lumineux, cuisine équipée, buanderie privative et accès direct à la terrasse rooftop, piscine, salle de sport et conciergerie 24h/24.",
    nightlyRateXaf: 105000,
    maxGuests: 8,
    bedroomsEn: "3 Bedrooms · Grand Salon",
    bedroomsFr: "3 Chambres · Grand Salon",
    areaSqm: 142,
    image: "/images/hero-apartments.jpg",
    imageAltEn: "Expansive living salon of the 3-Bedroom Diplomatic Residence",
    imageAltFr: "Vaste salon de la Résidence Diplomatique 3 Chambres",
    featuredBadgeEn: "Flagship Residence",
    featuredBadgeFr: "Résidence Phare",
    highlightsEn: [
      "Sleeps up to 8 Guests",
      "Grand Architectural Living Room",
      "Full Kitchen & Laundry",
      "NGO & Diaspora Preferred",
    ],
    highlightsFr: [
      "Jusqu'à 8 personnes",
      "Grand salon architectural",
      "Cuisine complète & buanderie",
      "Préféré des ONG & Diaspora",
    ],
  },
] as const;

export const APARTMENT_NAMES = APARTMENT_TIERS.map((t) => t.name) as [
  string,
  ...string[],
];

export const GUEST_ORIGINS: readonly GuestOrigin[] = [
  "Cameroon",
  "Diaspora / International",
  "NGO / Corporate",
] as const;

export function getApartmentByName(name: string): ApartmentTier | undefined {
  return APARTMENT_TIERS.find((tier) => tier.name === name);
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 0;
  }
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function getExtendedStayDiscountPct(nights: number): number {
  if (nights >= 21) return 20;
  if (nights >= 7) return 10;
  return 0;
}

export interface StayPricingBreakdown {
  apartment: ApartmentTier;
  nights: number;
  nightlyRateXaf: number;
  subtotalXaf: number;
  discountPct: number;
  discountAmountXaf: number;
  totalXaf: number;
  totalEur: number;
}

export function calculateStayPricing(
  apartmentName: string,
  checkIn: string,
  checkOut: string
): StayPricingBreakdown | null {
  const apartment = getApartmentByName(apartmentName);
  if (!apartment) return null;

  const nights = calculateNights(checkIn, checkOut);
  if (nights < 1) return null;

  const nightlyRateXaf = apartment.nightlyRateXaf;
  const subtotalXaf = nightlyRateXaf * nights;
  const discountPct = getExtendedStayDiscountPct(nights);
  const discountAmountXaf = Math.round((subtotalXaf * discountPct) / 100);
  const totalXaf = subtotalXaf - discountAmountXaf;
  const totalEur = xafToEur(totalXaf);

  return {
    apartment,
    nights,
    nightlyRateXaf,
    subtotalXaf,
    discountPct,
    discountAmountXaf,
    totalXaf,
    totalEur,
  };
}

export function xafToEur(amountXaf: number): number {
  return Math.round((amountXaf / EUR_TO_XAF_RATE) * 100) / 100;
}

export function formatXaf(amountXaf: number, lang: Language = "en"): string {
  const locale = lang === "fr" ? "fr-FR" : "en-US";
  return `${Math.round(amountXaf).toLocaleString(locale)} XAF`;
}

export function formatEur(amountXaf: number, lang: Language = "en"): string {
  const eur = xafToEur(amountXaf);
  const rounded = Math.round(eur);
  const locale = lang === "fr" ? "fr-FR" : "en-US";
  if (lang === "fr") {
    return `${rounded.toLocaleString(locale)} €`;
  }
  return `€${rounded.toLocaleString(locale)}`;
}

export function formatMoney(
  amountXaf: number,
  currency: Currency,
  lang: Language = "en"
): string {
  return currency === "EUR"
    ? formatEur(amountXaf, lang)
    : formatXaf(amountXaf, lang);
}

export function formatSecondaryMoney(
  amountXaf: number,
  currency: Currency,
  lang: Language = "en"
): string {
  return currency === "EUR"
    ? formatXaf(amountXaf, lang)
    : `≈ ${formatEur(amountXaf, lang)}`;
}

export function buildBookingWhatsAppUrl(params: {
  bookingCode: string;
  guestName: string;
  apartmentType: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  totalXaf: number;
  discountPct: number;
  spaOrGymAddon: boolean;
  guestOrigin: string;
  lang: Language;
}): string {
  const totalFormatted = `${formatXaf(params.totalXaf, params.lang)} (${formatEur(params.totalXaf, params.lang)})`;
  const lines =
    params.lang === "fr"
      ? [
          `Bonjour Rovie Estates Buea,`,
          `Je souhaite confirmer ma réservation directe :`,
          `• Code : ${params.bookingCode}`,
          `• Client : ${params.guestName} (${params.guestOrigin})`,
          `• Résidence : ${params.apartmentType}`,
          `• Séjour : ${params.checkIn} au ${params.checkOut} (${params.nights} nuits, ${params.guests} pers.)`,
          params.discountPct > 0
            ? `• Remise long séjour : -${params.discountPct}%`
            : null,
          params.spaOrGymAddon
            ? `• Option demandée : Forfait Spa / Salle de Sport`
            : null,
          `• Total estimé : ${totalFormatted}`,
          `Merci !`,
        ]
      : [
          `Hello Rovie Estates Buea,`,
          `I would like to confirm my direct reservation:`,
          `• Booking Code: ${params.bookingCode}`,
          `• Guest: ${params.guestName} (${params.guestOrigin})`,
          `• Residence: ${params.apartmentType}`,
          `• Stay: ${params.checkIn} to ${params.checkOut} (${params.nights} nights, ${params.guests} guests)`,
          params.discountPct > 0
            ? `• Extended-Stay Savings: -${params.discountPct}%`
            : null,
          params.spaOrGymAddon
            ? `• Add-on Requested: Spa & Wellness / Gym Package`
            : null,
          `• Total Direct Rate: ${totalFormatted}`,
          `Thank you!`,
        ];

  const text = lines.filter(Boolean).join("\n");
  return `${BUSINESS_CONTACT.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
