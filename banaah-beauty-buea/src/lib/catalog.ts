import type { ServiceOffering } from "@/lib/types";

export const BUSINESS_INFO = {
  name: "Banaah Beauty Lounge",
  shortName: "Banaah",
  tagline: "Modern Hair, Nails, Skin & Unisex Grooming in Molyko",
  businessSlug: "banaah-beauty",
  address: "Opposite Eta Palace Hotel, Main Road, Molyko, Buea, South West Region, Cameroon",
  shortAddress: "Opposite Eta Palace Hotel, Molyko, Buea",
  heroPill: "Opposite Eta Palace Hotel, Molyko, Buea · Open Till 9:00 PM",
  whatsappDisplay: "+237 6 55 75 24 59",
  whatsappDigits: "237655752459",
  whatsappUrl: "https://wa.me/237655752459",
  altPhoneDisplay: "+237 6 55 88 55 32",
  altPhoneHref: "tel:+237655885532",
  hoursSummary: "Tue–Sat 8:30 AM – 9:00 PM · Sun Afternoon – 9:00 PM · Mon Closed",
  hoursDetail: [
    { days: "Tuesday – Saturday", hours: "8:30 AM – 9:00 PM" },
    { days: "Sunday", hours: "Afternoon (1:00 PM) – 9:00 PM" },
    { days: "Monday", hours: "Closed (Deep Sanitization & Rest)" },
  ],
  sampleBookingCode: "BBL-2026-2801",
  demoAdminPin: "2370",
} as const;

export const SERVICES_CATALOG: ServiceOffering[] = [
  {
    id: "luxury-knotless-braids",
    name: "Luxury Knotless Braids & Extensions",
    shortName: "Luxury Knotless Braids",
    category: "Hair & Braiding",
    priceXaf: 15000,
    durationLabel: "2.5 – 3 hrs",
    description:
      "Tension-free, neat parted knotless braids crafted for lightweight comfort, natural movement, and long-lasting sheen.",
    highlights: [
      "Scalp-friendly tension-free parting",
      "Clean hot-water seal & mousse finish",
      "Complimentary edge styling",
    ],
    featured: true,
    badge: "Most Requested",
  },
  {
    id: "braids-gel-combo",
    name: "Luxury Knotless Braids & Gel Manicure Combo",
    shortName: "Braids & Gel Manicure Combo",
    category: "Signature Package",
    priceXaf: 22000,
    durationLabel: "3.5 hrs",
    description:
      "Our signature Molyko glow-up pairing flawless knotless braids with a glossy salon gel manicure in one seamless visit.",
    highlights: [
      "Full knotless braids styling",
      "Cuticle care + long-wear UV gel polish",
      "Save 3,000 XAF vs separate bookings",
    ],
    featured: true,
    badge: "Signature Combo",
  },
  {
    id: "acrylic-gel-nails",
    name: "Acrylic or Gel Nail Extensions & Nail Art",
    shortName: "Acrylic / Gel Nail Extensions",
    category: "Nail Studio",
    priceXaf: 10000,
    durationLabel: "75 – 90 min",
    description:
      "Precision sculpted acrylic or builder gel extensions finished with custom French tips, chrome, or minimalist nail art.",
    highlights: [
      "Custom almond, coffin, or square shaping",
      "High-gloss chip-resistant top coat",
      "Bespoke accent nail art included",
    ],
  },
  {
    id: "glow-facial",
    name: "Deep Cleansing Glow Facial & Skin Treatment",
    shortName: "Deep Cleansing Glow Facial",
    category: "Skin & Glow",
    priceXaf: 12000,
    durationLabel: "60 min",
    description:
      "Restorative multi-step facial combining warm steam, gentle extraction, botanical exfoliation, and hydrating glow serum.",
    highlights: [
      "Pore-refining steam & gentle exfoliation",
      "Nourishing mask for melanin-rich skin",
      "Lymphatic facial massage for instant radiance",
    ],
  },
  {
    id: "spa-pedicure",
    name: "Spa Pedicure & Foot Therapy",
    shortName: "Spa Pedicure & Foot Therapy",
    category: "Foot & Spa",
    priceXaf: 8000,
    durationLabel: "50 min",
    description:
      "Warm botanical foot soak, heel smoothing, cuticle renewal, tension-melting foot massage, and flawless polish finish.",
    highlights: [
      "Aromatic warm mineral soak",
      "Callus buffing & moisturizing foot mask",
      "Classic or high-shine polish finish",
    ],
  },
  {
    id: "unisex-executive-haircut",
    name: "Unisex Executive Haircut & Grooming",
    shortName: "Unisex Executive Haircut",
    category: "Unisex Grooming",
    priceXaf: 5000,
    durationLabel: "40 min",
    description:
      "Sharp fades, tapered cuts, beard sculpting, and clean line-ups tailored for men, women, and kids in a relaxed lounge.",
    highlights: [
      "Precision clipper & scissor work",
      "Hot towel finish & soothing balm",
      "Ideal for executives, students & kids",
    ],
  },
];

export const APPOINTMENT_TIME_SLOTS = [
  "08:30",
  "09:30",
  "10:30",
  "11:30",
  "13:00",
  "14:30",
  "16:00",
  "17:30",
  "19:00",
  "20:00",
] as const;

export const BEAUTY_PILLARS = [
  {
    eyebrow: "01 · One-Stop Lounge",
    title: "Hair, Nails, Skin & Grooming Under One Roof",
    description:
      "Skip hopping across Molyko. Enjoy braiding, nail artistry, restorative facials, pedicures, and unisex cuts in one serene space.",
  },
  {
    eyebrow: "02 · Family-Friendly Warmth",
    title: "Welcoming for Women, Men & Kids",
    description:
      "From UB students and Buea professionals to weekend family self-care sessions, every guest receives attentive, unhurried care.",
  },
  {
    eyebrow: "03 · Open Late Till 9:00 PM",
    title: "After-Work & Evening Appointments",
    description:
      "Conveniently located right opposite Eta Palace Hotel on the Main Road with flexible evening slots Tuesday through Sunday.",
  },
  {
    eyebrow: "04 · Hygiene & Craftsmanship",
    title: "Sanitized Tools & Salon-Grade Products",
    description:
      "Every comb, clipper, and nail instrument is sterilized between guests, paired with trusted products formulated for tropical skin and textured hair.",
  },
] as const;

export function findServiceById(id: string): ServiceOffering | undefined {
  return SERVICES_CATALOG.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-US").format(Math.round(amount))} XAF`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export function formatTimeDisplay(time24: string): string {
  const [hourStr, minStr] = time24.split(":");
  const hour = Number(hourStr);
  if (Number.isNaN(hour)) return time24;
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minStr ?? "00"} ${period}`;
}
