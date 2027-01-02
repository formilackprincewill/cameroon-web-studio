export const BUSINESS_NAME = "Pharmacie de Beka Hosseré";
export const BUSINESS_SLUG = "pharmacie-beka-ngaoundere";
export const BUSINESS_ADDRESS =
  "Quartier Ndelbé / Beka Hosseré (à proximité du CSI Beka Hosseré), BP 147, Ngaoundéré, Région de l'Adamaoua, Cameroun";
export const BUSINESS_HOURS =
  "Lun–Sam 07h30–20h30 | Gardes & Urgences Pharmaceutiques selon calendrier officiel";
export const SAMPLE_REFERENCE_CODE = "PBH-2027-8601";
export const DEMO_ADMIN_PIN = "2370";

export const BUSINESS_PHONES = [
  { label: "Ligne Principale & WhatsApp", display: "+237 6 58 58 58 74", tel: "+237658585874" },
  { label: "Comptoir & Ordonnances", display: "+237 6 54 81 94 15", tel: "+237654819415" },
  { label: "Gardes & Renseignements", display: "+237 6 96 49 39 05", tel: "+237696493905" },
] as const;

export const WHATSAPP_BASE_URL = "https://wa.me/237658585874";

export type CatalogCategory =
  | "Tous"
  | "Ordonnances"
  | "Suivi Clinique"
  | "Urgences & Famille"
  | "Mère & Bébé"
  | "Bien-être"
  | "Parapharmacie";

export interface PharmacyCatalogItem {
  id: string;
  name: string;
  category: Exclude<CatalogCategory, "Tous">;
  priceXaf: number;
  badge: string;
  summary: string;
  details: string;
  deliveryNote: string;
  requiresRx?: boolean;
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  "Tous",
  "Ordonnances",
  "Suivi Clinique",
  "Urgences & Famille",
  "Mère & Bébé",
  "Bien-être",
  "Parapharmacie",
];

export const PHARMACY_CATALOG: PharmacyCatalogItem[] = [
  {
    id: "renouvellement-ordonnance",
    name: "Renouvellement Ordonnance — Retrait Express",
    category: "Ordonnances",
    priceXaf: 5000,
    badge: "Prioritaire · 15 min",
    summary:
      "Préparation anticipée de votre ordonnance médicale avec vérification posologique par nos pharmaciens.",
    details:
      "Acompte de préparation et réservation de stock (déduit ou ajusté au comptoir selon les spécialités délivrées).",
    deliveryNote: "Retrait dédié au comptoir Beka Hosseré sans file d'attente",
    requiresRx: true,
  },
  {
    id: "kit-tension-glycemie",
    name: "Kit Tension & Glycémie + Conseils",
    category: "Suivi Clinique",
    priceXaf: 18500,
    badge: "Bilan Officinal",
    summary:
      "Contrôle complet tension artérielle & glycémie capillaire, carnet de suivi et accessoires d'autosurveillance.",
    details:
      "Inclut l'accompagnement personnalisé par le pharmacien pour l'hypertension et le suivi diabétique.",
    deliveryNote: "Bilan sur place ou kit prêt à emporter",
  },
  {
    id: "trousse-premiers-secours",
    name: "Trousse Premiers Secours Familiale",
    category: "Urgences & Famille",
    priceXaf: 14000,
    badge: "Essentiel Foyer",
    summary:
      "Antiseptiques certifiés, compresses stériles, pansements, thermomètre digital et guide des premiers gestes.",
    details:
      "Assemblage officinal contrôlé pour la maison, les déplacements et les petits accidents domestiques.",
    deliveryNote: "Disponible immédiatement en officine",
  },
  {
    id: "pack-sante-mere-bebe",
    name: "Pack Santé Mère & Bébé",
    category: "Mère & Bébé",
    priceXaf: 22000,
    badge: "Maternité & Pédiatrie",
    summary:
      "Soins doux pédiatriques, sérum physiologique, thermomètre, hygiène maternité et conseils allaitement.",
    details:
      "Formules hypoallergéniques rigoureusement sélectionnées pour les nouveau-nés et jeunes mamans.",
    deliveryNote: "Conseil dédié santé mère-enfant inclus",
  },
  {
    id: "vitamines-immunite-adamaoua",
    name: "Vitamines & Immunité Adamaoua",
    category: "Bien-être",
    priceXaf: 12500,
    badge: "Cure Vitalité",
    summary:
      "Complexe multivitaminé, vitamine C, zinc et oligo-éléments adapté aux variations climatiques de l'Adamaoua.",
    details:
      "Soutien immunitaire et anti-fatigue pour adultes, étudiants et seniors durant la saison fraîche ou sèche.",
    deliveryNote: "Cure complète 30 jours avec posologie",
  },
  {
    id: "soins-dermocosmetiques",
    name: "Soins Dermocosmétiques & Hydratation",
    category: "Parapharmacie",
    priceXaf: 16000,
    badge: "Dermo-Conseil",
    summary:
      "Protocole hydratation intense, baume réparateur et protection cutanée pour peaux sensibles et sèches.",
    details:
      "Sélection de laboratoires dermocosmétiques agréés, adaptée au climat sec de Ngaoundéré.",
    deliveryNote: "Diagnostic peau rapide au comptoir",
  },
];

export function getCatalogItemById(id: string): PharmacyCatalogItem | undefined {
  return PHARMACY_CATALOG.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function generateReferenceCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `PBH-2027-${randomPart}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
