export const BUSINESS_SLUG = "midas-touch-optic" as const;

export const OPTIC_INFO = {
  name: "Midas Touch Optic Center",
  shortName: "Midas Touch",
  tagline: "Clinical Ophthalmology & Bespoke Eyewear Atelier",
  locationBadge:
    "Upstairs in the Green Building · Opposite Former Police Station, Malingo Street, Molyko",
  fullAddress:
    "Upstairs in the Green Building, Opposite Former Police Station, Malingo Street, Molyko, Buea, South West Region, Cameroon",
  cityRegion: "Molyko, Buea · South West Region, Cameroon",
  whatsappDisplay: "+237 6 78 90 89 62",
  whatsappDigits: "237678908962",
  whatsappUrl: "https://wa.me/237678908962",
  altPhoneDisplay: "+237 6 50 80 19 91",
  altPhoneHref: "tel:+237650801991",
  primaryPhoneHref: "tel:+237678908962",
  demoTrackerCode: "MTO-2026-2501",
  demoAdminPin: "2370",
  hours: [
    { days: "Tuesday – Friday", time: "9:00 AM – 6:00 PM", open: true },
    { days: "Saturday", time: "9:00 AM – 4:00 PM", open: true },
    { days: "Sunday & Monday", time: "Closed", open: false },
  ],
} as const;

export interface OpticService {
  id: string;
  title: string;
  category: string;
  feeXaf: number;
  duration: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export const OPTIC_SERVICES: readonly OpticService[] = [
  {
    id: "eye-exam-consultation",
    title: "Precision Eye Exam & Ophthalmology Consultation",
    category: "Clinical Diagnostics",
    feeXaf: 10000,
    duration: "30–40 min",
    summary:
      "Comprehensive visual acuity testing, auto-refraction, ocular health screening, and a verified optical prescription.",
    highlights: [
      "Digital refraction & acuity profiling",
      "Anterior & ocular health check",
      "Written lens prescription included",
    ],
  },
  {
    id: "eye-exam-frame-fitting",
    title: "Precision Eye Exam & Prescription Frame Fitting",
    category: "Exam & Styling",
    feeXaf: 15000,
    duration: "45–60 min",
    summary:
      "Full clinical eye examination paired with one-on-one pupillary distance measurement and personalized frame curation.",
    highlights: [
      "Complete ophthalmology consultation",
      "Pupillary distance & optical centering",
      "Curated face-shape frame styling",
    ],
    featured: true,
  },
  {
    id: "blue-light-computer-glasses",
    title: "Blue-Light Anti-Glare Computer Glasses Package",
    category: "Digital Eye Relief",
    feeXaf: 35000,
    duration: "Same day – 24 hrs",
    summary:
      "Tailored for university scholars, engineers, and professionals seeking crisp screen clarity and reduced digital eye strain.",
    highlights: [
      "Blue-light filtering anti-reflective coating",
      "Lightweight modern optical frame",
      "Protective hard case & microfiber cloth",
    ],
  },
  {
    id: "designer-prescription-eyewear",
    title: "Designer Prescription Eyewear & Single-Vision Lenses",
    category: "Boutique Eyewear",
    feeXaf: 45000,
    duration: "24–48 hrs",
    summary:
      "Signature acetate or brushed-metal designer frames custom-mounted with scratch-resistant single-vision prescription lenses.",
    highlights: [
      "Boutique designer frame selection",
      "Precision-edged single-vision lenses",
      "Anti-scratch & UV400 protection",
    ],
    featured: true,
  },
  {
    id: "photochromic-transitions-upgrade",
    title: "Photochromic / Sun-Adaptive Transitions Lens Upgrade",
    category: "Sun-Adaptive Optics",
    feeXaf: 65000,
    duration: "48 hrs",
    summary:
      "Seamless indoor-to-outdoor lenses that remain crystal clear inside and darken rapidly under Buea's mountain sun.",
    highlights: [
      "Rapid UV-activated tint adaptation",
      "100% UVA & UVB outdoor defense",
      "Anti-glare night driving clarity",
    ],
  },
  {
    id: "eyewear-repair-maintenance",
    title: "Eyewear Repair, Mounting & Maintenance Kit",
    category: "Optical Workshop",
    feeXaf: 5000,
    duration: "15–30 min",
    summary:
      "Precision temple realignment, screw and nose-pad replacement, ultrasonic frame cleaning, and take-home lens care kit.",
    highlights: [
      "Ultrasonic deep frame cleaning",
      "Hinge, screw & nose-pad restoration",
      "Anti-static spray & microfiber kit",
    ],
  },
] as const;

export const OPTICAL_PILLARS = [
  {
    label: "01 / Clinical Diagnostics",
    title: "Precision Refraction",
    description:
      "Thorough visual acuity and ophthalmology screenings tailored to every stage of life.",
  },
  {
    label: "02 / Curated Atelier",
    title: "Designer Silhouettes",
    description:
      "Hand-selected acetate, titanium, and minimalist frames fitted to your exact facial geometry.",
  },
  {
    label: "03 / Lens Engineering",
    title: "Blue-Light & Transitions",
    description:
      "Anti-glare digital coatings and sun-adaptive photochromic lenses crafted for everyday comfort.",
  },
  {
    label: "04 / Molyko Workshop",
    title: "Mounting & Aftercare",
    description:
      "On-site lens mounting, frame alignment, and lifetime optical adjustments on Malingo Street.",
  },
] as const;

export const APPOINTMENT_TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
] as const;

export const VISIT_TYPES = [
  "New Patient",
  "Returning Patient",
  "Frame & Lens Fitting",
  "Urgent Repair",
] as const;

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-CM").format(amount)} XAF`;
}

export function getServiceByTitle(title: string): OpticService | undefined {
  return OPTIC_SERVICES.find(
    (service) => service.title.toLowerCase() === title.trim().toLowerCase()
  );
}

export function generateBookingCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `MTO-2026-${num}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${OPTIC_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
