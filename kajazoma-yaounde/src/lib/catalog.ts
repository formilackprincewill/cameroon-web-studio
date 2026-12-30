export const BUSINESS_SLUG = "kajazoma-yaounde";
export const BUSINESS_NAME = "Kajazoma Art Gallery & Restaurant";
export const BUSINESS_SHORT_NAME = "Kajazoma";
export const BUSINESS_LOCATION = "Quartier Bastos, Yaoundé, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 78 92 18 65";
export const BUSINESS_WHATSAPP_NUMBER = "237678921865";
export const SAMPLE_REFERENCE_CODE = "KAJ-2026-6801";

export type CatalogTabId = "cuisine" | "tapas" | "cocktails" | "expositions";

export interface CatalogItem {
  id: string;
  tab: CatalogTabId;
  name: string;
  subtitle: string;
  description: string;
  priceXaf: number;
  tag?: string;
}

export interface CatalogTab {
  id: CatalogTabId;
  label: string;
  shortLabel: string;
  eyebrow: string;
  intro: string;
}

export const CATALOG_TABS: CatalogTab[] = [
  {
    id: "cuisine",
    label: "Cuisine Afro-Fusion & Monde",
    shortLabel: "Afro-Fusion",
    eyebrow: "La Table du Chef",
    intro:
      "Produits nobles du terroir camerounais sublimés par des techniques gastronomiques contemporaines.",
  },
  {
    id: "tapas",
    label: "Grillades & Tapas Galerie",
    shortLabel: "Grillades & Tapas",
    eyebrow: "À Partager en Terrasse",
    intro:
      "Assiettes conviviales, braises parfumées et créations apéritives pensées pour accompagner le vernissage.",
  },
  {
    id: "cocktails",
    label: "Cocktails & Cave à Vins",
    shortLabel: "Cocktails & Cave",
    eyebrow: "Bar Lounge Bastos",
    intro:
      "Mixologie botanique aux infusions locales, grands crus sélectionnés et champagnes de réception.",
  },
  {
    id: "expositions",
    label: "Expositions & Soirées Culturelles",
    shortLabel: "Expositions",
    eyebrow: "Programmation Galerie",
    intro:
      "Visites guidées d'art contemporain africain, vernissages intimistes et concerts acoustiques en plein air.",
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // 1. Cuisine Afro-Fusion & Monde
  {
    id: "af-capitaine-penja",
    tab: "cuisine",
    name: "Filet de Capitaine au Poivre de Penja",
    subtitle: "Mousseline de manioc, huile d'herbes sauvages",
    description:
      "Poisson noble saisi sur peau, jus réduit au poivre blanc de Penja IGP et légumes glacés du marché.",
    priceXaf: 14500,
    tag: "Signature",
  },
  {
    id: "af-magret-oku",
    tab: "cuisine",
    name: "Magret de Canard au Miel Blanc d'Oku",
    subtitle: "Plantain caramélisé, jus corsé au bissap",
    description:
      "Magret rôti rosé, laquage délicat au miel d'Oku, mousseline de patate douce et éclats de noix.",
    priceXaf: 16500,
    tag: "Coup de Cœur",
  },
  {
    id: "af-risotto-ndole",
    tab: "cuisine",
    name: "Risotto Royal au Ndolé & Gambas de Kribi",
    subtitle: "Arborio crémeux, crevettes sauvages grillées",
    description:
      "Rencontre entre l'Italie et le littoral camerounais : risotto onctueux parfumé au ndolé fin et gambas rôties.",
    priceXaf: 15000,
  },
  {
    id: "af-souris-agneau",
    tab: "cuisine",
    name: "Souris d'Agneau Confite 7 Heures",
    subtitle: "Épices douces, purée d'igname à la truffe",
    description:
      "Viande fondante braisée aux épices du terroir, servie avec son jus réduit et jeunes pousses croquantes.",
    priceXaf: 17500,
  },
  {
    id: "af-supreme-volaille",
    tab: "cuisine",
    name: "Suprême de Volaille Fermière & Arachide Torréfiée",
    subtitle: "Riz parfumé au gingembre, pickles d'oignons rouges",
    description:
      "Volaille tendre cuite à basse température, velouté léger d'arachide grillée et zestes de citron vert.",
    priceXaf: 12500,
  },
  {
    id: "af-thon-mi-cuit",
    tab: "cuisine",
    name: "Pavé de Thon Mi-Cuit en Croûte de Sésame",
    subtitle: "Tartare de mangue verte, émulsion passion",
    description:
      "Thon rouge saisi minute, fraîcheur tropicale et vinaigrette légère au soja et gingembre frais.",
    priceXaf: 15500,
  },

  // 2. Grillades & Tapas Galerie
  {
    id: "tp-planche-kajazoma",
    tab: "tapas",
    name: "Grande Planche Dégustation Kajazoma",
    subtitle: "Pour 2 à 3 personnes · Sélection du Chef",
    description:
      "Mini-brochettes de soya fin, accras de morue, samoussas épicés, plantain doré et trois condiments maison.",
    priceXaf: 18000,
    tag: "À Partager",
  },
  {
    id: "tp-soya-bastos",
    tab: "tapas",
    name: "Brochettes de Soya Bastos Revisitées",
    subtitle: "Filet de bœuf mariné, chutney mangue-piment doux",
    description:
      "Bœuf tendre saisi sur braise de bois, poudre d'épices torréfiées et oignons rouges croquants.",
    priceXaf: 8500,
    tag: "Incontournable",
  },
  {
    id: "tp-gambas-rhum",
    tab: "tapas",
    name: "Gambas Flambées au Rhum Vieux",
    subtitle: "Beurre d'ail noir, pain brioché toasté",
    description:
      "Grosses gambas de la côte saisies à la plancha, flambées minute et relevées d'une pointe de combava.",
    priceXaf: 14000,
  },
  {
    id: "tp-tartare-boeuf",
    tab: "tapas",
    name: "Tartare de Bœuf au Couteau & Chips de Plantain",
    subtitle: "Câpres, échalotes confites, huile de sésame",
    description:
      "Préparé à la minute, assaisonnement délicat et chips dorées croustillantes.",
    priceXaf: 11000,
  },
  {
    id: "tp-accras-morue",
    tab: "tapas",
    name: "Accras de Morue & Chutney d'Ananas de Ntui",
    subtitle: "Croustillants et aériens",
    description:
      "Beignets délicatement épicés accompagnés d'un condiment sucré-salé à l'ananas frais.",
    priceXaf: 6500,
  },
  {
    id: "tp-samoussas-jardin",
    tab: "tapas",
    name: "Samoussas du Jardin & Dip Gingembre-Menthe",
    subtitle: "Option végétarienne",
    description:
      "Feuilletés croustillants aux légumes rôtis, coriandre fraîche et sauce yaourt citronnée.",
    priceXaf: 5500,
  },

  // 3. Cocktails & Cave à Vins
  {
    id: "ck-kajazoma-signature",
    tab: "cocktails",
    name: "Kajazoma Signature",
    subtitle: "Rhum ambré, infusion de bissap, gingembre, citron vert",
    description:
      "Notre création emblématique : équilibre subtil entre notes florales, chaleur épicée et fraîcheur d'agrume.",
    priceXaf: 7500,
    tag: "Signature",
  },
  {
    id: "ck-crepuscule-bastos",
    tab: "cocktails",
    name: "Crépuscule à Bastos",
    subtitle: "Gin botanique, pulpe de baobab, fleur de sureau",
    description:
      "Cocktail velouté et aromatique, servi sur gros glaçon ciselé avec zeste de pamplemousse.",
    priceXaf: 8000,
  },
  {
    id: "ck-terracotta-negroni",
    tab: "cocktails",
    name: "Terracotta Negroni",
    subtitle: "Gin infusé au cacao, Campari, vermouth rouge",
    description:
      "Une lecture camerounaise du grand classique italien, relevée d'une touche de fève de cacao torréfiée.",
    priceXaf: 8500,
  },
  {
    id: "ck-mocktail-oku",
    tab: "cocktails",
    name: "Éclat d'Oku (Sans Alcool)",
    subtitle: "Ananas frais, curcuma, miel sauvage, menthe",
    description:
      "Élixir pressé à froid, désaltérant et lumineux, parfait pour les après-midis en galerie.",
    priceXaf: 5000,
  },
  {
    id: "ck-saint-emilion",
    tab: "cocktails",
    name: "Saint-Émilion Grand Cru — Sélection Cave",
    subtitle: "Bouteille 75 cl · Rouge structuré",
    description:
      "Notes de fruits noirs mûrs et boisé fondu, idéal sur nos viandes braisées et grillades.",
    priceXaf: 48000,
    tag: "Cave",
  },
  {
    id: "ck-champagne-brut",
    tab: "cocktails",
    name: "Champagne Brut Réserve",
    subtitle: "Bouteille 75 cl · Fines bulles",
    description:
      "Servi à température idéale pour célébrer une acquisition d'œuvre ou une soirée particulière.",
    priceXaf: 65000,
  },

  // 4. Expositions & Soirées Culturelles
  {
    id: "ex-visite-privee",
    tab: "expositions",
    name: "Visite Guidée Privée — Collection Contemporaine",
    subtitle: "45 min avec médiateur culturel + verre d'accueil",
    description:
      "Parcours commenté à travers les toiles, sculptures bronze et bois, et photographies d'artistes camerounais et panafricains.",
    priceXaf: 10000,
    tag: "Galerie",
  },
  {
    id: "ex-vernissage-diner",
    tab: "expositions",
    name: "Soirée Vernissage & Dîner Accord Mets-Vins",
    subtitle: "Menu 3 temps · Rencontre avec l'artiste exposé",
    description:
      "Expérience complète mêlant découverte d'une exposition en avant-première et table gastronomique en 3 services.",
    priceXaf: 35000,
    tag: "Expérience",
  },
  {
    id: "ex-afro-jazz",
    tab: "expositions",
    name: "Soirée Afro-Jazz & Acoustic Live en Terrasse",
    subtitle: "Vendredi & Samedi dès 20h · 1 cocktail inclus",
    description:
      "Ambiance feutrée sous les étoiles de Bastos avec musiciens live, guitare acoustique et percussions douces.",
    priceXaf: 15000,
    tag: "Live",
  },
  {
    id: "ex-rencontre-artiste",
    tab: "expositions",
    name: "Causerie & Atelier Rencontre d'Artistes",
    subtitle: "Samedi après-midi · Café-Art & mignardises",
    description:
      "Échange privilégié autour des démarches créatives contemporaines en Afrique centrale.",
    priceXaf: 12000,
  },
  {
    id: "ex-acces-salon",
    tab: "expositions",
    name: "Accès Galerie Libre & Pause Café-Art",
    subtitle: "Valable toute la journée · Boisson chaude ou jus inclus",
    description:
      "Flânez librement dans les salles d'exposition puis prolongez votre visite dans notre salon lumineux.",
    priceXaf: 5000,
  },
];

export interface ExperienceOption {
  id: string;
  label: string;
  recordKind: "table" | "gallery";
  description: string;
  baseDepositXaf: number;
}

export const EXPERIENCE_OPTIONS: ExperienceOption[] = [
  {
    id: "table-galerie",
    label: "Table Restaurant — Salle Galerie",
    recordKind: "table",
    description: "Dîner ou déjeuner entouré des œuvres de la collection permanente.",
    baseDepositXaf: 0,
  },
  {
    id: "terrasse-lounge",
    label: "Terrasse Lounge & Bar à Cocktails",
    recordKind: "table",
    description: "Espace extérieur feutré idéal pour tapas, grillades et soirées live.",
    baseDepositXaf: 0,
  },
  {
    id: "visite-degustation",
    label: "Visite Privée Galerie & Verre d'Accueil",
    recordKind: "gallery",
    description: "Parcours commenté (10 000 FCFA / personne) avec notre médiateur.",
    baseDepositXaf: 10000,
  },
  {
    id: "salon-prive",
    label: "Salon Privé Collectionneurs & VIP",
    recordKind: "gallery",
    description: "Espace confidentiel pour dîner d'affaires ou présentation d'œuvres.",
    baseDepositXaf: 25000,
  },
];

export const INQUIRY_TOPICS = [
  "Acquisition d'œuvre / Catalogue privé",
  "Vernissage ou Exposition privée",
  "Dîner diplomatique ou Corporate",
  "Privatisation complète (Galerie & Terrasse)",
  "Soirée culturelle ou Concert privé",
] as const;

export function getCatalogItemById(id: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.id === id);
}

export function getExperienceById(id: string): ExperienceOption | undefined {
  return EXPERIENCE_OPTIONS.find((exp) => exp.id === id);
}

export function formatXaf(amount: number): string {
  const formatted = new Intl.NumberFormat("fr-FR").format(Math.round(amount));
  return `${formatted} FCFA`;
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `KAJ-2026-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
