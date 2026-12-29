export const BUSINESS_SLUG = "tg-hair-braiding-md";
export const BUSINESS_NAME = "TG Hair Braiding";
export const BUSINESS_TAGLINE =
  "Precision Knotless, Bohemian & Protective Braiding Studio";
export const BUSINESS_ADDRESS =
  "8313 Fenton Street, Door B, Suite #4, Silver Spring, MD 20910";
export const BUSINESS_PHONE_DISPLAY = "+1 (240) 398-4077";
export const BUSINESS_PHONE_E164 = "12403984077";
export const BUSINESS_EMAIL = "tigistayanu055@gmail.com";
export const SAMPLE_TRACKING_CODE = "TGH-2026-6301";
export const DEMO_ADMIN_PIN = "2370";

export type StyleCategoryId =
  | "knotless-boho"
  | "box-fulani"
  | "twists-locs"
  | "cornrows-care";

export interface StyleCategory {
  id: StyleCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface BraidingService {
  id: string;
  category: StyleCategoryId;
  name: string;
  priceUsd: number;
  duration: string;
  hairIncluded: boolean;
  popular?: boolean;
  description: string;
  badge?: string;
}

export interface LengthOption {
  id: "mid-back" | "waist" | "hip-butt";
  label: string;
  extraUsd: number;
  note: string;
}

export interface AddOnOption {
  id: string;
  label: string;
  priceUsd: number;
  description: string;
}

export const STYLE_CATEGORIES: StyleCategory[] = [
  {
    id: "knotless-boho",
    label: "Knotless & Bohemian Braids",
    shortLabel: "Knotless & Boho",
    description:
      "Weightless, tension-free knotless installations with crisp brick-layer parting and optional human-hair curls.",
  },
  {
    id: "box-fulani",
    label: "Box Braids & Fulani Styles",
    shortLabel: "Box & Fulani",
    description:
      "Timeless protective box braids, tribal Fulani crowns, and intricate feed-in combinations tailored to your face shape.",
  },
  {
    id: "twists-locs",
    label: "Twists & Faux Locs",
    shortLabel: "Twists & Locs",
    description:
      "Silky Senegalese twists, textured passion twists, and soft distressed locs crafted for effortless everyday styling.",
  },
  {
    id: "cornrows-care",
    label: "Cornrows & Maintenance",
    shortLabel: "Cornrows & Care",
    description:
      "Precision stitch cornrows, kids & men's styles, front-row touch-ups, and gentle takedown & scalp care.",
  },
];

export const BRAIDING_SERVICES: BraidingService[] = [
  // Tab 1: Knotless & Bohemian Braids
  {
    id: "medium-knotless",
    category: "knotless-boho",
    name: "Medium Knotless Braids",
    priceUsd: 215,
    duration: "4.5 – 5.5 hrs",
    hairIncluded: true,
    popular: true,
    badge: "Most Requested",
    description:
      "Our signature Downtown Silver Spring knotless set. Seamless root feed-in, lightweight movement, pre-stretched braiding hair included (colors 1, 1B, 2, 4).",
  },
  {
    id: "boho-knotless-human",
    category: "knotless-boho",
    name: "Bohemian Knotless Braids (Human Hair Curls)",
    priceUsd: 295,
    duration: "5.5 – 6.5 hrs",
    hairIncluded: true,
    popular: true,
    badge: "Luxury Favorite",
    description:
      "Medium knotless braids woven with soft, tangle-resistant 100% human deep-wave curls throughout for a lush, effortless goddess finish.",
  },
  {
    id: "small-knotless",
    category: "knotless-boho",
    name: "Small Knotless Braids",
    priceUsd: 265,
    duration: "6.5 – 7.5 hrs",
    hairIncluded: true,
    description:
      "Fine, precision-parted knotless braids with ultra-natural drape and 6–8 week longevity. Pre-stretched hair included.",
  },
  {
    id: "french-curl-knotless",
    category: "knotless-boho",
    name: "French Curl Knotless Braids",
    priceUsd: 275,
    duration: "5 – 6 hrs",
    hairIncluded: true,
    badge: "Trending",
    description:
      "Glossy, bouncy French spiral ends seamlessly braided into medium knotless roots. Soft, romantic, and ready for vacation.",
  },
  {
    id: "large-knotless",
    category: "knotless-boho",
    name: "Large Knotless Braids",
    priceUsd: 175,
    duration: "3 – 4 hrs",
    hairIncluded: true,
    description:
      "Clean, bold parting with zero root tension. Ideal for busy DMV professionals seeking a quick protective refresh.",
  },
  {
    id: "jumbo-knotless-express",
    category: "knotless-boho",
    name: "Jumbo Knotless Express",
    priceUsd: 155,
    duration: "2.5 – 3 hrs",
    hairIncluded: true,
    description:
      "Chic, oversized knotless braids finished with mousse & hot-water dip. Pre-stretched hair included.",
  },

  // Tab 2: Box Braids & Fulani Styles
  {
    id: "fulani-tribal-braids",
    category: "box-fulani",
    name: "Fulani / Tribal Braids",
    priceUsd: 220,
    duration: "4.5 – 5.5 hrs",
    hairIncluded: true,
    popular: true,
    badge: "Studio Signature",
    description:
      "Artistic cornrow crown design in front paired with neat knotless or classic box braids in back. Optional wooden or gold cuffs.",
  },
  {
    id: "classic-medium-box",
    category: "box-fulani",
    name: "Classic Medium Box Braids",
    priceUsd: 195,
    duration: "4.5 – 5.5 hrs",
    hairIncluded: true,
    description:
      "Crisp, uniform square parting with durable, neat knots and smooth ends. Pre-stretched braiding hair included.",
  },
  {
    id: "stitch-fulani-combo",
    category: "box-fulani",
    name: "Stitch Feed-In Fulani Combo",
    priceUsd: 235,
    duration: "5 – 6 hrs",
    hairIncluded: true,
    badge: "Precision Parting",
    description:
      "Sculpted stitch cornrows framing the crown flowing into lightweight knotless braids at the back.",
  },
  {
    id: "goddess-box-braids",
    category: "box-fulani",
    name: "Goddess Box Braids",
    priceUsd: 245,
    duration: "5 – 6 hrs",
    hairIncluded: true,
    description:
      "Classic medium box braids accented with curly strands and wavy ends for soft, bohemian volume.",
  },
  {
    id: "lemonade-braids",
    category: "box-fulani",
    name: "Lemonade Side-Swept Braids",
    priceUsd: 190,
    duration: "3.5 – 4.5 hrs",
    hairIncluded: true,
    description:
      "Sleek, side-swept feed-in cornrows layered for graceful movement and clean edges. Hair included.",
  },
  {
    id: "small-box-braids",
    category: "box-fulani",
    name: "Small Classic Box Braids",
    priceUsd: 270,
    duration: "6.5 – 7.5 hrs",
    hairIncluded: true,
    description:
      "Detailed small box braids designed for maximum styling versatility—high buns, half-up crowns, and ponytails.",
  },

  // Tab 3: Twists & Faux Locs
  {
    id: "senegalese-rope-twists",
    category: "twists-locs",
    name: "Senegalese Rope Twists",
    priceUsd: 210,
    duration: "4.5 – 5.5 hrs",
    hairIncluded: true,
    popular: true,
    badge: "Client Favorite",
    description:
      "Sleek, glossy two-strand rope twists with uniform tension from root to tip. Pre-stretched Kanekalon hair included.",
  },
  {
    id: "passion-twists-boho",
    category: "twists-locs",
    name: "Bohemian Passion Twists",
    priceUsd: 225,
    duration: "4 – 5 hrs",
    hairIncluded: true,
    description:
      "Lightweight, springy water-wave twists with a soft, romantic texture that looks even better as it matures.",
  },
  {
    id: "soft-distressed-locs",
    category: "twists-locs",
    name: "Soft Distressed Faux Locs",
    priceUsd: 250,
    duration: "5 – 6 hrs",
    hairIncluded: true,
    badge: "Featherlight",
    description:
      "Ultra-soft, flexible faux locs with a natural distressed finish—never stiff or heavy on the scalp.",
  },
  {
    id: "butterfly-locs",
    category: "twists-locs",
    name: "Butterfly Locs",
    priceUsd: 240,
    duration: "4.5 – 5.5 hrs",
    hairIncluded: true,
    description:
      "Textured, looped boho locs crafted with water-wave hair for chic, effortless volume.",
  },
  {
    id: "marley-spring-twists",
    category: "twists-locs",
    name: "Marley / Spring Twists",
    priceUsd: 195,
    duration: "4 – 5 hrs",
    hairIncluded: true,
    description:
      "Coily, natural-textured two-strand twists that blend seamlessly with 4A–4C hair textures.",
  },
  {
    id: "island-kinky-twists",
    category: "twists-locs",
    name: "Island Twists (Boho Ends)",
    priceUsd: 230,
    duration: "4.5 – 5.5 hrs",
    hairIncluded: true,
    description:
      "Medium-length twists with delicate curly tendrils peeking through for an elevated island-inspired look.",
  },

  // Tab 4: Cornrows & Maintenance
  {
    id: "stitch-cornrows-6-8",
    category: "cornrows-care",
    name: "Stitch Cornrows (6 – 8 Braids)",
    priceUsd: 115,
    duration: "2 – 2.5 hrs",
    hairIncluded: true,
    popular: true,
    badge: "Crisp Lines",
    description:
      "Defined horizontal stitch lines with clean feed-in fullness, finished with soothing scalp oil and foaming mousse.",
  },
  {
    id: "mens-precision-cornrows",
    category: "cornrows-care",
    name: "Men's Precision Cornrows",
    priceUsd: 85,
    duration: "1.5 hrs",
    hairIncluded: false,
    description:
      "Straight-backs, zig-zags, or custom geometric cornrows using natural hair with neat, lasting parts.",
  },
  {
    id: "kids-knotless-feedin",
    category: "cornrows-care",
    name: "Kids Knotless or Feed-In Braids (Ages 5–11)",
    priceUsd: 135,
    duration: "2.5 – 3.5 hrs",
    hairIncluded: true,
    badge: "Gentle Hands",
    description:
      "Extra-gentle, kid-friendly parting with zero pulling. Includes braiding hair and optional beads.",
  },
  {
    id: "braid-touchup-perimeter",
    category: "cornrows-care",
    name: "Braid Perimeter Touch-Up (Front 2 Rows)",
    priceUsd: 75,
    duration: "1.5 hrs",
    hairIncluded: true,
    description:
      "Refresh your hairline and front two rows to extend your existing knotless or box braids by 2–3 extra weeks.",
  },
  {
    id: "gentle-braid-takedown",
    category: "cornrows-care",
    name: "Gentle Braid Takedown & Detangle",
    priceUsd: 65,
    duration: "1.5 – 2 hrs",
    hairIncluded: false,
    description:
      "Patient, breakage-free removal of braids or twists followed by a thorough detangle and nourishing oil mist.",
  },
  {
    id: "scalp-detox-steam",
    category: "cornrows-care",
    name: "Scalp Detox & Hydrating Steam Prep",
    priceUsd: 45,
    duration: "45 mins",
    hairIncluded: false,
    description:
      "Clarifying cleanse, botanical tea-tree scalp massage, moisturizing steam, and tension-free blow-dry prep.",
  },
];

export const LENGTH_OPTIONS: LengthOption[] = [
  {
    id: "mid-back",
    label: "Mid-Back (Standard)",
    extraUsd: 0,
    note: "Included in base price",
  },
  {
    id: "waist",
    label: "Waist Length",
    extraUsd: 35,
    note: "+$35 · Extra braiding hair included",
  },
  {
    id: "hip-butt",
    label: "Hip / Butt Length",
    extraUsd: 60,
    note: "+$60 · Extended install & hair included",
  },
];

export const ADD_ON_OPTIONS: AddOnOption[] = [
  {
    id: "human-boho-curls",
    label: "100% Human Hair Boho Curls Add-In",
    priceUsd: 45,
    description: "Add soft, tangle-free human curls to any knotless or box braid style.",
  },
  {
    id: "wash-blowdry-prep",
    label: "Clarifying Wash & Blow-Dry Prep",
    priceUsd: 30,
    description: "Arrive as you are—includes moisturizing shampoo, condition, and stretched blow-dry.",
  },
  {
    id: "custom-color-blend",
    label: "Custom Ombré / Highlight Color Blend",
    priceUsd: 25,
    description: "Hand-blended honey blonde (#27), auburn (#30), burgundy (#99J), or ginger tones.",
  },
  {
    id: "vip-extended-hours",
    label: "Early Morning (7 AM) / After-Hours VIP Slot",
    priceUsd: 40,
    description: "Private Suite #4 priority slot outside standard studio hours.",
  },
];

export const HAIR_COLOR_CHOICES = [
  "1B — Natural Off-Black (Included)",
  "1 — Jet Black (Included)",
  "2 — Dark Espresso Brown (Included)",
  "4 — Warm Chocolate Brown (Included)",
  "1B/27 — Honey Blonde Ombré",
  "1B/30 — Warm Auburn Blend",
  "99J — Deep Burgundy Wine",
  "Custom Blend (Specify in Notes)",
];

export const APPOINTMENT_TIME_SLOTS = [
  "08:00 AM",
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
];

export function formatUsd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `$${safe.toLocaleString("en-US")}`;
}

export function getServiceById(id: string): BraidingService | undefined {
  return BRAIDING_SERVICES.find((service) => service.id === id);
}

export function getLengthOptionById(id: string): LengthOption {
  return (
    LENGTH_OPTIONS.find((opt) => opt.id === id) ?? LENGTH_OPTIONS[0]
  );
}

export function getAddOnById(id: string): AddOnOption | undefined {
  return ADD_ON_OPTIONS.find((addon) => addon.id === id);
}

export function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `TGH-2026-${digits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_E164}?text=${encodeURIComponent(message)}`;
}

export function buildSmsLink(message: string): string {
  return `sms:+${BUSINESS_PHONE_E164}?body=${encodeURIComponent(message)}`;
}
