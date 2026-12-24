export type Currency = 'XAF' | 'EUR';
export type Locale = 'fr' | 'en';
export type PortfolioFilter = 'all' | 'rent' | 'sale' | 'design';

export interface PropertyListing {
  id: string;
  reference: string;
  categories: Array<'rent' | 'sale' | 'design'>;
  transactionType: 'rent' | 'sale';
  priceXaf: number;
  pricePeriod: 'month' | 'total';
  image: string;
  neighborhood: string;
  areaSqm: number;
  bedrooms: number | null;
  bathrooms: number;
  parking: number;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  designTag?: Record<Locale, string>;
}

export const EUR_PARITY = 655.957;

export function formatCurrency(
  amountXaf: number,
  currency: Currency,
  locale: Locale
): string {
  if (!Number.isFinite(amountXaf) || amountXaf <= 0) {
    return locale === 'fr' ? 'Sur demande' : 'Upon request';
  }

  const numberLocale = locale === 'fr' ? 'fr-FR' : 'en-GB';

  if (currency === 'EUR') {
    const eur = Math.round(amountXaf / EUR_PARITY);
    const formatted = new Intl.NumberFormat(numberLocale, {
      maximumFractionDigits: 0,
    }).format(eur);
    return locale === 'fr' ? `${formatted} €` : `€${formatted}`;
  }

  const formatted = new Intl.NumberFormat(numberLocale, {
    maximumFractionDigits: 0,
  }).format(Math.round(amountXaf));
  return `${formatted} XAF`;
}

export function formatPropertyPrice(
  property: PropertyListing,
  currency: Currency,
  locale: Locale
): string {
  const base = formatCurrency(property.priceXaf, currency, locale);
  if (property.pricePeriod === 'month') {
    return locale === 'fr' ? `${base} / mois` : `${base} / month`;
  }
  return base;
}

export const CURATED_PROPERTIES: PropertyListing[] = [
  {
    id: 'duplex-bonapriso-4ch',
    reference: 'CID-BP-01',
    categories: ['rent', 'design'],
    transactionType: 'rent',
    priceXaf: 1_200_000,
    pricePeriod: 'month',
    image: '/images/hero-villa.jpg',
    neighborhood: 'Bonapriso · Douala',
    areaSqm: 265,
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    title: {
      fr: 'Duplex Haut Standing 4 Chambres — Bonapriso',
      en: '4-Bedroom Luxury Duplex — Bonapriso',
    },
    subtitle: {
      fr: 'Séjour cathédrale en travertin, boiseries en noyer et terrasses arborées',
      en: 'Travertine reception room, fluted walnut joinery & leafy terraces',
    },
    description: {
      fr: 'Résidence sécurisée 24/7 au cœur de Bonapriso avec groupe électrogène industriel, forage traité, cuisine équipée et finitions sur mesure.',
      en: '24/7 secured residence in prime Bonapriso with backup generator, treated water supply, fitted kitchen, and bespoke architectural finishes.',
    },
    highlights: {
      fr: ['Sécurité 24/7 & Groupe', '4 Suites Climatisées', 'Finitions Sur Mesure'],
      en: ['24/7 Security & Generator', '4 En-Suite Bedrooms', 'Bespoke Finishes'],
    },
    designTag: {
      fr: 'Architecture Intérieure Signée',
      en: 'Signature Interior Architecture',
    },
  },
  {
    id: 'penthouse-tokoto-bonapriso',
    reference: 'CID-BP-02',
    categories: ['sale', 'design'],
    transactionType: 'sale',
    priceXaf: 145_000_000,
    pricePeriod: 'total',
    image: '/images/luxury-interior.jpg',
    neighborhood: 'Rue Tokoto · Bonapriso',
    areaSqm: 230,
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    title: {
      fr: 'Appartement Penthouse 3 Chambres — Rue Tokoto, Bonapriso',
      en: '3-Bedroom Penthouse Apartment — Rue Tokoto, Bonapriso',
    },
    subtitle: {
      fr: 'Suite parentale d’inspiration parisienne, dressing vitré et vue panoramique',
      en: 'Parisian-inspired primary suite, glazed walk-in wardrobe & panoramic views',
    },
    description: {
      fr: 'Titre foncier individuel vérifié. Immeuble de grand standing avec ascenseur privatif, domotique d’éclairage indirect et prestations clés en main.',
      en: 'Verified individual land title. Boutique prestige building with private lift access, architectural cove lighting, and turnkey elegance.',
    },
    highlights: {
      fr: ['Titre Foncier Vérifié', 'Ascenseur & Dressing Vitré', 'Rendement Locatif 9%'],
      en: ['Verified Land Title', 'Private Lift & Walk-in', '9% Rental Yield'],
    },
    designTag: {
      fr: 'Rénovation & Décoration Clés en Main',
      en: 'Turnkey Interior Design',
    },
  },
  {
    id: 'villa-contemporaine-piscine-bonapriso',
    reference: 'CID-BP-03',
    categories: ['sale', 'design'],
    transactionType: 'sale',
    priceXaf: 280_000_000,
    pricePeriod: 'total',
    image: '/images/design-kitchen.jpg',
    neighborhood: 'Bonapriso Résidentiel',
    areaSqm: 440,
    bedrooms: 5,
    bathrooms: 6,
    parking: 4,
    title: {
      fr: 'Villa Contemporaine avec Piscine & Design Intérieur — Bonapriso',
      en: 'Contemporary Pool Villa & Bespoke Interiors — Bonapriso',
    },
    subtitle: {
      fr: 'Cuisine îlot en marbre veiné, piscine miroir et volumes architecturaux épurés',
      en: 'Veined marble island kitchen, mirror pool & serene architectural volumes',
    },
    description: {
      fr: 'Propriété d’exception conçue par notre pôle Design & Architecture : cuisine îlot calacatta, 5 suites indépendantes, dépendance personnel et jardin paysager.',
      en: 'Signature residence crafted by our Design & Architecture studio: calacatta marble island kitchen, 5 independent suites, staff quarters, and landscaped grounds.',
    },
    highlights: {
      fr: ['Piscine Privée & Jardin', 'Cuisine Marbre Sur Mesure', 'Dossier Foncier Complet'],
      en: ['Private Pool & Garden', 'Bespoke Marble Kitchen', 'Full Land Title File'],
    },
    designTag: {
      fr: 'Conception & Design Complet',
      en: 'Full Architectural Design',
    },
  },
  {
    id: 'bureau-plateau-bonanjo-akwa',
    reference: 'CID-BJ-04',
    categories: ['rent'],
    transactionType: 'rent',
    priceXaf: 950_000,
    pricePeriod: 'month',
    image: '/images/hero-villa.jpg',
    neighborhood: 'Bonanjo / Akwa · Douala',
    areaSqm: 185,
    bedrooms: null,
    bathrooms: 2,
    parking: 4,
    title: {
      fr: 'Bureau & Plateau Commercial Standing — Bonanjo / Akwa',
      en: 'Executive Office & Commercial Floor — Bonanjo / Akwa',
    },
    subtitle: {
      fr: 'Adresse institutionnelle pour sièges sociaux, cabinets et représentations',
      en: 'Prime corporate address for headquarters, advisory firms & embassies',
    },
    description: {
      fr: 'Plateau modulable baigné de lumière naturelle au cœur du quartier d’affaires, fibre optique dédiée, accueil contrôlé et possibilité d’aménagement design par notre atelier.',
      en: 'Sunlit modular floorplate in Douala’s central business district with dedicated fiber, controlled reception, and optional bespoke office fit-out by our studio.',
    },
    highlights: {
      fr: ['Axe Institutionnel', 'Fibre & Sécurité 24/7', 'Aménagement Sur Mesure'],
      en: ['Central Business District', 'Fiber & 24/7 Security', 'Bespoke Fit-Out Ready'],
    },
  },
];
