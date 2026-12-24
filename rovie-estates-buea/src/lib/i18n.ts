import type { GuestOrigin, Language } from "./apartments";

export interface Dictionary {
  nav: {
    residences: string;
    lifestyle: string;
    extendedStay: string;
    track: string;
    location: string;
    adminPortal: string;
    reserveCta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    statRatingLabel: string;
    statRatingSub: string;
    statSavingsValue: string;
    statSavingsLabel: string;
    statSecurityValue: string;
    statSecurityLabel: string;
    statDirectValue: string;
    statDirectLabel: string;
  };
  lifestyle: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      key: string;
      title: string;
      description: string;
    }[];
  };
  residences: {
    eyebrow: string;
    title: string;
    subtitle: string;
    perNight: string;
    maxGuests: string;
    selectCta: string;
    selectedLabel: string;
    longStayNote: string;
    rateNote: string;
  };
  extendedStay: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tiers: {
      range: string;
      badge: string;
      title: string;
      desc: string;
    }[];
    pillars: {
      title: string;
      desc: string;
    }[];
    cta: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    apartmentLabel: string;
    checkInLabel: string;
    checkOutLabel: string;
    guestsLabel: string;
    guestSingular: string;
    guestPlural: string;
    originLabel: string;
    originLabels: Record<GuestOrigin, string>;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    spaAddonTitle: string;
    spaAddonDesc: string;
    specialRequestsLabel: string;
    specialRequestsPlaceholder: string;
    submitCta: string;
    submittingCta: string;
    summaryTitle: string;
    nightsLabel: string;
    nightlyRateLabel: string;
    subtotalLabel: string;
    discountLabel: string;
    spaIncludedNote: string;
    totalLabel: string;
    directAssurance: string;
    unlockTip7: string;
    unlockTip21: string;
    unlockedSavings: string;
    confirmedBadge: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    bookingCodeLabel: string;
    copyCode: string;
    copied: string;
    whatsappCta: string;
    bookAnother: string;
    invalidDates: string;
  };
  tracker: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholder: string;
    searchCta: string;
    searching: string;
    demoLabel: string;
    notFound: string;
    guestLabel: string;
    residenceLabel: string;
    datesLabel: string;
    originLabel: string;
    totalLabel: string;
    spaBadge: string;
    discountBadge: string;
    statusLabels: Record<string, string>;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    primaryLineLabel: string;
    secondaryLineLabel: string;
    emailLabel: string;
    openMapsCta: string;
    landmarksTitle: string;
    landmarks: string[];
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    phoneLabel: string;
    emailFieldLabel: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendCta: string;
    sendingCta: string;
    sentSuccess: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    directDesk: string;
    rights: string;
    whatsappFloat: string;
  };
  admin: {
    badge: string;
    title: string;
    subtitle: string;
    backToSite: string;
    pinTitle: string;
    pinSubtitle: string;
    pinHint: string;
    pinPlaceholder: string;
    unlockCta: string;
    unlocking: string;
    signOut: string;
    refresh: string;
    kpiBookings: string;
    kpiRevenue: string;
    kpiDiaspora: string;
    kpiInquiries: string;
    tabBookings: string;
    tabInquiries: string;
    searchPlaceholder: string;
    filterAll: string;
    noBookings: string;
    noInquiries: string;
    actions: {
      confirm: string;
      checkIn: string;
      complete: string;
      cancel: string;
      markReplied: string;
      markResolved: string;
    };
  };
}

export const DICTIONARIES: Record<Language, Dictionary> = {
  en: {
    nav: {
      residences: "Residences",
      lifestyle: "Lifestyle",
      extendedStay: "Extended Stay",
      track: "Track Booking",
      location: "Location & Contact",
      adminPortal: "Owner Portal",
      reserveCta: "Reserve Direct",
    },
    hero: {
      badge:
        "4.3 ★ · 5050 Rovie Street, Behind Molyko Police Station · Mount Cameroon Views",
      titleLine1: "Elevated Serviced Living",
      titleLine2: "Beneath Mount Cameroon.",
      subtitle:
        "Spacious, fully equipped apart-hotel residences in quiet Molyko, Buea — crafted for returning diaspora, families, and NGO or corporate delegations who value privacy, full kitchens, wellness amenities, and direct rates.",
      primaryCta: "Reserve Direct & Save",
      secondaryCta: "Explore Residences",
      statRatingLabel: "Google Maps Rating",
      statRatingSub: "Verified guest hospitality",
      statSavingsValue: "10–20%",
      statSavingsLabel: "Automatic Extended-Stay Off",
      statSecurityValue: "24/7",
      statSecurityLabel: "Front Desk & Secure Compound",
      statDirectValue: "0% OTA",
      statDirectLabel: "Direct Rate Guarantee",
    },
    lifestyle: {
      eyebrow: "Complete Apart-Hotel Lifestyle",
      title: "Everything of a Five-Star Stay, With the Freedom of Home",
      subtitle:
        "Every Rovie Estates residence balances self-catering autonomy with full hospitality amenities across our Molyko estate.",
      items: [
        {
          key: "kitchen",
          title: "Full Kitchen & In-Unit Washer",
          description:
            "Cook on your own schedule with modern appliances, generous living lounges, Smart TVs, and private in-unit washing machines.",
        },
        {
          key: "rooftop",
          title: "Rooftop Terrace & Bar",
          description:
            "Unwind above Buea with crisp mountain air, evening cocktails, and sweeping views toward Mount Cameroon.",
        },
        {
          key: "pool",
          title: "Pool, Hot Tub & Fitness Gym",
          description:
            "Maintain your routine with access to our refreshing swimming pool, relaxing hot tub, and fully equipped fitness gym.",
        },
        {
          key: "spa",
          title: "Spa Packages, Restaurant & Pool Table",
          description:
            "Enjoy freshly prepared Cameroonian and continental dining on-site, curated spa & wellness treatments, and our social pool-table lounge.",
        },
        {
          key: "security",
          title: "24h Front Desk, Wi-Fi & Free Parking",
          description:
            "Peace of mind on quiet 5050 Rovie Street directly behind Molyko Police Station, with complimentary gated parking and high-speed Wi-Fi.",
        },
        {
          key: "direct",
          title: "Direct Booking Saves OTA Fees",
          description:
            "Reserve straight with our Buea desk for transparent XAF & EUR rates, instant WhatsApp confirmation, and automatic 10%–20% long-stay savings.",
        },
      ],
    },
    residences: {
      eyebrow: "Serviced Residences",
      title: "Four Architectural Tiers for Every Stay",
      subtitle:
        "All rates are server-authoritative direct tariffs in XAF with transparent EUR reference pricing (1 EUR = 655.957 XAF).",
      perNight: "/ night",
      maxGuests: "Up to {count} guests",
      selectCta: "Select Apartment",
      selectedLabel: "Selected for Booking",
      longStayNote: "7+ nights: -10% · 21+ nights: -20% applied automatically",
      rateNote: "Direct apart-hotel tariff · Zero third-party platform markup",
    },
    extendedStay: {
      eyebrow: "Diaspora, Family & NGO Stays",
      title: "Stay Longer in Buea, Save Automatically",
      subtitle:
        "Whether returning home for family celebrations, leading an NGO field mission near CUIB, or working remotely beneath Mount Cameroon, Rovie Estates rewards longer stays immediately at checkout.",
      tiers: [
        {
          range: "1 – 6 Nights",
          badge: "Direct Rate",
          title: "Short & Weekend Escapes",
          desc: "Zero OTA commissions, complimentary Wi-Fi, gated parking, and 24-hour front desk support.",
        },
        {
          range: "7 – 20 Nights",
          badge: "Save 10%",
          title: "Weekly & Diaspora Stays",
          desc: "10% automatic reduction applied directly in your booking summary—perfect for family visits and project weeks.",
        },
        {
          range: "21+ Nights",
          badge: "Save 20%",
          title: "Monthly & NGO Delegations",
          desc: "20% automatic reduction with in-unit laundry, full kitchens, and corporate-ready invoicing for teams.",
        },
      ],
      pillars: [
        {
          title: "Diaspora Comfort Without Compromise",
          desc: "Transparent EUR and XAF quotes, WhatsApp confirmation before you board, and serene bedrooms ready on arrival.",
        },
        {
          title: "Quiet, Secure Molyko Address",
          desc: "Located behind Molyko Police Station and minutes from CUIB, banking corridors, and Buea's highland landmarks.",
        },
        {
          title: "Wellness & Social Spaces On-Site",
          desc: "Transition seamlessly from work to relaxation with our rooftop bar, restaurant, gym, pool, hot tub, and spa packages.",
        },
      ],
      cta: "Calculate Your Stay Savings",
    },
    booking: {
      eyebrow: "Direct Reservation Engine",
      title: "Reserve Your Residence in Seconds",
      subtitle:
        "Instant booking reference generated directly in our front-desk system — zero booking fees, automatic extended-stay savings, and 1-click WhatsApp confirmation.",
      apartmentLabel: "Select Residence Tier",
      checkInLabel: "Check-In Date",
      checkOutLabel: "Check-Out Date",
      guestsLabel: "Number of Guests",
      guestSingular: "Guest",
      guestPlural: "Guests",
      originLabel: "Guest Profile / Origin",
      originLabels: {
        Cameroon: "Cameroon",
        "Diaspora / International": "Diaspora / International",
        "NGO / Corporate": "NGO / Corporate",
      },
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "e.g. Dr. Ngwane Mbella",
      phoneLabel: "WhatsApp / Phone Number",
      phonePlaceholder: "e.g. +237 6 77 00 00 00 or +44 / +1",
      emailLabel: "Email Address (Optional)",
      emailPlaceholder: "For invoice or itinerary copy",
      spaAddonTitle: "Add Spa & Wellness / Fitness Gym Package Inquiry",
      spaAddonDesc:
        "Flag our concierge to prepare tailored spa treatments, hot tub sessions, and priority fitness gym access for your arrival.",
      specialRequestsLabel: "Special Requests (Optional)",
      specialRequestsPlaceholder:
        "Airport pickup coordination from Douala, late arrival time, high-floor Mount Cameroon view preference, corporate invoice details...",
      submitCta: "Confirm Direct Reservation",
      submittingCta: "Securing Your Residence...",
      summaryTitle: "Live Direct Rate Summary",
      nightsLabel: "Length of Stay",
      nightlyRateLabel: "Direct Nightly Rate",
      subtotalLabel: "Residence Subtotal",
      discountLabel: "Extended-Stay Savings",
      spaIncludedNote: "Spa & Wellness / Gym package preference flagged",
      totalLabel: "Total Direct Rate",
      directAssurance:
        "Direct Rovie Estates tariff · No hidden OTA fees · Confirm instantaneously via WhatsApp.",
      unlockTip7:
        "Add {n} more night(s) to automatically unlock 10% extended-stay savings.",
      unlockTip21:
        "Add {n} more night(s) to upgrade from 10% to 20% monthly-stay savings.",
      unlockedSavings: "Maximum 20% extended-stay rate unlocked!",
      confirmedBadge: "Direct Reservation Recorded",
      confirmedTitle: "Your Buea Residence Is Reserved",
      confirmedSubtitle:
        "Save your booking code below to track live confirmation status anytime, or send your one-click WhatsApp confirmation directly to our Molyko front desk.",
      bookingCodeLabel: "Booking Reference Code",
      copyCode: "Copy Code",
      copied: "Copied",
      whatsappCta: "1-Click WhatsApp Confirmation (+237 6 77 13 63 30)",
      bookAnother: "Make Another Reservation",
      invalidDates: "Check-out must be at least 1 night after check-in.",
    },
    tracker: {
      eyebrow: "Live Reservation Lookup",
      title: "Track Your Booking Status",
      subtitle:
        "Enter your Rovie Estates reference code (e.g. RVE-2026-1001) to view real-time confirmation status from our reception desk.",
      placeholder: "Enter code (e.g. RVE-2026-1001)",
      searchCta: "Track Status",
      searching: "Checking...",
      demoLabel: "Try sample codes:",
      notFound:
        "We could not find a reservation matching that code. Please verify your reference or message our front desk on WhatsApp.",
      guestLabel: "Guest",
      residenceLabel: "Residence",
      datesLabel: "Stay Dates",
      originLabel: "Guest Profile",
      totalLabel: "Total Direct Rate",
      spaBadge: "Spa & Gym Package Requested",
      discountBadge: "-{pct}% Extended Stay",
      statusLabels: {
        pending: "Pending Desk Confirmation",
        confirmed: "Confirmed",
        checked_in: "Checked In",
        completed: "Stay Completed",
        cancelled: "Cancelled",
      },
    },
    location: {
      eyebrow: "Molyko, Buea · South West Region",
      title: "Quietly Positioned Behind Molyko Police Station",
      subtitle:
        "Enjoy peaceful, secure highland living just moments from CUIB, Molyko's commercial hub, and scenic vistas of Mount Cameroon.",
      addressLabel: "Street Address",
      primaryLineLabel: "Primary WhatsApp & Reservations",
      secondaryLineLabel: "Secondary Reception Line",
      emailLabel: "Direct Email",
      openMapsCta: "Open in Google Maps",
      landmarksTitle: "Neighborhood & Access Highlights",
      landmarks: [
        "Directly behind Molyko Police Station — calm, highly secure street",
        "Minutes from CUIB (Catholic University Institute of Buea)",
        "Convenient access to Molyko commercial avenue, banks & eateries",
        "Panoramic Mount Cameroon views from balconies & rooftop terrace",
      ],
      formTitle: "Send a Direct Inquiry",
      formSubtitle:
        "Planning a diaspora family gathering, NGO delegation block, or long-term relocation? Message our management team directly.",
      nameLabel: "Full Name",
      phoneLabel: "Phone / WhatsApp",
      emailFieldLabel: "Email (Optional)",
      subjectLabel: "Subject",
      subjectPlaceholder:
        "e.g. Corporate / NGO delegation rates or airport transfer",
      messageLabel: "Message",
      messagePlaceholder:
        "Tell us your travel dates, number of apartments needed, or questions about our facilities...",
      sendCta: "Send Inquiry to Management",
      sendingCta: "Sending Inquiry...",
      sentSuccess:
        "Thank you! Your message has been received by the Rovie Estates desk. We will respond promptly via WhatsApp or email.",
    },
    footer: {
      tagline:
        "Modern home-away-from-home serviced apartments in Molyko, Buea with Mount Cameroon views, full kitchens, rooftop terrace, pool, gym, and 24-hour hospitality.",
      quickLinks: "Explore",
      directDesk: "24-Hour Front Desk",
      rights: "All rights reserved.",
      whatsappFloat: "WhatsApp Desk",
    },
    admin: {
      badge: "Rovie Estates · Management Portal",
      title: "Apart-Hotel Operations Dashboard",
      subtitle:
        "Real-time bookings, extended-stay revenue in XAF & EUR, guest origin insights, and direct inquiry inbox.",
      backToSite: "Back to Website",
      pinTitle: "Manager Access Required",
      pinSubtitle:
        "Enter the Rovie Estates front-desk manager PIN to view live reservations and update guest statuses.",
      pinHint: "Demo PIN: 2370",
      pinPlaceholder: "Enter Manager PIN",
      unlockCta: "Unlock Dashboard",
      unlocking: "Verifying PIN...",
      signOut: "Lock Portal",
      refresh: "Refresh Data",
      kpiBookings: "Total Reservations",
      kpiRevenue: "Active & Confirmed Revenue",
      kpiDiaspora: "Diaspora & NGO Stays",
      kpiInquiries: "Direct Inquiries",
      tabBookings: "Reservations",
      tabInquiries: "Inquiries Inbox",
      searchPlaceholder: "Search by code, guest name, phone, or apartment...",
      filterAll: "All",
      noBookings: "No reservations match your current filter.",
      noInquiries: "No inquiries have been submitted yet.",
      actions: {
        confirm: "Confirm",
        checkIn: "Check In",
        complete: "Complete",
        cancel: "Cancel",
        markReplied: "Mark Replied",
        markResolved: "Resolve",
      },
    },
  },
  fr: {
    nav: {
      residences: "Résidences",
      lifestyle: "Art de Vivre",
      extendedStay: "Long Séjour",
      track: "Suivi Réservation",
      location: "Accès & Contact",
      adminPortal: "Espace Gérant",
      reserveCta: "Réserver en Direct",
    },
    hero: {
      badge:
        "4.3 ★ · 5050 Rovie Street, Derrière le Commissariat de Molyko · Vue Mont Cameroun",
      titleLine1: "Résidences Meublées d'Exception",
      titleLine2: "Au Pied du Mont Cameroun.",
      subtitle:
        "Appartements hôteliers spacieux et entièrement équipés au calme à Molyko, Buea — pensés pour la diaspora, les familles et les délégations ONG ou entreprises recherchant intimité, cuisine équipée, bien-être et tarifs directs.",
      primaryCta: "Réserver en Direct & Économiser",
      secondaryCta: "Découvrir les Résidences",
      statRatingLabel: "Note Google Maps",
      statRatingSub: "Hospitalité vérifiée",
      statSavingsValue: "10–20%",
      statSavingsLabel: "Remise Automatique Long Séjour",
      statSecurityValue: "24h/24",
      statSecurityLabel: "Réception & Résidence Sécurisée",
      statDirectValue: "0% OTA",
      statDirectLabel: "Tarif Direct Garanti",
    },
    lifestyle: {
      eyebrow: "Art de Vivre Appart-Hôtel Complet",
      title: "Le Confort d'un Grand Hôtel, la Liberté d'un Chez-Soi",
      subtitle:
        "Chaque résidence Rovie Estates réunit l'autonomie d'un appartement équipé et les prestations complètes de notre établissement à Molyko.",
      items: [
        {
          key: "kitchen",
          title: "Cuisine Complète & Lave-Linge Privatif",
          description:
            "Cuisinez à votre rythme grâce à des appareils modernes, salons spacieux, Smart TV et machine à laver dans l'appartement.",
        },
        {
          key: "rooftop",
          title: "Terrasse Rooftop & Bar",
          description:
            "Détendez-vous en hauteur dans la fraîcheur de Buea autour d'un verre face au panorama du Mont Cameroun.",
        },
        {
          key: "pool",
          title: "Piscine, Jacuzzi & Salle de Sport",
          description:
            "Gardez le rythme grâce à l'accès piscine, bain à remous relaxant et salle de fitness équipée sur place.",
        },
        {
          key: "spa",
          title: "Forfaits Spa, Restaurant & Billard",
          description:
            "Savourez une cuisine camerounaise et internationale au restaurant, profitez du spa & bien-être et de notre espace billard.",
        },
        {
          key: "security",
          title: "Réception 24h/24, Wi-Fi & Parking Gratuit",
          description:
            "Sérénité absolue au 5050 Rovie Street, juste derrière le commissariat de Molyko, avec parking sécurisé gratuit et Wi-Fi rapide.",
        },
        {
          key: "direct",
          title: "Réservation Directe Sans Frais OTA",
          description:
            "Réservez directement auprès de notre réception à Buea : tarifs clairs en XAF et EUR, confirmation WhatsApp immédiate et remises de 10 % à 20 %.",
        },
      ],
    },
    residences: {
      eyebrow: "Nos Résidences Meublées",
      title: "Quatre Catégories pour Chaque Séjour",
      subtitle:
        "Tarifs officiels directs en XAF avec conversion transparente en EUR (1 EUR = 655,957 XAF).",
      perNight: "/ nuit",
      maxGuests: "Jusqu'à {count} pers.",
      selectCta: "Choisir cet Appartement",
      selectedLabel: "Sélectionné",
      longStayNote: "7+ nuits : -10 % · 21+ nuits : -20 % appliqués automatiquement",
      rateNote: "Tarif direct appart-hôtel · Aucune commission plateforme",
    },
    extendedStay: {
      eyebrow: "Séjours Diaspora, Familles & ONG",
      title: "Prolongez Votre Séjour à Buea, Économisez Automatiquement",
      subtitle:
        "Pour un retour en famille, une mission ONG près de la CUIB ou un séjour professionnel face au Mont Cameroun, Rovie Estates applique immédiatement ses tarifs dégressifs.",
      tiers: [
        {
          range: "1 – 6 Nuits",
          badge: "Tarif Direct",
          title: "Escapades & Voyages d'Affaires",
          desc: "Zéro commission OTA, Wi-Fi gratuit, parking sécurisé et réception disponible 24h/24.",
        },
        {
          range: "7 – 20 Nuits",
          badge: "-10 % Automatique",
          title: "Séjours Semaine & Diaspora",
          desc: "10 % de remise immédiate calculée sur votre réservation — idéal pour les visites familiales et missions.",
        },
        {
          range: "21+ Nuits",
          badge: "-20 % Automatique",
          title: "Séjours Mensuels & Délégations ONG",
          desc: "20 % de remise automatique avec lave-linge privatif, cuisine équipée et facturation entreprise/ONG.",
        },
      ],
      pillars: [
        {
          title: "Le Standard Attendu par la Diaspora",
          desc: "Devis clairs en EUR et XAF, confirmation WhatsApp avant votre vol et chambres préparées avec soin.",
        },
        {
          title: "Adresse Calme & Sécurisée à Molyko",
          desc: "Situé juste derrière le commissariat de Molyko, à quelques minutes de la CUIB et des axes clés de Buea.",
        },
        {
          title: "Bien-Être & Détente Sur Place",
          desc: "Passez du travail à la détente : bar rooftop, restaurant, salle de sport, piscine, jacuzzi et soins spa.",
        },
      ],
      cta: "Calculer Mes Économies",
    },
    booking: {
      eyebrow: "Moteur de Réservation Directe",
      title: "Réservez Votre Appartement en Quelques Secondes",
      subtitle:
        "Code de réservation généré immédiatement dans notre registre de réception — zéro frais cachés, remises long séjour automatiques et confirmation WhatsApp en 1 clic.",
      apartmentLabel: "Choisir la Résidence",
      checkInLabel: "Date d'Arrivée",
      checkOutLabel: "Date de Départ",
      guestsLabel: "Nombre de Voyageurs",
      guestSingular: "Personne",
      guestPlural: "Personnes",
      originLabel: "Profil / Provenance du Client",
      originLabels: {
        Cameroon: "Cameroun",
        "Diaspora / International": "Diaspora / International",
        "NGO / Corporate": "ONG / Entreprise",
      },
      fullNameLabel: "Nom Complet",
      fullNamePlaceholder: "ex. Dr. Ngwane Mbella",
      phoneLabel: "Numéro WhatsApp / Téléphone",
      phonePlaceholder: "ex. +237 6 77 00 00 00 ou +33 / +44",
      emailLabel: "Adresse Email (Optionnel)",
      emailPlaceholder: "Pour copie de facture ou itinéraire",
      spaAddonTitle: "Ajouter une Demande Forfait Spa & Bien-Être / Gym",
      spaAddonDesc:
        "Prévenez notre conciergerie afin de préparer vos soins spa, séances jacuzzi et accès prioritaire à la salle de sport dès votre arrivée.",
      specialRequestsLabel: "Demandes Particulières (Optionnel)",
      specialRequestsPlaceholder:
        "Transfert aéroport depuis Douala, arrivée tardive, préférence vue Mont Cameroun, facturation ONG/entreprise...",
      submitCta: "Confirmer la Réservation Directe",
      submittingCta: "Enregistrement en cours...",
      summaryTitle: "Récapitulatif Tarif Direct",
      nightsLabel: "Durée du Séjour",
      nightlyRateLabel: "Tarif Direct / Nuit",
      subtotalLabel: "Sous-total Résidence",
      discountLabel: "Remise Long Séjour",
      spaIncludedNote: "Préférence Forfait Spa & Salle de Sport signalée",
      totalLabel: "Total Tarif Direct",
      directAssurance:
        "Tarif direct Rovie Estates · Sans frais OTA · Confirmation instantanée sur WhatsApp.",
      unlockTip7:
        "Ajoutez {n} nuit(s) pour débloquer automatiquement 10 % de remise long séjour.",
      unlockTip21:
        "Ajoutez {n} nuit(s) pour passer de 10 % à 20 % de remise mensuelle.",
      unlockedSavings: "Remise maximale de 20 % appliquée !",
      confirmedBadge: "Réservation Directe Enregistrée",
      confirmedTitle: "Votre Résidence à Buea Est Réservée",
      confirmedSubtitle:
        "Conservez votre code ci-dessous pour suivre le statut en temps réel, ou envoyez votre confirmation WhatsApp en 1 clic à notre réception de Molyko.",
      bookingCodeLabel: "Code de Réservation",
      copyCode: "Copier le Code",
      copied: "Copié",
      whatsappCta: "Confirmation WhatsApp 1-Clic (+237 6 77 13 63 30)",
      bookAnother: "Faire une Autre Réservation",
      invalidDates:
        "La date de départ doit être au moins 1 nuit après l'arrivée.",
    },
    tracker: {
      eyebrow: "Suivi en Temps Réel",
      title: "Consulter l'État de Votre Réservation",
      subtitle:
        "Saisissez votre référence Rovie Estates (ex. RVE-2026-1001) pour consulter le statut actualisé par notre réception.",
      placeholder: "Entrez votre code (ex. RVE-2026-1001)",
      searchCta: "Vérifier",
      searching: "Recherche...",
      demoLabel: "Codes de démonstration :",
      notFound:
        "Aucune réservation trouvée pour ce code. Vérifiez votre référence ou contactez notre réception sur WhatsApp.",
      guestLabel: "Client",
      residenceLabel: "Résidence",
      datesLabel: "Dates du Séjour",
      originLabel: "Profil Client",
      totalLabel: "Total Tarif Direct",
      spaBadge: "Forfait Spa / Gym Demandé",
      discountBadge: "-{pct} % Long Séjour",
      statusLabels: {
        pending: "En Attente de Confirmation",
        confirmed: "Confirmée",
        checked_in: "Client Enregistré",
        completed: "Séjour Terminé",
        cancelled: "Annulée",
      },
    },
    location: {
      eyebrow: "Molyko, Buea · Région du Sud-Ouest",
      title: "Au Calme Derrière le Commissariat de Molyko",
      subtitle:
        "Profitez d'un environnement paisible et sécurisé à quelques minutes de la CUIB, du centre de Molyko et face au Mont Cameroun.",
      addressLabel: "Adresse Exacte",
      primaryLineLabel: "WhatsApp Principal & Réservations",
      secondaryLineLabel: "Ligne Secondaire Réception",
      emailLabel: "Email Direct",
      openMapsCta: "Ouvrir dans Google Maps",
      landmarksTitle: "Points de Repère & Accessibilité",
      landmarks: [
        "Juste derrière le commissariat de Molyko — rue calme et très sécurisée",
        "À quelques minutes de la CUIB (Catholic University Institute of Buea)",
        "Proche des banques, restaurants et commerces de Molyko",
        "Vue panoramique sur le Mont Cameroun depuis les balcons et le rooftop",
      ],
      formTitle: "Envoyer une Demande Directe",
      formSubtitle:
        "Séjour familial de la diaspora, hébergement d'équipe ONG ou location longue durée ? Écrivez directement à notre direction.",
      nameLabel: "Nom Complet",
      phoneLabel: "Téléphone / WhatsApp",
      emailFieldLabel: "Email (Optionnel)",
      subjectLabel: "Objet",
      subjectPlaceholder:
        "ex. Tarifs délégation ONG ou transfert depuis Douala",
      messageLabel: "Message",
      messagePlaceholder:
        "Indiquez vos dates, le nombre d'appartements souhaités ou toute question sur nos équipements...",
      sendCta: "Envoyer à la Direction",
      sendingCta: "Envoi en cours...",
      sentSuccess:
        "Merci ! Votre message a bien été transmis à l'équipe Rovie Estates. Nous vous répondrons rapidement par WhatsApp ou email.",
    },
    footer: {
      tagline:
        "Appartements meublés modernes à Molyko, Buea avec vue Mont Cameroun, cuisines équipées, terrasse rooftop, piscine, salle de sport et réception 24h/24.",
      quickLinks: "Navigation",
      directDesk: "Réception 24h/24",
      rights: "Tous droits réservés.",
      whatsappFloat: "WhatsApp Réception",
    },
    admin: {
      badge: "Rovie Estates · Portail Direction",
      title: "Tableau de Bord Appart-Hôtel",
      subtitle:
        "Suivi en temps réel des réservations, revenus long séjour en XAF & EUR, profils diaspora/ONG et boîte de demandes.",
      backToSite: "Retour au Site",
      pinTitle: "Accès Gérant Protégé",
      pinSubtitle:
        "Saisissez le code PIN de direction Rovie Estates pour consulter les réservations et mettre à jour les statuts.",
      pinHint: "Code Démo : 2370",
      pinPlaceholder: "Code PIN Direction",
      unlockCta: "Déverrouiller",
      unlocking: "Vérification...",
      signOut: "Verrouiller",
      refresh: "Actualiser",
      kpiBookings: "Total Réservations",
      kpiRevenue: "Revenus Confirmés & Actifs",
      kpiDiaspora: "Séjours Diaspora & ONG",
      kpiInquiries: "Demandes Directes",
      tabBookings: "Réservations",
      tabInquiries: "Boîte de Demandes",
      searchPlaceholder: "Rechercher par code, nom, téléphone ou résidence...",
      filterAll: "Tous",
      noBookings: "Aucune réservation ne correspond à ce filtre.",
      noInquiries: "Aucune demande reçue pour le moment.",
      actions: {
        confirm: "Confirmer",
        checkIn: "Check-In",
        complete: "Terminer",
        cancel: "Annuler",
        markReplied: "Répondu",
        markResolved: "Résolu",
      },
    },
  },
};
