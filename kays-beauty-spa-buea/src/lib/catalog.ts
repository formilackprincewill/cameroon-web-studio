export const BUSINESS_SLUG = "kays-beauty-spa";
export const BUSINESS_NAME = "Kays Beauty Spa";
export const BUSINESS_LOCATION =
  "Checkpoint Molyko, Buea, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 82 13 11 37";
export const BUSINESS_WHATSAPP_NUMBER = "237682131137";
export const SAMPLE_TRACKING_CODE = "KBS-2026-4301";

export type SpaCategoryId = "facials" | "massages" | "nails_hair" | "bridal_vip";

export interface SpaService {
  id: string;
  category: SpaCategoryId;
  name: string;
  duration: string;
  priceXaf: number;
  description: string;
  highlight?: string;
}

export interface SpaCategoryMeta {
  id: SpaCategoryId;
  label: string;
  shortLabel: string;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const SPA_CATEGORIES: SpaCategoryMeta[] = [
  {
    id: "facials",
    label: "Glow Facials & Skincare",
    shortLabel: "Glow Facials",
    eyebrow: "Botanical Clinical Skincare",
    headline: "Luminous, Glass-Skin Radiance",
    description:
      "Tailored corrective and deeply hydrating facial rituals using gentle botanicals, ultrasonic infusion, and rose-quartz lymphatic sculpting.",
    image: "/images/facial.jpg",
    imageAlt: "Serene luxury facial treatment at Kays Beauty Spa in Buea",
  },
  {
    id: "massages",
    label: "Massages & Body Rituals",
    shortLabel: "Massages & Body",
    eyebrow: "Restorative Touch & Aromatherapy",
    headline: "Melt Away Tension in Quiet Luxury",
    description:
      "Warm organic shea butter, volcanic basalt stones, and bespoke essential oil blends crafted to restore deep calm in the heart of Molyko.",
    image: "/images/lounge.jpg",
    imageAlt: "Tranquil massage and wellness lounge at Kays Beauty Spa",
  },
  {
    id: "nails_hair",
    label: "Nails & Hair Lounge",
    shortLabel: "Nails & Hair",
    eyebrow: "Editorial Beauty Finishing",
    headline: "Polished Elegance From Crown to Fingertips",
    description:
      "Immaculate BIAB and gel artistry, rose-petal spa pedicures, botanical silk presses, and flawless lace installations in our sunlit lounge.",
    image: "/images/lounge.jpg",
    imageAlt: "Luxury manicure, pedicure and hair lounge at Kays Beauty Spa",
  },
  {
    id: "bridal_vip",
    label: "Bridal & VIP Spa Packages",
    shortLabel: "Bridal & VIP",
    eyebrow: "Curated Celebrations & Suites",
    headline: "Unforgettable Bridal & Private Retreats",
    description:
      "Full-suite pampering for brides, bridal entourages, anniversaries, and VIP self-care days with herbal infusions and dedicated specialists.",
    image: "/images/hero.jpg",
    imageAlt: "VIP bridal spa sanctuary at Kays Beauty Spa Checkpoint Molyko",
  },
];

export const SPA_SERVICES: SpaService[] = [
  // Glow Facials & Skincare
  {
    id: "facial-rose-quartz",
    category: "facials",
    name: "Rose-Quartz Radiance Glow Facial",
    duration: "60 min",
    priceXaf: 18000,
    description:
      "Double botanical cleanse, gentle enzyme exfoliation, rose-quartz gua sha sculpting, and deeply hydrating hyaluronic serum mask.",
    highlight: "Signature",
  },
  {
    id: "facial-deep-pore",
    category: "facials",
    name: "Deep Pore Clarifying & Steam Facial",
    duration: "60 min",
    priceXaf: 15000,
    description:
      "Herbal facial steam, gentle ultrasonic extractions, kaolin detoxifying clay, and soothing chamomile mist for balanced, clear skin.",
  },
  {
    id: "facial-vitamin-c",
    category: "facials",
    name: "Vitamin C & Botanical Brightening Ritual",
    duration: "75 min",
    priceXaf: 22000,
    description:
      "Targeted hyperpigmentation care combining stabilized vitamin C, niacinamide infusion, and LED glow therapy for even luminosity.",
    highlight: "Most Booked",
  },
  {
    id: "facial-dermaplaning",
    category: "facials",
    name: "Dermaplaning & Glass-Skin Infusion",
    duration: "75 min",
    priceXaf: 25000,
    description:
      "Precision exfoliation for velvety-smooth texture followed by peptide ampoule infusion and cooling cryo-globe massage.",
  },
  {
    id: "facial-gentlemen",
    category: "facials",
    name: "Gentlemen's Purifying & Ingrown Relief Facial",
    duration: "55 min",
    priceXaf: 16000,
    description:
      "Calming deep-cleanse ritual designed to relieve razor irritation, decongest pores, and restore matte hydration.",
  },

  // Massages & Body Rituals
  {
    id: "massage-swedish",
    category: "massages",
    name: "Aromatherapy Swedish Relaxation Massage",
    duration: "60 min",
    priceXaf: 20000,
    description:
      "Long, flowing strokes with warm lavender and neroli oils to quiet the nervous system and ease everyday fatigue.",
    highlight: "Signature",
  },
  {
    id: "massage-deep-tissue",
    category: "massages",
    name: "Deep Tissue Mount Buea Recovery Massage",
    duration: "75 min",
    priceXaf: 25000,
    description:
      "Focused myofascial release targeting shoulders, lower back, and neck knots with eucalyptus and warming ginger balm.",
    highlight: "Most Booked",
  },
  {
    id: "massage-hot-stone",
    category: "massages",
    name: "Volcanic Hot Stone & Warm Shea Ritual",
    duration: "90 min",
    priceXaf: 28000,
    description:
      "Heated basalt stones paired with whipped Cameroonian shea butter to melt deep muscular tension from head to toe.",
  },
  {
    id: "body-hammam-polish",
    category: "massages",
    name: "Moroccan Hammam & Raw Honey Body Polish",
    duration: "70 min",
    priceXaf: 22000,
    description:
      "Full-body aromatic steam, black soap exfoliation with kessa glove, and velvety honey-almond body butter veil.",
  },
  {
    id: "massage-couples",
    category: "massages",
    name: "Couples Tranquility Private Suite (For Two)",
    duration: "75 min",
    priceXaf: 48000,
    description:
      "Side-by-side aromatherapy massages in our candlelit suite, complete with chilled hibiscus-rose tea and fresh fruit.",
  },

  // Nails & Hair Lounge
  {
    id: "nails-gel-manicure",
    category: "nails_hair",
    name: "Luxury Gel Manicure & Cuticle Spa",
    duration: "50 min",
    priceXaf: 10000,
    description:
      "Russian cuticle detailing, rosewater hand scrub, nourishing oil massage, and high-gloss gel polish finish.",
  },
  {
    id: "nails-rose-pedicure",
    category: "nails_hair",
    name: "Botanical Rose-Petal Spa Pedicure",
    duration: "60 min",
    priceXaf: 12000,
    description:
      "Warm mineral soak with dried rose petals, gentle callus smoothing, clay foot mask, extended reflexology massage, and polish.",
    highlight: "Client Favorite",
  },
  {
    id: "nails-biab-sculpt",
    category: "nails_hair",
    name: "BIAB / Sculpted Acrylic Nail Set",
    duration: "90 min",
    priceXaf: 18000,
    description:
      "Strength-building builder gel or bespoke sculpted extensions finished in timeless French, sheer blush, or editorial chrome.",
  },
  {
    id: "hair-silk-press",
    category: "nails_hair",
    name: "Botanical Steam & Luxury Silk Press",
    duration: "90 min",
    priceXaf: 16000,
    description:
      "Detox scalp ritual, deep moisture steam treatment, heat-protected blowout, and feather-light mirror-shine press.",
  },
  {
    id: "hair-frontal-glam",
    category: "nails_hair",
    name: "Signature Frontal Install & Luxury Styling",
    duration: "120 min",
    priceXaf: 25000,
    description:
      "Seamless hairline melt, protective braid foundation, and custom waves, sleek bob, or editorial updo styling.",
    highlight: "Signature",
  },

  // Bridal & VIP Spa Packages
  {
    id: "vip-half-day",
    category: "bridal_vip",
    name: "Kays Signature Half-Day Sanctuary",
    duration: "3 hrs",
    priceXaf: 45000,
    description:
      "Includes our 60-min Aromatherapy Massage, Rose-Quartz Glow Facial, Botanical Pedicure, and complimentary herbal tea service.",
    highlight: "Best Value",
  },
  {
    id: "vip-radiant-bride",
    category: "bridal_vip",
    name: "The Radiant Bride Complete Prep",
    duration: "4.5 hrs",
    priceXaf: 85000,
    description:
      "Full-body honey glow polish, Vitamin C brightening facial, BIAB manicure & rose pedicure, plus bridal skin & hair prep consultation.",
    highlight: "Bridal Choice",
  },
  {
    id: "vip-bridal-entourage",
    category: "bridal_vip",
    name: "Bridal Party Glam & Private Spa Suite (Up to 4)",
    duration: "4 hrs",
    priceXaf: 150000,
    description:
      "Private lounge access for bride and bridesmaids with express glow facials, luxury gel manis/pedis, sparkling mocktails, and curated music.",
  },
  {
    id: "vip-mother-daughter",
    category: "bridal_vip",
    name: "Mother-Daughter Wellness Escape (For Two)",
    duration: "2.5 hrs",
    priceXaf: 65000,
    description:
      "Two Rose-Quartz Glow Facials, two Botanical Spa Pedicures, and warm organic tea & pastries in our serene lounge.",
  },
];

export const APPOINTMENT_TIME_SLOTS = [
  "09:00",
  "10:30",
  "12:00",
  "13:30",
  "15:00",
  "16:30",
  "18:00",
];

export function getServiceById(id: string): SpaService | undefined {
  return SPA_SERVICES.find((service) => service.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-US").format(Math.round(amount))} XAF`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `KBS-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}
