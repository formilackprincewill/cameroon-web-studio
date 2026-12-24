import { z } from "zod";

export type Lang = "fr" | "en";
export type RecordKind = "table" | "order";
export type RecordStatus = "pending" | "confirmed" | "completed" | "cancelled";

export const BUSINESS_PROFILE = {
  slug: "lethnic-restaurant",
  name: "L'Ethnic Restaurant",
  rating: "4.3",
  addressFr:
    "Avenue de l'Indépendance (Carrefour Bonadouma / près de la Rue Tokoto), Bonapriso, Douala, Cameroun",
  addressEn:
    "Avenue de l'Indépendance (Carrefour Bonadouma / near Rue Tokoto), Bonapriso, Douala, Cameroon",
  shortAddress: "Avenue de l'Indépendance, Bonapriso, Douala",
  whatsappDisplay: "+237 6 58 03 83 79",
  whatsappDigits: "237658038379",
  whatsappUrl: "https://wa.me/237658038379",
  altPhoneDisplay: "+237 6 71 25 91 54",
  altPhoneHref: "tel:+237671259154",
  hoursFr: "Ouvert 7j/7 (Lun–Dim) · 12h00 – 23h30",
  hoursEn: "Open Daily (Mon–Sun) · 12:00 – 23:30",
  demoPin: "2370",
  demoRef: "ETH-2026-3001",
} as const;

export interface CatalogItem {
  id: string;
  kind: RecordKind;
  titleFr: string;
  titleEn: string;
  subtitleFr: string;
  subtitleEn: string;
  originFr: string;
  originEn: string;
  priceXaf: number;
  perGuest?: boolean;
  minQuantity: number;
  maxQuantity: number;
  badgeFr?: string;
  badgeEn?: string;
}

export const TABLE_OFFERINGS: readonly CatalogItem[] = [
  {
    id: "table-chic-bonapriso",
    kind: "table",
    titleFr: "Table Déjeuner / Dîner Chic Bonapriso (2–6 Convives)",
    titleEn: "Chic Bonapriso Lunch / Dinner Table (2–6 Guests)",
    subtitleFr:
      "Réservation gratuite en salle climatisée ou terrasse feutrée pour vos déjeuners d'affaires et dîners élégants.",
    subtitleEn:
      "Complimentary reservation in our air-conditioned dining room or intimate terrace for business lunches and refined dinners.",
    originFr: "Bonapriso · Salle & Terrasse",
    originEn: "Bonapriso · Dining Room & Terrace",
    priceXaf: 0,
    perGuest: false,
    minQuantity: 1,
    maxQuantity: 12,
    badgeFr: "Réservation Gratuite",
    badgeEn: "Free Reservation",
  },
  {
    id: "sunday-brunch",
    kind: "table",
    titleFr: "Table Sunday Brunch & Cuisine Africaine (par convive)",
    titleEn: "Sunday Brunch & Pan-African Cuisine Table (per guest)",
    subtitleFr:
      "Buffet dominical généreux : spécialités camerounaises, grillades braisées, jus naturels, viennoiseries & douceurs tropicales.",
    subtitleEn:
      "Generous Sunday buffet: Cameroonian classics, charcoal grills, fresh tropical juices, pastries & sweet delicacies.",
    originFr: "Dimanche · 12h00 – 16h30",
    originEn: "Sundays · 12:00 – 16:30",
    priceXaf: 15000,
    perGuest: true,
    minQuantity: 1,
    maxQuantity: 20,
    badgeFr: "Best-Seller Dimanche",
    badgeEn: "Sunday Signature",
  },
  {
    id: "privatisation-evenement",
    kind: "table",
    titleFr: "Privatisation & Événement Privé (15+ Convives)",
    titleEn: "Private Dining & Event Privatization (15+ Guests)",
    subtitleFr:
      "Forfait menu dégustation Pan-Africain sur mesure pour anniversaires, dîners corporate, baptêmes et réceptions à Bonapriso.",
    subtitleEn:
      "Bespoke Pan-African tasting menu package for birthdays, corporate dinners, celebrations, and private receptions in Bonapriso.",
    originFr: "Événement Privé · 15+ Pers.",
    originEn: "Private Event · 15+ Guests",
    priceXaf: 180000,
    perGuest: false,
    minQuantity: 15,
    maxQuantity: 80,
    badgeFr: "Forfait Dégustation",
    badgeEn: "Tasting Package",
  },
] as const;

export const ORDER_OFFERINGS: readonly CatalogItem[] = [
  {
    id: "ndole-royal",
    kind: "order",
    titleFr: "Ndolé Royal aux Crevettes & Viande (Plantains Miondo)",
    titleEn: "Royal Ndolé with Shrimp & Beef (Plantains & Miondo)",
    subtitleFr:
      "Feuilles de ndolé mijotées à la pâte d'arachide fraîche, grosses crevettes sautées, bœuf fondant, plantains dorés et miondo.",
    subtitleEn:
      "Slow-simmered bitterleaf in fresh groundnut sauce with jumbo sautéed shrimp, tender beef, golden plantains, and miondo.",
    originFr: "Cameroun · Classique Royal",
    originEn: "Cameroon · Royal Classic",
    priceXaf: 8500,
    minQuantity: 1,
    maxQuantity: 20,
    badgeFr: "Signature Maison",
    badgeEn: "House Signature",
  },
  {
    id: "poulet-dg",
    kind: "order",
    titleFr: "Poulet DG Signature L'Ethnic",
    titleEn: "L'Ethnic Signature Poulet DG",
    subtitleFr:
      "Poulet fermier rôti, plantains mûrs caramélisés, julienne de légumes croquants et sauce aromatique au gingembre et poivre de Penja.",
    subtitleEn:
      "Roasted farm chicken, caramelized ripe plantains, crisp vegetable julienne, and aromatic ginger & Penja pepper glaze.",
    originFr: "Cameroun · Poivre de Penja",
    originEn: "Cameroon · Penja Pepper",
    priceXaf: 9000,
    minQuantity: 1,
    maxQuantity: 20,
    badgeFr: "Coup de Cœur",
    badgeEn: "Chef's Favorite",
  },
  {
    id: "poulet-yassa",
    kind: "order",
    titleFr: "Poulet Yassa & Riz Parfumé",
    titleEn: "Poulet Yassa & Fragrant Rice",
    subtitleFr:
      "Cuisse de poulet marinée au citron vert et moutarde à l'ancienne, compotée d'oignons fondants et riz blanc parfumé.",
    subtitleEn:
      "Chicken marinated in fresh lime and Dijon mustard, slow-caramelized onion confit, served with fragrant steamed rice.",
    originFr: "Sénégal · Saveur Citronnée",
    originEn: "Senegal · Citrus Heritage",
    priceXaf: 7500,
    minQuantity: 1,
    maxQuantity: 20,
  },
  {
    id: "thieb-poisson",
    kind: "order",
    titleFr: "Thieb (Riz Rouge Sénégalais) & Poisson Braisé",
    titleEn: "Thieb (Senegalese Red Rice) & Chargrilled Fish",
    subtitleFr:
      "Riz brisé mijoté aux tomates confites et épices dakaroises, poisson frais braisé au feu de bois, légumes fondants et sauce tamarin.",
    subtitleEn:
      "Broken rice simmered in spiced tomato broth, wood-fired whole fish, tender root vegetables, and tangy tamarind sauce.",
    originFr: "Sénégal · Feu de Bois",
    originEn: "Senegal · Wood-Fired",
    priceXaf: 8000,
    minQuantity: 1,
    maxQuantity: 20,
  },
  {
    id: "attieke-royal",
    kind: "order",
    titleFr: "Attiéké Royal & Grillades Pan-Africaines",
    titleEn: "Royal Attiéké & Pan-African Grills",
    subtitleFr:
      "Semoule de manioc légère d'Abidjan, brochettes et grillades marinées aux herbes, alloco croustillant et sauce pimentée douce.",
    subtitleEn:
      "Fluffy Ivorian cassava couscous paired with herb-marinated Pan-African grills, crisp alloco, and house chili relish.",
    originFr: "Côte d'Ivoire · Grillades",
    originEn: "Côte d'Ivoire · Grills",
    priceXaf: 7500,
    minQuantity: 1,
    maxQuantity: 20,
  },
] as const;

export const ALL_OFFERINGS: readonly CatalogItem[] = [
  ...TABLE_OFFERINGS,
  ...ORDER_OFFERINGS,
];

export function findCatalogItem(
  kind: RecordKind,
  itemId: string
): CatalogItem | undefined {
  const pool = kind === "table" ? TABLE_OFFERINGS : ORDER_OFFERINGS;
  return pool.find((item) => item.id === itemId);
}

export function computeServerTotalXaf(
  item: CatalogItem,
  quantity: number
): number {
  if (item.kind === "order") {
    return item.priceXaf * quantity;
  }
  if (item.perGuest) {
    return item.priceXaf * quantity;
  }
  return item.priceXaf;
}

export function formatXaf(amount: number, lang: Lang = "fr"): string {
  if (amount === 0) {
    return lang === "fr" ? "Gratuit (0 XAF)" : "Free (0 XAF)";
  }
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US").format(
    amount
  );
  return `${formatted} XAF`;
}

export function generateBookingRef(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `ETH-2026-${randomDigits}`;
}

export const TIME_SLOTS = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "16:00",
  "18:00",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
] as const;

const tableRecordSchema = z.object({
  record_kind: z.literal("table"),
  item_id: z.string().min(2).max(80),
  customer_name: z.string().trim().min(2).max(120),
  customer_phone: z.string().trim().min(6).max(32),
  customer_email: z
    .string()
    .trim()
    .email()
    .optional()
    .or(z.literal("")),
  scheduled_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  scheduled_time: z.string().regex(/^\d{2}:\d{2}$/),
  quantity: z.coerce.number().int().min(1).max(80),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  lang: z.union([z.literal("fr"), z.literal("en")]).optional(),
});

const orderRecordSchema = z.object({
  record_kind: z.literal("order"),
  item_id: z.string().min(2).max(80),
  customer_name: z.string().trim().min(2).max(120),
  customer_phone: z.string().trim().min(6).max(32),
  customer_email: z
    .string()
    .trim()
    .email()
    .optional()
    .or(z.literal("")),
  scheduled_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  scheduled_time: z.string().regex(/^\d{2}:\d{2}$/),
  quantity: z.coerce.number().int().min(1).max(20),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  lang: z.union([z.literal("fr"), z.literal("en")]).optional(),
});

export const createRecordSchema = z.union([
  tableRecordSchema,
  orderRecordSchema,
]);

export const createInquirySchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(6).max(32),
  email: z.string().trim().email().optional().or(z.literal("")),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(5).max(1500),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4).max(20),
});

export const adminStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  id: z.string().trim().min(1).max(120),
  status: z.union([
    z.literal("pending"),
    z.literal("confirmed"),
    z.literal("completed"),
    z.literal("cancelled"),
  ]),
});
