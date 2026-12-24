import type { Locale } from './properties';

export interface SiteCopy {
  nav: {
    services: string;
    portfolio: string;
    concierge: string;
    tracker: string;
    contact: string;
    admin: string;
    bookViewing: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: Array<{ label: string; value: string }>;
  };
  pillars: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      number: string;
      title: string;
      description: string;
      tag: string;
    }>;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      rent: string;
      sale: string;
      design: string;
    };
    badgeRent: string;
    badgeSale: string;
    areaUnit: string;
    bedroomsLabel: string;
    officeLabel: string;
    parkingLabel: string;
    ctaViewing: string;
    verifiedLabel: string;
  };
  concierge: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabViewing: string;
    tabViewingDesc: string;
    tabManagement: string;
    tabManagementDesc: string;
    fields: {
      property: string;
      service: string;
      propertyLocation: string;
      propertyLocationPlaceholder: string;
      date: string;
      time: string;
      guests: string;
      origin: string;
      budget: string;
      budgetHint: string;
      name: string;
      phone: string;
      email: string;
      notes: string;
      notesPlaceholderViewing: string;
      notesPlaceholderManagement: string;
    };
    origins: string[];
    managementServices: string[];
    timeSlots: string[];
    submitViewing: string;
    submitManagement: string;
    submitting: string;
    successTitle: string;
    successSubtitle: string;
    codeLabel: string;
    whatsappCta: string;
    newRequest: string;
    trackDossierBtn: string;
  };
  tracker: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholder: string;
    searchBtn: string;
    searching: string;
    demoHint: string;
    notFound: string;
    labels: {
      code: string;
      status: string;
      type: string;
      client: string;
      selection: string;
      schedule: string;
      origin: string;
      budget: string;
      service: string;
    };
    kinds: {
      viewing: string;
      management: string;
    };
    statuses: Record<string, string>;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    officeTitle: string;
    accreditationTitle: string;
    accreditationBody: string;
    hoursLabel: string;
    hoursValue: string;
    directLineLabel: string;
    emailLabel: string;
    addressLabel: string;
    formTitle: string;
    nameLabel: string;
    phoneLabel: string;
    emailFieldLabel: string;
    subjectLabel: string;
    subjectOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
  };
  footer: {
    tagline: string;
    accreditationLine: string;
    navigationTitle: string;
    contactTitle: string;
    rights: string;
    adminLink: string;
  };
  whatsappFloating: {
    label: string;
    prefill: string;
  };
  admin: {
    eyebrow: string;
    title: string;
    subtitle: string;
    backToSite: string;
    pinTitle: string;
    pinSubtitle: string;
    pinPlaceholder: string;
    demoPinNotice: string;
    unlockBtn: string;
    unlocking: string;
    invalidPin: string;
    signOut: string;
    refresh: string;
    kpis: {
      totalRecords: string;
      viewings: string;
      management: string;
      inquiries: string;
    };
    tabs: {
      records: string;
      inquiries: string;
    };
    filters: {
      all: string;
      viewing: string;
      management: string;
    };
    columns: {
      code: string;
      client: string;
      selection: string;
      schedule: string;
      originBudget: string;
      status: string;
      actions: string;
    };
    actions: {
      confirm: string;
      inProgress: string;
      complete: string;
      cancel: string;
      markContacted: string;
      markResolved: string;
    };
    emptyRecords: string;
    emptyInquiries: string;
  };
}

export const COPY: Record<Locale, SiteCopy> = {
  fr: {
    nav: {
      services: 'Expertise',
      portfolio: 'Portfolio',
      concierge: 'Conciergerie',
      tracker: 'Suivi Dossier',
      contact: 'Contact',
      admin: 'Portail Agence',
      bookViewing: 'Visite Privée',
    },
    hero: {
      eyebrow: 'Agence Agréée MINHDU · 443 Rue Dominique Savio, Bonapriso, Douala',
      titleLine1: 'L’Immobilier de Prestige',
      titleLine2: '& l’Architecture Intérieure à Douala.',
      subtitle:
        'Transaction haut standing, gestion locative transparente pour propriétaires locaux et de la diaspora, promotion immobilière et design architectural sur mesure à Bonapriso, Bonanjo et Akwa.',
      primaryCta: 'Découvrir le Portfolio',
      secondaryCta: 'Réserver une Visite Privée',
      metrics: [
        { value: 'MINHDU', label: 'Agence Officiellement Agréée' },
        { value: 'Bonapriso', label: 'Siège Rue Dominique Savio' },
        { value: 'Diaspora 360°', label: 'Gestion Locative & Reporting' },
        { value: 'Sur Mesure', label: 'Architecture & Rénovation' },
      ],
    },
    pillars: {
      eyebrow: '01 — Nos Quatre Piliers',
      title: 'Une Maison Intégrée de l’Immobilier & du Design',
      subtitle:
        'De la sécurisation foncière à la livraison architecturale clés en main, chaque dossier bénéficie de la rigueur d’une agence inscrite au registre officiel du MINHDU.',
      items: [
        {
          number: '01',
          title: 'Achat & Location Prestige',
          description:
            'Sélection confidentielle d’appartements, duplex, villas contemporaines et plateaux professionnels à Bonapriso, Bonanjo et Akwa.',
          tag: 'Transactions Vérifiées',
        },
        {
          number: '02',
          title: 'Gestion Locative Diaspora',
          description:
            'Sélection rigoureuse des locataires, baux sécurisés, entretien technique et comptes-rendus mensuels pour propriétaires à Douala ou à l’étranger.',
          tag: 'Mandat Sérénité',
        },
        {
          number: '03',
          title: 'Promotion Immobilière',
          description:
            'Accompagnement d’investisseurs, études de rentabilité, structuration de programmes résidentiels et commercialisation haut de gamme.',
          tag: 'Investissement',
        },
        {
          number: '04',
          title: 'Design & Rénovation Architecturale',
          description:
            'Conception 3D, menuiserie sur mesure, marbrerie, éclairage architectural et maîtrise d’œuvre intégrale pour sublimer chaque espace.',
          tag: 'Studio Design',
        },
      ],
    },
    portfolio: {
      eyebrow: '02 — Portfolio Sélectionné',
      title: 'Biens d’Exception à Bonapriso, Bonanjo & Akwa',
      subtitle:
        'Chaque propriété est auditée sur le plan juridique, technique et architectural avant présentation. Affichez les prix en XAF ou en EUR en un clic.',
      filters: {
        all: 'Tous',
        rent: 'À Louer',
        sale: 'À Vendre',
        design: 'Design',
      },
      badgeRent: 'À Louer',
      badgeSale: 'À Vendre',
      areaUnit: 'm²',
      bedroomsLabel: 'chambres',
      officeLabel: 'Plateau pro',
      parkingLabel: 'places',
      ctaViewing: 'Demander une Visite',
      verifiedLabel: 'Dossier Vérifié MINHDU',
    },
    concierge: {
      eyebrow: '03 — Conciergerie Privée',
      title: 'Ouvrir un Dossier Visite, Gestion ou Design',
      subtitle:
        'Planifiez une visite privée sur place ou en visio, ou confiez-nous la gestion locative et la rénovation architecturale de votre patrimoine. Référence instantanée CID-2026.',
      tabViewing: 'Réserver une Visite Privée',
      tabViewingDesc: 'Accompagnement dédié à Bonapriso, Bonanjo & Akwa (sur place ou visite vidéo Diaspora).',
      tabManagement: 'Confier un Bien / Projet Design',
      tabManagementDesc: 'Mandat de gestion locative, mise en vente ou projet de design & rénovation clés en main.',
      fields: {
        property: 'Propriété ou Recherche Souhaitée',
        service: 'Type d’Accompagnement',
        propertyLocation: 'Bien & Quartier (ex. Villa Bonapriso, Appartement Akwa)',
        propertyLocationPlaceholder: 'Ex. Duplex 4 chambres à rénover — Bonapriso',
        date: 'Date Souhaitée',
        time: 'Créneau Horaire',
        guests: 'Nombre de Participants',
        origin: 'Profil / Résidence du Client',
        budget: 'Budget Estimatif (XAF)',
        budgetHint: 'Équivalent affiché selon la devise sélectionnée',
        name: 'Nom & Prénom',
        phone: 'Téléphone / WhatsApp',
        email: 'Adresse Email',
        notes: 'Précisions & Exigences',
        notesPlaceholderViewing: 'Souhaitez-vous une visite sur place ou en visioconférence WhatsApp ? Date d’entrée souhaitée...',
        notesPlaceholderManagement: 'Décrivez votre bien, nombre de pièces, objectif de rentabilité ou projet de rénovation...',
      },
      origins: [
        'Douala — Résident',
        'Yaoundé / Cameroun',
        'Diaspora — France & Europe',
        'Diaspora — Amérique du Nord',
        'Entreprise / Expatrié / Diplomatie',
      ],
      managementServices: [
        'Gestion Locative Diaspora & Locale',
        'Design & Rénovation Architecturale',
        'Mise en Vente / Mise en Location',
        'Promotion Immobilière & Conseil',
      ],
      timeSlots: ['09:00', '10:30', '12:00', '14:30', '16:00', '17:30'],
      submitViewing: 'Confirmer la Demande de Visite',
      submitManagement: 'Soumettre mon Dossier Patrimoine / Design',
      submitting: 'Enregistrement du dossier...',
      successTitle: 'Dossier Enregistré avec Succès',
      successSubtitle:
        'Un conseiller senior de Concept Immobilier & Design à Bonapriso prend en charge votre demande.',
      codeLabel: 'Votre Code Dossier Officiel',
      whatsappCta: 'Confirmer en 1 clic sur WhatsApp (+237 6 95 00 35 95)',
      newRequest: 'Nouvelle demande',
      trackDossierBtn: 'Suivre ce dossier',
    },
    tracker: {
      eyebrow: '04 — Suivi en Temps Réel',
      title: 'Consulter l’Avancement de Votre Dossier',
      subtitle:
        'Saisissez votre code de référence (format CID-2026-XXXX) pour vérifier instantanément le statut de votre visite privée, mandat de gestion ou étude architecturale.',
      placeholder: 'Ex. CID-2026-1801',
      searchBtn: 'Consulter',
      searching: 'Recherche...',
      demoHint: 'Dossiers de démonstration :',
      notFound: 'Aucun dossier trouvé pour ce code. Vérifiez la référence ou contactez notre bureau de Bonapriso.',
      labels: {
        code: 'Référence',
        status: 'Statut Actuel',
        type: 'Catégorie',
        client: 'Client',
        selection: 'Bien / Objet',
        schedule: 'Rendez-vous',
        origin: 'Origine Client',
        budget: 'Budget Déclaré',
        service: 'Prestation',
      },
      kinds: {
        viewing: 'Visite Privée',
        management: 'Gestion & Design',
      },
      statuses: {
        pending: 'En attente de confirmation',
        confirmed: 'Confirmé',
        in_progress: 'En cours de traitement',
        completed: 'Finalisé',
        cancelled: 'Annulé',
        new: 'Nouveau',
        contacted: 'Contacté',
        resolved: 'Traité',
      },
    },
    contact: {
      eyebrow: '05 — Bureau de Bonapriso',
      title: 'Rencontrer Notre Équipe à Douala',
      subtitle:
        'Nous vous accueillons sur rendez-vous au 443 Rue Dominique Savio (Primaire), au cœur de Bonapriso, ou à distance via visioconférence sécurisée.',
      officeTitle: 'Siège Social — Bonapriso, Douala',
      accreditationTitle: 'Agence Immobilière Agréée MINHDU',
      accreditationBody:
        'Concept Immobilier & Design figure au registre officiel du Ministère de l’Habitat et du Développement Urbain (MINHDU), garantissant conformité légale et transparence de chaque transaction.',
      hoursLabel: 'Horaires du Cabinet',
      hoursValue: 'Lun – Ven : 08h30 – 18h00 · Sam : 09h30 – 14h00',
      directLineLabel: 'Ligne Directe & WhatsApp',
      emailLabel: 'Courriel Officiel',
      addressLabel: 'Adresse',
      formTitle: 'Écrire à la Direction',
      nameLabel: 'Nom Complet',
      phoneLabel: 'Téléphone / WhatsApp',
      emailFieldLabel: 'Adresse Email',
      subjectLabel: 'Sujet de Votre Message',
      subjectOptions: [
        'Acquisition ou Location à Bonapriso / Bonanjo',
        'Mandat de Gestion Locative (Diaspora / Local)',
        'Projet d’Architecture Intérieure & Rénovation',
        'Partenariat & Promotion Immobilière',
      ],
      messageLabel: 'Votre Message',
      messagePlaceholder: 'Précisez votre besoin, vos disponibilités ou votre numéro WhatsApp...',
      submitBtn: 'Envoyer le Message',
      submitting: 'Envoi en cours...',
      successTitle: 'Message Transmis au Cabinet',
      successBody:
        'Merci pour votre confiance. Notre direction à Bonapriso vous répondra sous 24 heures ouvrées.',
      sendAnother: 'Envoyer un autre message',
    },
    footer: {
      tagline:
        'Cabinet d’immobilier haut standing, gestion locative diaspora, promotion et architecture intérieure à Bonapriso, Douala.',
      accreditationLine: 'Agence officiellement enregistrée au registre MINHDU — Douala, Cameroun.',
      navigationTitle: 'Navigation',
      contactTitle: 'Coordonnées Bonapriso',
      rights: 'Concept Immobilier & Design. Tous droits réservés.',
      adminLink: 'Portail Direction (/admin)',
    },
    whatsappFloating: {
      label: 'WhatsApp Privé',
      prefill:
        'Bonjour Concept Immobilier & Design, je souhaite échanger avec un conseiller au sujet d’un bien ou d’un projet à Douala.',
    },
    admin: {
      eyebrow: 'Espace Direction · Concept Immobilier & Design',
      title: 'Portail Agence & Suivi des Dossiers',
      subtitle: 'Pilotage des visites privées, mandats de gestion diaspora, projets design et messages clients.',
      backToSite: 'Retour au site',
      pinTitle: 'Accès Réservé à la Direction',
      pinSubtitle: 'Saisissez votre code PIN sécurisé pour accéder aux dossiers en temps réel.',
      pinPlaceholder: 'Code PIN',
      demoPinNotice: 'Code PIN Démo : 2370',
      unlockBtn: 'Déverrouiller le Portail',
      unlocking: 'Vérification...',
      invalidPin: 'Code PIN invalide ou accès refusé. Essayez le code PIN démo 2370.',
      signOut: 'Verrouiller',
      refresh: 'Actualiser',
      kpis: {
        totalRecords: 'Dossiers Actifs',
        viewings: 'Visites Privées',
        management: 'Gestion & Design',
        inquiries: 'Messages Reçus',
      },
      tabs: {
        records: 'Dossiers Clients',
        inquiries: 'Boîte de Réception',
      },
      filters: {
        all: 'Tous',
        viewing: 'Visite Privée',
        management: 'Gestion & Design',
      },
      columns: {
        code: 'Code Dossier',
        client: 'Client',
        selection: 'Bien / Service',
        schedule: 'Rendez-vous',
        originBudget: 'Origine & Budget',
        status: 'Statut',
        actions: 'Actions Rapides',
      },
      actions: {
        confirm: 'Confirmer',
        inProgress: 'En cours',
        complete: 'Finaliser',
        cancel: 'Annuler',
        markContacted: 'Contacté',
        markResolved: 'Traité',
      },
      emptyRecords: 'Aucun dossier enregistré pour ce filtre.',
      emptyInquiries: 'Aucun message client dans la boîte de réception.',
    },
  },
  en: {
    nav: {
      services: 'Expertise',
      portfolio: 'Portfolio',
      concierge: 'Concierge',
      tracker: 'Track Dossier',
      contact: 'Contact',
      admin: 'Agency Portal',
      bookViewing: 'Private Viewing',
    },
    hero: {
      eyebrow: 'MINHDU Accredited Agency · 443 Rue Dominique Savio, Bonapriso, Douala',
      titleLine1: 'Prestige Real Estate',
      titleLine2: '& Architectural Design in Douala.',
      subtitle:
        'High-standing sales & rentals, transparent property management for local and diaspora landlords, real estate development, and bespoke interior architecture across Bonapriso, Bonanjo, and Akwa.',
      primaryCta: 'Explore Portfolio',
      secondaryCta: 'Book a Private Viewing',
      metrics: [
        { value: 'MINHDU', label: 'Officially Registered Agency' },
        { value: 'Bonapriso', label: '443 Rue Dominique Savio' },
        { value: 'Diaspora 360°', label: 'Turnkey Property Management' },
        { value: 'Bespoke', label: 'Architecture & Renovation' },
      ],
    },
    pillars: {
      eyebrow: '01 — Four Core Pillars',
      title: 'An Integrated House of Real Estate & Design',
      subtitle:
        'From verified land titles to turnkey architectural renovations, every engagement is delivered with the legal rigor of a MINHDU-accredited Douala agency.',
      items: [
        {
          number: '01',
          title: 'Prestige Sales & Rentals',
          description:
            'Curated selection of luxury apartments, duplexes, contemporary villas, and executive commercial spaces across Bonapriso, Bonanjo, and Akwa.',
          tag: 'Verified Listings',
        },
        {
          number: '02',
          title: 'Diaspora Property Management',
          description:
            'Tenant vetting, compliant leases, preventive maintenance, and structured monthly reporting for landlords in Cameroon and abroad.',
          tag: 'Peace of Mind',
        },
        {
          number: '03',
          title: 'Real Estate Development',
          description:
            'Investor advisory, rental yield modeling, residential program structuring, and high-standing project commercialization.',
          tag: 'Advisory & Yield',
        },
        {
          number: '04',
          title: 'Architectural Design & Renovation',
          description:
            '3D spatial design, custom walnut millwork, natural stone stonework, architectural lighting, and full turnkey site supervision.',
          tag: 'Design Studio',
        },
      ],
    },
    portfolio: {
      eyebrow: '02 — Curated Portfolio',
      title: 'Signature Properties in Bonapriso, Bonanjo & Akwa',
      subtitle:
        'Every residence and office floor is legally and architecturally vetted before representation. Switch seamlessly between XAF and EUR pricing.',
      filters: {
        all: 'All',
        rent: 'For Rent',
        sale: 'For Sale',
        design: 'Design',
      },
      badgeRent: 'For Rent',
      badgeSale: 'For Sale',
      areaUnit: 'sqm',
      bedroomsLabel: 'bedrooms',
      officeLabel: 'Executive Floor',
      parkingLabel: 'parking',
      ctaViewing: 'Request Private Viewing',
      verifiedLabel: 'MINHDU Vetted File',
    },
    concierge: {
      eyebrow: '03 — Private Client Concierge',
      title: 'Open a Viewing, Management, or Design Dossier',
      subtitle:
        'Schedule an in-person or live video viewing, or entrust your property management and luxury renovation to our Bonapriso team. Instant CID-2026 dossier code.',
      tabViewing: 'Book a Private Viewing',
      tabViewingDesc: 'Dedicated advisor across Bonapriso, Bonanjo & Akwa (in-person or live Diaspora video tour).',
      tabManagement: 'Entrust a Property / Design Project',
      tabManagementDesc: 'Property management mandate, sale/rental listing, or bespoke architectural renovation.',
      fields: {
        property: 'Desired Property or Search Brief',
        service: 'Advisory Service',
        propertyLocation: 'Property & District (e.g. Bonapriso Villa, Akwa Apartment)',
        propertyLocationPlaceholder: 'e.g. 4-bedroom duplex renovation — Bonapriso',
        date: 'Preferred Date',
        time: 'Preferred Time',
        guests: 'Number of Attendees',
        origin: 'Client Profile / Location',
        budget: 'Estimated Budget (XAF)',
        budgetHint: 'Converted preview displayed in active currency',
        name: 'Full Name',
        phone: 'Phone / WhatsApp',
        email: 'Email Address',
        notes: 'Notes & Requirements',
        notesPlaceholderViewing: 'Let us know if you prefer an on-site or WhatsApp video viewing, move-in timeline, or specific criteria...',
        notesPlaceholderManagement: 'Tell us about your asset, number of rooms, rental goals, or renovation scope...',
      },
      origins: [
        'Douala — Local Resident',
        'Yaoundé / Cameroon',
        'Diaspora — France & Europe',
        'Diaspora — North America',
        'Corporate / Expat / Diplomatic',
      ],
      managementServices: [
        'Diaspora & Local Property Management',
        'Architectural Design & Luxury Renovation',
        'Property Sale / Rental Listing',
        'Real Estate Development Advisory',
      ],
      timeSlots: ['09:00', '10:30', '12:00', '14:30', '16:00', '17:30'],
      submitViewing: 'Confirm Viewing Request',
      submitManagement: 'Submit Property / Design Dossier',
      submitting: 'Registering dossier...',
      successTitle: 'Dossier Successfully Registered',
      successSubtitle:
        'A senior advisor from Concept Immobilier & Design in Bonapriso has been assigned to your file.',
      codeLabel: 'Your Official Dossier Code',
      whatsappCta: '1-Click WhatsApp Confirmation (+237 6 95 00 35 95)',
      newRequest: 'Submit another request',
      trackDossierBtn: 'Track this dossier',
    },
    tracker: {
      eyebrow: '04 — Live Dossier Tracker',
      title: 'Track Your Dossier Status in Real Time',
      subtitle:
        'Enter your reference code (CID-2026-XXXX format) to view the live progress of your private viewing, management mandate, or design commission.',
      placeholder: 'e.g. CID-2026-1801',
      searchBtn: 'Lookup',
      searching: 'Looking up...',
      demoHint: 'Demo dossiers:',
      notFound: 'No dossier was found for this code. Please check your reference or contact our Bonapriso office.',
      labels: {
        code: 'Reference',
        status: 'Current Status',
        type: 'Category',
        client: 'Client',
        selection: 'Property / Mandate',
        schedule: 'Appointment',
        origin: 'Client Origin',
        budget: 'Declared Budget',
        service: 'Service',
      },
      kinds: {
        viewing: 'Private Viewing',
        management: 'Management & Design',
      },
      statuses: {
        pending: 'Pending Confirmation',
        confirmed: 'Confirmed',
        in_progress: 'In Progress',
        completed: 'Completed',
        cancelled: 'Cancelled',
        new: 'New',
        contacted: 'Contacted',
        resolved: 'Resolved',
      },
    },
    contact: {
      eyebrow: '05 — Bonapriso Office',
      title: 'Visit Our Douala Practice',
      subtitle:
        'Meet our advisors by appointment at 443 Rue Dominique Savio (Primaire), Bonapriso, or connect remotely from Europe and North America.',
      officeTitle: 'Head Office — Bonapriso, Douala',
      accreditationTitle: 'MINHDU Accredited Real Estate Agency',
      accreditationBody:
        'Concept Immobilier & Design is officially listed on the Ministry of Housing & Urban Development (MINHDU) registry in Douala, ensuring full compliance and transparency.',
      hoursLabel: 'Office Hours',
      hoursValue: 'Mon – Fri: 08:30 – 18:00 · Sat: 09:30 – 14:00',
      directLineLabel: 'Direct Line & WhatsApp',
      emailLabel: 'Official Email',
      addressLabel: 'Address',
      formTitle: 'Message Our Directors',
      nameLabel: 'Full Name',
      phoneLabel: 'Phone / WhatsApp',
      emailFieldLabel: 'Email Address',
      subjectLabel: 'Subject',
      subjectOptions: [
        'Buying or Renting in Bonapriso / Bonanjo',
        'Property Management Mandate (Diaspora / Local)',
        'Interior Architecture & Renovation Project',
        'Real Estate Development & Partnership',
      ],
      messageLabel: 'Your Message',
      messagePlaceholder: 'Share your goals, timeline, or preferred contact method...',
      submitBtn: 'Send Message',
      submitting: 'Sending...',
      successTitle: 'Message Received',
      successBody:
        'Thank you for reaching out. Our Bonapriso directors will reply within 24 business hours.',
      sendAnother: 'Send another message',
    },
    footer: {
      tagline:
        'Prestige real estate brokerage, diaspora property management, development, and bespoke architectural design in Bonapriso, Douala.',
      accreditationLine: 'Officially registered on the MINHDU agency registry — Douala, Cameroon.',
      navigationTitle: 'Navigation',
      contactTitle: 'Bonapriso Office',
      rights: 'Concept Immobilier & Design. All rights reserved.',
      adminLink: 'Agency Portal (/admin)',
    },
    whatsappFloating: {
      label: 'Private WhatsApp',
      prefill:
        'Hello Concept Immobilier & Design, I would like to speak with an advisor regarding a property or design project in Douala.',
    },
    admin: {
      eyebrow: 'Executive Desk · Concept Immobilier & Design',
      title: 'Agency & Dossiers Management Portal',
      subtitle: 'Oversee private viewings, diaspora management mandates, design commissions, and client inquiries.',
      backToSite: 'Back to website',
      pinTitle: 'Authorized Agency Access',
      pinSubtitle: 'Enter your security PIN to access live dossiers and client inquiries.',
      pinPlaceholder: 'Security PIN',
      demoPinNotice: 'Demo PIN: 2370',
      unlockBtn: 'Unlock Portal',
      unlocking: 'Verifying...',
      invalidPin: 'Invalid PIN or unauthorized access. Try the demo PIN 2370.',
      signOut: 'Lock Portal',
      refresh: 'Refresh',
      kpis: {
        totalRecords: 'Total Dossiers',
        viewings: 'Private Viewings',
        management: 'Management & Design',
        inquiries: 'Client Inquiries',
      },
      tabs: {
        records: 'Client Dossiers',
        inquiries: 'Inquiries Inbox',
      },
      filters: {
        all: 'All',
        viewing: 'Private Viewing',
        management: 'Management & Design',
      },
      columns: {
        code: 'Dossier Code',
        client: 'Client',
        selection: 'Property / Service',
        schedule: 'Schedule',
        originBudget: 'Origin & Budget',
        status: 'Status',
        actions: 'Quick Actions',
      },
      actions: {
        confirm: 'Confirm',
        inProgress: 'In Progress',
        complete: 'Complete',
        cancel: 'Cancel',
        markContacted: 'Contacted',
        markResolved: 'Resolved',
      },
      emptyRecords: 'No dossiers found for this filter.',
      emptyInquiries: 'No client inquiries in the inbox yet.',
    },
  },
};
