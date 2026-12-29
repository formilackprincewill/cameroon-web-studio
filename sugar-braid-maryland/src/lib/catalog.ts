export const BUSINESS_SLUG = "sugar-braid-md";
export const BUSINESS_NAME = "Sugar Braid";
export const BUSINESS_EMAIL = "sugarbraid@gmail.com";
export const SAMPLE_BOOKING_CODE = "SGB-2026-6201";

export type StudioLocationId = "silver-spring" | "bowie";

export interface StudioLocation {
  id: StudioLocationId;
  name: string;
  shortName: string;
  neighborhood: string;
  address: string;
  cityStateZip: string;
  phoneDisplay: string;
  phoneHref: string;
  hours: string;
  sundayHours: string;
  vibeNote: string;
  parkingNote: string;
  highlights: string[];
}

export const STUDIO_LOCATIONS: StudioLocation[] = [
  {
    id: "silver-spring",
    name: "Sugar Braid — Silver Spring",
    shortName: "Silver Spring",
    neighborhood: "Downtown Silver Spring, MD",
    address: "8241 Georgia Avenue, Suite 125",
    cityStateZip: "Silver Spring, MD 20910",
    phoneDisplay: "+1 (240) 381-1172",
    phoneHref: "tel:+12403811172",
    hours: "Mon – Sat: 8:30 AM – 7:30 PM",
    sundayHours: "Sun: 10:00 AM – 5:30 PM",
    vibeNote:
      "Our flagship Georgia Avenue sanctuary minutes from the Silver Spring Metro — sunlit stations, plush seating, and serene tension-free braiding.",
    parkingNote:
      "Public garage & metered street parking directly along Georgia Ave & Bonifant St.",
    highlights: [
      "Flagship 8-Chair Editorial Studio",
      "5 Min Walk from Silver Spring Metro",
      "Complimentary Espresso & Herbal Tea Bar",
    ],
  },
  {
    id: "bowie",
    name: "Sugar Braid — Bowie",
    shortName: "Bowie",
    neighborhood: "Bowie / Prince George's County, MD",
    address: "Bowie Studio Lounge",
    cityStateZip: "Bowie, MD 20715",
    phoneDisplay: "+1 (301) 768-9906",
    phoneHref: "tel:+13017689906",
    hours: "Mon – Sat: 8:30 AM – 7:00 PM",
    sundayHours: "Sun: By Appointment",
    vibeNote:
      "Our intimate Prince George's County retreat crafted for effortless weekend appointments, bridal parties, and peaceful family braiding sessions.",
    parkingNote:
      "Complimentary private surface parking right outside the studio entrance.",
    highlights: [
      "Private Luxury Suite Experience",
      "Easy Route 50 & Bowie Town Center Access",
      "Dedicated Kids & Bridal Party Seating",
    ],
  },
];

export type ServiceCategoryId =
  | "knotless-boho"
  | "stitch-cornrows"
  | "twists"
  | "kids-care";

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "knotless-boho",
    label: "Knotless & Boho Braids",
    shortLabel: "Knotless & Boho",
    subtitle:
      "Weightless, scalp-protecting feed-in knotless braids and cascading human-hair bohemian curls.",
  },
  {
    id: "stitch-cornrows",
    label: "Stitch Braids & Cornrows",
    shortLabel: "Stitch & Cornrows",
    subtitle:
      "Razor-crisp parting, sculpted feed-in stitch braids, tribal fulani patterns, and sleek lemonade braids.",
  },
  {
    id: "twists",
    label: "Passion & Senegalese Twists",
    shortLabel: "Twists & Locs",
    subtitle:
      "Silky Senegalese rope twists, bouncy water-wave passion twists, and soft butterfly loc styling.",
  },
  {
    id: "kids-care",
    label: "Kids Braids & Add-On Hair Care",
    shortLabel: "Kids & Care",
    subtitle:
      "Gentle, tear-free kids braiding alongside botanical scalp detox, silk blowouts, and braid takedown.",
  },
];

export interface BraidingService {
  id: string;
  categoryId: ServiceCategoryId;
  name: string;
  priceUsd: number;
  duration: string;
  hairIncluded: boolean;
  badge?: string;
  description: string;
}

export const BRAIDING_SERVICES: BraidingService[] = [
  // Knotless & Boho Braids
  {
    id: "medium-knotless-midback",
    categoryId: "knotless-boho",
    name: "Medium Knotless Braids (Mid-Back)",
    priceUsd: 240,
    duration: "4.5 hrs",
    hairIncluded: true,
    badge: "Most Popular",
    description:
      "Seamless, tension-free knotless braids with crisp brick-lay parting and featherlight movement. Pre-stretched hair included (1, 1B, 2, 4).",
  },
  {
    id: "boho-knotless-human-hair",
    categoryId: "knotless-boho",
    name: "Boho Knotless Braids (Human Hair Curls)",
    priceUsd: 310,
    duration: "5.5 hrs",
    hairIncluded: true,
    badge: "Signature",
    description:
      "Our viral DMV bohemian knotless look finished with lush 100% raw deep-wave human hair curls tucked throughout for effortless volume.",
  },
  {
    id: "small-knotless-waist",
    categoryId: "knotless-boho",
    name: "Small Knotless Braids (Waist Length)",
    priceUsd: 330,
    duration: "6.5 hrs",
    hairIncluded: true,
    description:
      "Ultra-refined small knotless braids designed for 6–8 weeks of versatile styling, high ponytails, and zero root tension.",
  },
  {
    id: "large-jumbo-knotless",
    categoryId: "knotless-boho",
    name: "Large Knotless Braids (Mid-Back)",
    priceUsd: 195,
    duration: "3 hrs",
    hairIncluded: true,
    description:
      "Chic, bold knotless parts with quick install time and a glossy mousse finish — ideal for vacation getaways.",
  },

  // Stitch Braids & Cornrows
  {
    id: "stitch-braids-6-8",
    categoryId: "stitch-cornrows",
    name: "Sculpted Stitch Braids (6–8 Braids)",
    priceUsd: 145,
    duration: "2 hrs",
    hairIncluded: true,
    badge: "Express Chic",
    description:
      "Precision horizontal stitch lines with clean, sculpted feed-in tails and flake-free botanical edge control.",
  },
  {
    id: "fulani-tribal-braids",
    categoryId: "stitch-cornrows",
    name: "Fulani / Tribal Half-Up Braids",
    priceUsd: 245,
    duration: "4.5 hrs",
    hairIncluded: true,
    badge: "Studio Favorite",
    description:
      "Artisanal cornrow crown paired with knotless braids in the back — optional boho curls or gold cuffs available.",
  },
  {
    id: "lemonade-side-braids",
    categoryId: "stitch-cornrows",
    name: "Sleek Lemonade Feed-In Braids",
    priceUsd: 190,
    duration: "3.5 hrs",
    hairIncluded: true,
    description:
      "Side-swept micro-to-medium feed-in cornrows draping effortlessly over the shoulder with a luminous satin sheen.",
  },
  {
    id: "mens-classic-cornrows",
    categoryId: "stitch-cornrows",
    name: "Classic Straight-Back Cornrows",
    priceUsd: 95,
    duration: "1.5 hrs",
    hairIncluded: false,
    description:
      "Clean, even straight-back or geometric cornrows on natural hair finished with soothing tea-tree scalp oil.",
  },

  // Passion & Senegalese Twists
  {
    id: "senegalese-rope-twists",
    categoryId: "twists",
    name: "Medium Senegalese Rope Twists",
    priceUsd: 245,
    duration: "4.5 hrs",
    hairIncluded: true,
    badge: "Timeless",
    description:
      "Silky, uniform two-strand Kanekalon rope twists with dipped satin ends and a weightless, frizz-free finish.",
  },
  {
    id: "boho-passion-twists",
    categoryId: "twists",
    name: "Bohemian Passion Twists",
    priceUsd: 235,
    duration: "4 hrs",
    hairIncluded: true,
    badge: "Most Requested",
    description:
      "Soft, springy water-wave passion twists with natural texture, romantic bounce, and gentle tension around the hairline.",
  },
  {
    id: "soft-butterfly-locs",
    categoryId: "twists",
    name: "Distressed Soft & Butterfly Locs",
    priceUsd: 275,
    duration: "5 hrs",
    hairIncluded: true,
    description:
      "Textured, lightweight faux locs wrapped by hand for an organic, lived-in editorial silhouette.",
  },
  {
    id: "loc-retwist-style",
    categoryId: "twists",
    name: "Loc Detox, Retwist & Signature Style",
    priceUsd: 135,
    duration: "2 hrs",
    hairIncluded: false,
    description:
      "Clarifying herbal cleanse, precision palm-roll retwist, and your choice of two-strand twists, barrels, or petals.",
  },

  // Kids Braids & Add-On Hair Care
  {
    id: "kids-knotless-braids",
    categoryId: "kids-care",
    name: "Kids Medium Knotless Braids (Ages 5–12)",
    priceUsd: 155,
    duration: "3 hrs",
    hairIncluded: true,
    badge: "Gentle Care",
    description:
      "Patient, tender-headed-friendly knotless braids with fun bead or curl accents and zero pulling on delicate edges.",
  },
  {
    id: "kids-beaded-cornrows",
    categoryId: "kids-care",
    name: "Kids Natural Cornrows with Beads",
    priceUsd: 110,
    duration: "2 hrs",
    hairIncluded: false,
    description:
      "Adorable heart, zigzag, or criss-cross natural cornrows styled with lightweight beads and nourishing shea butter.",
  },
  {
    id: "wash-blowout-scalp-spa",
    categoryId: "kids-care",
    name: "Luxury Wash, Steam & Silk Blowout Prep",
    priceUsd: 65,
    duration: "1 hr",
    hairIncluded: false,
    description:
      "Clarifying shampoo, deep hydration steam mask, botanical scalp massage, and tension-stretched blowout prior to braiding.",
  },
  {
    id: "gentle-braid-takedown",
    categoryId: "kids-care",
    name: "Gentle Braid Takedown & Detangle Spa",
    priceUsd: 85,
    duration: "1.5 hrs",
    hairIncluded: false,
    description:
      "Careful unraveling of previous braids, oil-infused finger detangling, and a moisturizing wash to restore hair elasticity.",
  },
];

export interface LengthUpgradeOption {
  id: string;
  label: string;
  addUsd: number;
}

export const LENGTH_UPGRADES: LengthUpgradeOption[] = [
  { id: "standard", label: "Standard Length (Included)", addUsd: 0 },
  { id: "waist-length", label: "Waist Length Upgrade (+$35)", addUsd: 35 },
  { id: "butt-length", label: "Hip / Butt Length Upgrade (+$60)", addUsd: 60 },
  { id: "boho-curls-addon", label: "Add Human Hair Boho Curls (+$55)", addUsd: 55 },
  { id: "wash-blowout-addon", label: "Add Wash & Blowout Prep (+$50)", addUsd: 50 },
];

export const APPOINTMENT_TIME_SLOTS = [
  "08:30 AM",
  "09:30 AM",
  "10:30 AM",
  "12:00 PM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
];

export const INQUIRY_TOPICS = [
  "Bridal Party & Wedding Braids",
  "Group / Girls' Day Studio Booking",
  "Custom Color Blend / Ombre Match",
  "Loc Consultation & Special Event",
] as const;

export function getServiceById(id: string): BraidingService | undefined {
  return BRAIDING_SERVICES.find((s) => s.id === id);
}

export function getLocationById(
  id: StudioLocationId | string
): StudioLocation | undefined {
  return STUDIO_LOCATIONS.find((loc) => loc.id === id);
}

export function getUpgradeById(id: string): LengthUpgradeOption {
  return (
    LENGTH_UPGRADES.find((u) => u.id === id) ?? LENGTH_UPGRADES[0]
  );
}

export function formatUsd(amount: number | null | undefined): string {
  const safe = typeof amount === "number" && Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(safe);
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SGB-2026-${randomDigits}`;
}
