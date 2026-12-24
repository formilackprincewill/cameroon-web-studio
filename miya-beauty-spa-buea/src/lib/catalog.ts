export type ServiceCategory =
  | "Facials & Skincare"
  | "Massages"
  | "Full-Body Spa Packages"
  | "Nails"
  | "Waxing & Hair Care";

export interface SpaService {
  id: string;
  name: string;
  category: ServiceCategory;
  priceXaf: number;
  durationMinutes: number;
  durationLabel: string;
  description: string;
  highlights: string[];
  badge?: string;
}

export const SERVICE_CATEGORIES: readonly ("All" | ServiceCategory)[] = [
  "All",
  "Facials & Skincare",
  "Massages",
  "Full-Body Spa Packages",
  "Nails",
  "Waxing & Hair Care",
] as const;

export const BUSINESS_INFO = {
  name: "Miya Beauty Salon & Spa",
  shortName: "Miya",
  tagline: "Upscale Beauty Salon & Wellness Day Spa in the Heart of Molyko, Buea",
  address:
    "Main Street, Opposite NFC Bank (Same building as Ham's Lounge), Molyko, Buea, South West Region, Cameroon",
  shortAddress: "Main Street, Opposite NFC Bank · Molyko, Buea",
  landmarkBadge: "Molyko, Buea · Opposite NFC Bank",
  buildingNote: "Same building as Ham's Lounge",
  whatsappDisplay: "+237 6 82 32 63 06",
  whatsappDigits: "237682326306",
  whatsappUrl: "https://wa.me/237682326306",
  secondaryPhoneDisplay: "+237 6 71 20 49 34",
  secondaryPhoneHref: "tel:+237671204934",
  primaryPhoneHref: "tel:+237682326306",
  email: "miyabeautyspa@gmail.com",
  hours: {
    weekdays: "Monday – Saturday: 8:30 AM – 8:00 PM",
    sunday: "Sunday: 12:00 PM – 7:00 PM",
    note: "Advance booking recommended",
  },
  businessSlug: "miya-beauty-spa",
} as const;

export const SPA_SERVICES: SpaService[] = [
  // Facials & Targeted Skincare
  {
    id: "classic-botanical-glow-facial",
    name: "Classic Botanical Glow Facial",
    category: "Facials & Skincare",
    priceXaf: 15000,
    durationMinutes: 45,
    durationLabel: "45 min",
    description:
      "Gentle deep-pore cleansing, botanical enzyme exfoliation, soothing steam, and a calming hydration veil tailored to leave skin balanced and luminous.",
    highlights: ["Botanical cleanse & steam", "Custom hydration mask", "Lymphatic face massage"],
    badge: "Signature Entry",
  },
  {
    id: "deep-hydrating-luxury-facial",
    name: "Deep Hydrating Luxury Facial",
    category: "Facials & Skincare",
    priceXaf: 20000,
    durationMinutes: 60,
    durationLabel: "60 min",
    description:
      "Intensive moisture restoration combining hyaluronic infusion, jade gua sha sculpting, and restorative serums to revive tired, stressed complexions.",
    highlights: ["Jade gua sha sculpting", "Hyaluronic serum infusion", "Neck & shoulder release"],
    badge: "Most Popular",
  },
  {
    id: "vitamin-c-radiance-therapy",
    name: "Vitamin C & Radiance Therapy",
    category: "Facials & Skincare",
    priceXaf: 25000,
    durationMinutes: 60,
    durationLabel: "60 min",
    description:
      "Brightening antioxidant facial designed to even skin tone, refine texture, and restore a crisp, camera-ready glow with concentrated botanical Vitamin C.",
    highlights: ["Active Vitamin C complex", "Brightening peel polish", "SPF finishing ritual"],
  },

  // Body Massages
  {
    id: "aromatherapy-relaxation-massage",
    name: "Aromatherapy Relaxation Massage",
    category: "Massages",
    priceXaf: 15000,
    durationMinutes: 45,
    durationLabel: "45 min",
    description:
      "Slow, flowing full-body strokes using warm essential oil blends of eucalyptus, lavender, and sweet almond to melt away daily fatigue.",
    highlights: ["Custom essential oil blend", "Calming rhythmic strokes", "Warm towel finish"],
  },
  {
    id: "deep-tissue-tension-relief",
    name: "Deep Tissue Tension Relief",
    category: "Massages",
    priceXaf: 22000,
    durationMinutes: 60,
    durationLabel: "60 min",
    description:
      "Focused therapeutic bodywork targeting chronic shoulder, back, and neck knots with firm, deliberate pressure to restore mobility and ease.",
    highlights: ["Targeted trigger-point work", "Warm botanical balm", "Post-session stretching"],
    badge: "Therapist Pick",
  },
  {
    id: "warm-stone-botanical-oil-massage",
    name: "Warm Stone & Botanical Oil Massage",
    category: "Massages",
    priceXaf: 28000,
    durationMinutes: 75,
    durationLabel: "75 min",
    description:
      "Heated basalt stones glide effortlessly over nourished skin, delivering deep thermal relaxation that quietens the nervous system.",
    highlights: ["Smooth heated basalt stones", "Rich botanical body oil", "Extended 75-min ritual"],
  },

  // Full-Body Spa Packages
  {
    id: "miya-signature-glow-package",
    name: "Miya Signature Glow Package",
    category: "Full-Body Spa Packages",
    priceXaf: 35000,
    durationMinutes: 120,
    durationLabel: "120 min",
    description:
      "Our signature head-to-toe sanctuary ritual combining a full-body botanical scrub, soothing aromatherapy massage, and our Classic Botanical Glow Facial.",
    highlights: ["Facial + Massage + Full Scrub", "Herbal welcome infusion", "2-hour private suite"],
    badge: "Best Value",
  },
  {
    id: "royal-bridal-vip-wellness-retreat",
    name: "Royal Bridal & VIP Wellness Retreat",
    category: "Full-Body Spa Packages",
    priceXaf: 55000,
    durationMinutes: 180,
    durationLabel: "180 min",
    description:
      "An unhurried three-hour luxury escape crafted for brides, celebrants, and VIP guests — complete with radiance facial, warm stone massage, body polish, and hands & feet grooming.",
    highlights: ["3-hour private VIP suite", "Radiance facial & stone massage", "Spa manicure & pedicure"],
    badge: "VIP Retreat",
  },

  // Manicure & Pedicure
  {
    id: "spa-gel-manicure",
    name: "Spa Gel Manicure",
    category: "Nails",
    priceXaf: 8000,
    durationMinutes: 45,
    durationLabel: "45 min",
    description:
      "Precision cuticle care, nail shaping, hydrating hand massage, and high-gloss chip-resistant gel polish in timeless neutral or editorial shades.",
    highlights: ["Sterilized instruments", "Nourishing cuticle oil", "Long-wear gel finish"],
  },
  {
    id: "luxury-detox-spa-pedicure",
    name: "Luxury Detox Spa Pedicure",
    category: "Nails",
    priceXaf: 12000,
    durationMinutes: 55,
    durationLabel: "55 min",
    description:
      "Mineral foot soak, gentle callus refinement, aromatic sugar scrub, warm towel wrap, reflex-inspired foot massage, and flawless polish.",
    highlights: ["Botanical mineral soak", "Exfoliating foot scrub", "Warm towel wrap"],
  },
  {
    id: "complete-hands-feet-spa-combo",
    name: "Complete Hands & Feet Spa Combo",
    category: "Nails",
    priceXaf: 18000,
    durationMinutes: 90,
    durationLabel: "90 min",
    description:
      "The complete nail lounge experience pairing our Spa Gel Manicure and Luxury Detox Spa Pedicure in one serene appointment.",
    highlights: ["Gel manicure + detox pedicure", "Save 2,000 XAF bundle", "Complimentary tea service"],
    badge: "Lounge Favorite",
  },

  // Waxing & Hair Care
  {
    id: "smooth-botanical-waxing-session",
    name: "Smooth Botanical Waxing Session",
    category: "Waxing & Hair Care",
    priceXaf: 10000,
    durationMinutes: 35,
    durationLabel: "35 min",
    description:
      "Hygienic, low-irritation botanical wax treatment finished with cooling aloe and chamomile soothing lotion for silky, lasting smoothness.",
    highlights: ["Sensitive-skin botanical wax", "Single-use hygienic applicators", "Aloe post-care"],
  },
  {
    id: "silk-press-deep-conditioning",
    name: "Silk Press & Deep Conditioning Treatment",
    category: "Waxing & Hair Care",
    priceXaf: 15000,
    durationMinutes: 75,
    durationLabel: "75 min",
    description:
      "Steam-assisted deep moisture mask, heat-protected blowout, and weightless silk press engineered for mirror shine and natural movement.",
    highlights: ["Hydrating steam treatment", "Thermal protection serum", "Frizz-free silky finish"],
  },
  {
    id: "signature-hair-styling-color-care",
    name: "Signature Hair Styling & Color Care",
    category: "Waxing & Hair Care",
    priceXaf: 20000,
    durationMinutes: 90,
    durationLabel: "90 min",
    description:
      "Bespoke salon styling, glossing, or restorative color care performed with salon-grade bond-protecting formulas for vibrant, healthy strands.",
    highlights: ["Personalized consultation", "Bond-protecting care", "Editorial finish styling"],
  },
];

export const TIME_SLOTS = [
  { value: "09:00", label: "9:00 AM" },
  { value: "10:30", label: "10:30 AM" },
  { value: "12:00", label: "12:00 PM" },
  { value: "13:30", label: "1:30 PM" },
  { value: "15:00", label: "3:00 PM" },
  { value: "16:30", label: "4:30 PM" },
  { value: "18:00", label: "6:00 PM" },
] as const;

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-CM").format(amount)} XAF`;
}

export function findServiceByName(name: string): SpaService | undefined {
  return SPA_SERVICES.find(
    (s) => s.name.toLowerCase() === name.trim().toLowerCase()
  );
}

export function buildWhatsAppBookingUrl(params: {
  bookingCode: string;
  customerName: string;
  serviceName: string;
  priceXaf: number;
  appointmentDate: string;
  appointmentTime: string;
  notes?: string;
}): string {
  const lines = [
    `Hello Miya Beauty Salon & Spa, I just booked an appointment online!`,
    ``,
    `Booking Code: ${params.bookingCode}`,
    `Client: ${params.customerName}`,
    `Treatment: ${params.serviceName} (${formatXaf(params.priceXaf)})`,
    `Preferred Date: ${params.appointmentDate}`,
    `Preferred Time: ${params.appointmentTime}`,
  ];
  if (params.notes?.trim()) {
    lines.push(`Notes: ${params.notes.trim()}`);
  }
  lines.push(``, `Please confirm my slot. Thank you!`);
  return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}
