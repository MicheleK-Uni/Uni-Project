import furnitureImg from '../assets/images/product_furniture_package_1797190262441.jpg';
import connectivityImg from '../assets/images/product_connectivity_package_1797190262264.jpg';
import translationImg from '../assets/images/product_translation_service_1797190263230.jpg';
import deutschlandticketImg from '../assets/images/product_deutschlandticket_1797190266077.jpg';
import {
  PersonaId,
  type GuideCategory,
  type JourneyChecklistPreviewItem,
  type PersonaProfile,
  type StarterProduct,
} from '../types/models';

export const WelcomeMateCatalog = {
  personas: [
    {
      id: PersonaId.STUDENTS,
      title: {
        en: 'International students',
        de: 'Internationale Studierende',
      },
      subtitle: {
        en: 'Campus arrival in Worms, dorm essentials, Wohnungsgeberbestätigung and semester setup',
        de: 'Ankunft am Campus Worms, Wohnheim-Basics, Wohnungsgeberbestätigung und Semesterstart',
      },
      focusTag: { en: 'Study & Dorms', de: 'Studium & Wohnheim' },
    },
    {
      id: PersonaId.PROFESSIONALS,
      title: {
        en: 'International professionals',
        de: 'Internationale Fachkräfte',
      },
      subtitle: {
        en: 'Registration, Wohnungsgeberbestätigung, banking basics, commuter rail and home setup',
        de: 'Anmeldung, Wohnungsgeberbestätigung, Banking-Grundlagen, Pendlerbahn und Wohnung',
      },
      focusTag: { en: 'Work & Relocation', de: 'Beruf & Umzug' },
    },
    {
      id: PersonaId.FAMILIES,
      title: {
        en: 'Relocating families',
        de: 'Zuziehende Familien',
      },
      subtitle: {
        en: 'Family healthcare, housing orientation, address registration and household planning',
        de: 'Familienversicherung, Wohnorientierung, Anmeldung und Haushaltsplanung',
      },
      focusTag: { en: 'Family Life', de: 'Familienleben' },
    },
    {
      id: PersonaId.RECENT_RESIDENTS,
      title: {
        en: 'Recently arrived residents',
        de: 'Neu angekommene Einwohner',
      },
      subtitle: {
        en: 'First-month paperwork, utilities and everyday orientation',
        de: 'Erste Behördenschritte, Verträge und Alltagsorientierung',
      },
      focusTag: { en: 'First 30 Days', de: 'Erste 30 Tage' },
    },
  ] satisfies PersonaProfile[],

  guideCategories: [
    {
      id: 'housing',
      title: {
        en: 'Housing and accommodation',
        de: 'Wohnen und Unterkunft',
      },
      shortSummary: {
        en: 'Rental terms, WG search basics, Wohnungsgeberbestätigung, deposits and scam prevention.',
        de: 'Mietbegriffe, WG-Suche, Wohnungsgeberbestätigung, Kaution und Schutz vor Betrug.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Housing',
        de: 'Worms-Ratgeber · Wohnen',
      },
    },
    {
      id: 'documents',
      title: {
        en: 'Documents and administration',
        de: 'Dokumente und Behörden',
      },
      shortSummary: {
        en: 'Anmeldung, Wohnungsgeberbestätigung, residence permits, Steuer-ID and office appointments.',
        de: 'Anmeldung, Wohnungsgeberbestätigung, Aufenthaltstitel, Steuer-ID und Behördentermine.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Administration',
        de: 'Worms-Ratgeber · Behörden',
      },
    },
    {
      id: 'transport',
      title: {
        en: 'Transport and mobility',
        de: 'Mobilität und Nahverkehr',
      },
      shortSummary: {
        en: 'VRN, RMV and RNN regional networks, Deutschlandticket, trains, buses and cycling in Worms.',
        de: 'VRN, RMV und RNN Verkehrsverbünde, Deutschlandticket, Züge, Busse und Radfahren in Worms.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Mobility',
        de: 'Worms-Ratgeber · Mobilität',
      },
    },
    {
      id: 'banking',
      title: {
        en: 'Banking and payments',
        de: 'Banking und Bezahlen',
      },
      shortSummary: {
        en: 'IBAN accounts, SEPA transfers, direct debit payments and card types.',
        de: 'Girokonto, SEPA-Überweisung, Lastschriftverfahren und Zahlarten.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Banking',
        de: 'Worms-Ratgeber · Banking',
      },
    },
    {
      id: 'health',
      title: {
        en: 'Health insurance and healthcare',
        de: 'Krankenversicherung und Gesundheit',
      },
      shortSummary: {
        en: 'Public and private coverage terms, Doctolib appointments, pharmacies and emergency numbers.',
        de: 'Gesetzliche und private Versicherung, Doctolib-Termine, Apotheken und Notrufnummern.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Healthcare',
        de: 'Worms-Ratgeber · Gesundheit',
      },
    },
    {
      id: 'utilities',
      title: {
        en: 'Mobile, internet and utilities',
        de: 'Mobilfunk, Internet und Energie',
      },
      shortSummary: {
        en: 'SIM cards, broadband contracts, electricity, cancellation terms and Rundfunkbeitrag.',
        de: 'SIM-Tarife, Internetverträge, Strom, Kündigungsfristen und Rundfunkbeitrag.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Utilities',
        de: 'Worms-Ratgeber · Verträge',
      },
    },
    {
      id: 'everyday',
      title: {
        en: 'Everyday life in Germany',
        de: 'Alltag in Deutschland',
      },
      shortSummary: {
        en: 'Grocery routines, Pfand bottle return, waste sorting, Sunday hours and local customs.',
        de: 'Einkaufen, Pfandsystem, Mülltrennung, Sonntagsruhe und Alltagsregeln.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Everyday Life',
        de: 'Worms-Ratgeber · Alltag',
      },
    },
    {
      id: 'jobs-study',
      title: {
        en: 'Jobs, study and integration',
        de: 'Job, Studium und Integration',
      },
      shortSummary: {
        en: 'Hochschule Worms services, libraries, student jobs, German courses and community life.',
        de: 'Hochschule Worms, Bibliotheken, Nebenjobs, Sprachkurse und Ankommen vor Ort.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Study & Work',
        de: 'Worms-Ratgeber · Studium & Job',
      },
    },
  ] satisfies GuideCategory[],

  starterProducts: [
    {
      id: 'bedding-starter',
      title: {
        en: 'Dorm & Apartment Bedding Starter Set',
        de: 'Wohnheim- & Erstausstattung Bettwäsche-Set',
      },
      categoryLabel: { en: 'Housing & Home', de: 'Wohnen & Haushalt' },
      priceEur: 49.0,
      billingFrequency: 'one_time',
      productKind: 'physical_product',
      paymentTypeLabel: { en: 'One-time price', de: 'Einmalpreis' },
      illustrativeSeller: {
        en: 'WelcomeMate Sample Catalog',
        de: 'WelcomeMate Beispielsortiment',
      },
      summary: {
        en: 'Starter bundle featuring fitted sheet, duvet cover and pillowcase for single beds.',
        de: 'Erstausstattung mit Spannbettlaken, Bettbezug und Kissenbezug für Einzelbetten.',
      },
      includedItems: [
        { en: 'Fitted sheet (90 x 200 cm)', de: 'Spannbettlaken (90 x 200 cm)' },
        { en: 'Duvet cover (135 x 200 cm)', de: 'Bettbezug (135 x 200 cm)' },
        { en: 'Pillowcase (80 x 80 cm)', de: 'Kissenbezug (80 x 80 cm)' },
      ],
      relatedGuideId: 'housing',
      badge: { en: 'Home Basics', de: 'Wohnen-Basics' },
      isAddableToBasket: true,
    },
    {
      id: 'power-adapter-kit',
      title: {
        en: 'Type F Power Strip & Multi-Adapter Kit',
        de: 'Schuko-Steckdosenleiste & Reiseadapter-Set',
      },
      categoryLabel: { en: 'Mobile, Internet & Utilities', de: 'Mobilfunk, Internet & Energie' },
      priceEur: 19.5,
      billingFrequency: 'one_time',
      productKind: 'physical_product',
      paymentTypeLabel: { en: 'One-time price', de: 'Einmalpreis' },
      illustrativeSeller: {
        en: 'WelcomeMate Sample Catalog',
        de: 'WelcomeMate Beispielsortiment',
      },
      summary: {
        en: 'German socket starter kit to connect international laptops and chargers safely.',
        de: 'Adapter- und Leisten-Set für internationale Laptops und Ladegeräte.',
      },
      includedItems: [
        { en: '4-way Type F Schuko power strip', de: '4-fach Schuko-Steckdosenleiste' },
        { en: 'Universal travel plug adapter for Germany', de: 'Universal-Reiseadapter für Deutschland' },
      ],
      relatedGuideId: 'utilities',
      badge: { en: 'Arrival Essential', de: 'Ankunfts-Basis' },
      isAddableToBasket: true,
    },
    {
      id: 'admin-organizer',
      title: {
        en: 'A4 Documents & Anmeldung Filing Folder',
        de: 'A4-Dokumentenmappe für Behörden & Anmeldung',
      },
      categoryLabel: { en: 'Documents & Administration', de: 'Dokumente & Behörden' },
      priceEur: 12.9,
      billingFrequency: 'one_time',
      productKind: 'physical_product',
      paymentTypeLabel: { en: 'One-time price', de: 'Einmalpreis' },
      illustrativeSeller: {
        en: 'WelcomeMate Sample Catalog',
        de: 'WelcomeMate Beispielsortiment',
      },
      summary: {
        en: 'Tabbed folder designed to keep lease contracts, Wohnungsgeberbestätigung, passport copies and registration letters neat.',
        de: 'Ordnungsmappe für Mietvertrag, Wohnungsgeberbestätigung, Passkopien und Meldebescheinigung.',
      },
      includedItems: [
        { en: 'A4 water-resistant ring folder', de: 'Wasserabweisende A4-Ordnungsmappe' },
        { en: 'Pre-labeled dividers for Anmeldung and contracts', de: 'Register für Anmeldung und Verträge' },
      ],
      relatedGuideId: 'documents',
      badge: { en: 'Paperwork', de: 'Dokumente' },
      isAddableToBasket: true,
    },
    {
      id: 'worms-rain-kit',
      title: {
        en: 'Rhine Commuter Rain Jacket & Bike Lock Pack',
        de: 'Rhein-Pendler Regenjacke & Fahrradschloss-Set',
      },
      categoryLabel: { en: 'Transport & Mobility', de: 'Mobilität & Nahverkehr' },
      priceEur: 58.0,
      billingFrequency: 'one_time',
      productKind: 'physical_product',
      paymentTypeLabel: { en: 'One-time price', de: 'Einmalpreis' },
      illustrativeSeller: {
        en: 'WelcomeMate Sample Catalog',
        de: 'WelcomeMate Beispielsortiment',
      },
      summary: {
        en: 'Everyday commuting starter bundle for walking and cycling around Worms.',
        de: 'Pendler-Starterpaket für Wege zu Fuß und mit dem Rad in Worms.',
      },
      includedItems: [
        { en: 'Compact waterproof commuting jacket', de: 'Kompakte wasserfeste Regenjacke' },
        { en: 'Hardened steel bicycle lock', de: 'Stabiles Fahrradschloss' },
      ],
      relatedGuideId: 'transport',
      badge: { en: 'Worms Mobility', de: 'Worms-Mobilität' },
      isAddableToBasket: true,
    },
    {
      id: 'starter-furniture-package',
      title: {
        en: 'Starter Furniture Package',
        de: 'Starter-Möbelpaket',
      },
      categoryLabel: { en: 'Housing & Home', de: 'Wohnen & Haushalt' },
      priceEur: 500.0,
      billingFrequency: 'one_time',
      productKind: 'product_bundle',
      paymentTypeLabel: { en: 'One-time estimated cost', de: 'Geschätzte Einmalkosten' },
      illustrativeSeller: {
        en: 'Estimated WelcomeMate Package Budget',
        de: 'Geschätztes WelcomeMate-Paketbudget',
      },
      summary: {
        en: 'Get your first apartment ready with an affordable furniture package containing the essential items needed to start your new life in Germany.',
        de: 'Mach deine erste Wohnung bezugsfertig mit einem bezahlbaren Möbelpaket, das die wichtigsten Grundlagen für deinen Start in Deutschland enthält.',
      },
      imageUrl: furnitureImg,
      includedItems: [
        { en: 'One bed', de: 'Ein Bett' },
        { en: 'Basic kitchen furniture', de: 'Basis-Küchenmöbel' },
        { en: 'Two cupboards', de: 'Zwei Schränke' },
      ],
      targetAudience: [
        { en: 'International students', de: 'Internationale Studierende' },
        { en: 'International professionals', de: 'Internationale Fachkräfte' },
        { en: 'Relocating families', de: 'Zuziehende Familien' },
      ],
      externalProviders: [
        {
          name: 'IKEA',
          url: 'https://www.ikea.com/de/de/',
          ctaLabel: { en: 'Explore furniture options', de: 'Möbelangebote entdecken' },
        },
        {
          name: 'POCO',
          url: 'https://www.poco.de/',
          ctaLabel: { en: 'View provider', de: 'Anbieter ansehen' },
        },
        {
          name: 'Kleinanzeigen',
          url: 'https://www.kleinanzeigen.de/',
          ctaLabel: { en: 'Explore furniture options', de: 'Gebrauchte Möbel entdecken' },
        },
      ],
      disclaimer: {
        en: 'EUR 500.00 is an illustrative WelcomeMate package price, not a verified offer from IKEA, POCO or Kleinanzeigen.',
        de: '500,00 EUR ist ein illustrativer WelcomeMate-Paketpreis und kein bestätigtes Angebot von IKEA, POCO oder Kleinanzeigen.',
      },
      relatedGuideId: 'housing',
      badge: { en: 'One-time estimate', de: 'Einmal-Schätzwert' },
      isAddableToBasket: true,
    },
    {
      id: 'complete-connectivity-package',
      title: {
        en: 'Complete Connectivity Package',
        de: 'Komplett-Konnektivitätspaket',
      },
      categoryLabel: { en: 'Mobile, Internet & Utilities', de: 'Mobilfunk, Internet & Energie' },
      priceEur: 100.0,
      billingFrequency: 'monthly',
      productKind: 'monthly_subscription',
      paymentTypeLabel: { en: 'Estimated monthly budget', de: 'Geschätztes Monatsbudget' },
      illustrativeSeller: {
        en: 'External Telecom Providers',
        de: 'Externe Telekommunikationsanbieter',
      },
      summary: {
        en: 'Stay connected from your first day in Germany with a comprehensive connectivity package covering home internet, landline telephone and unlimited mobile data.',
        de: 'Bleib ab dem ersten Tag in Deutschland verbunden mit einem Komplettpaket für Festnetz-Internet, Festnetztelefonie und unbegrenzte mobile Daten.',
      },
      imageUrl: connectivityImg,
      includedItems: [
        { en: 'Home internet connection', de: 'Festnetz-Internetanschluss' },
        { en: 'Home Wi-Fi', de: 'WLAN für zu Hause' },
        { en: 'Landline telephone connection', de: 'Festnetz-Telefonanschluss' },
        { en: 'Mobile phone plan', de: 'Mobilfunktarif' },
        { en: 'Unlimited mobile data', de: 'Unbegrenztes mobiles Datenvolumen' },
      ],
      externalProviders: [
        {
          name: 'Telekom MagentaEINS',
          url: 'https://www.telekom.de/shop/optionen/mobilfunk-optionen/magenta-eins-vertragsvorteil',
          ctaLabel: { en: 'Explore provider plans', de: 'Anbietertarife ansehen' },
        },
        {
          name: 'Vodafone Kombi',
          url: 'https://www.vodafone.de/privat/vodafonekombi.html',
          ctaLabel: { en: 'Compare connectivity options', de: 'Kombi-Optionen vergleichen' },
        },
        {
          name: 'O2',
          url: 'https://www.o2online.de/',
          ctaLabel: { en: 'Explore provider plans', de: 'Anbietertarife ansehen' },
        },
      ],
      primaryExternalAction: {
        url: 'https://www.telekom.de/shop/optionen/mobilfunk-optionen/magenta-eins-vertragsvorteil',
        label: { en: 'Compare connectivity options', de: 'Kombi-Optionen vergleichen' },
      },
      disclaimer: {
        en: 'EUR 100.00 per month is an estimated monthly package budget. Actual prices, unlimited data availability and contract conditions depend on the provider and selected tariff.',
        de: '100,00 EUR pro Monat ist ein geschätztes Monatsbudget. Tatsächliche Preise, unbegrenzte Datenoptionen und Vertragslaufzeiten hängen vom Anbieter und Tarif ab.',
      },
      relatedGuideId: 'utilities',
      badge: { en: 'Monthly estimate', de: 'Monatsbudget' },
      isAddableToBasket: false,
    },
    {
      id: 'translation-interpreting-service',
      title: {
        en: 'Translation & Interpreting Service',
        de: 'Übersetzungs- & Dolmetscherservice',
      },
      categoryLabel: { en: 'Documents & Administration', de: 'Dokumente & Behörden' },
      priceEur: 100.0,
      billingFrequency: 'one_time',
      productKind: 'external_service',
      paymentTypeLabel: { en: 'Estimated service cost', de: 'Geschätzte Servicekosten' },
      illustrativeSeller: {
        en: 'Official German Directory',
        de: 'Offizielles deutsches Verzeichnis',
      },
      summary: {
        en: 'Get professional language assistance for official documents, administrative appointments and everyday communication in Germany.',
        de: 'Erhalte professionelle Sprachunterstützung für offizielle Dokumente, Behördentermine und Kommunikation im Alltag.',
      },
      imageUrl: translationImg,
      includedItems: [
        { en: 'Document translation', de: 'Dokumentenübersetzung' },
        { en: 'Certified translations where required', de: 'Beglaubigte Übersetzungen bei Bedarf' },
        { en: 'Interpreting for administrative appointments', de: 'Dolmetschen bei Behördenterminen' },
        { en: 'Language assistance', de: 'Sprachunterstützung' },
      ],
      externalProviders: [
        {
          name: 'Justiz-Übersetzerverzeichnis',
          url: 'https://www.justiz-uebersetzer.de/Recherche/',
          ctaLabel: {
            en: 'Find a translator or interpreter',
            de: 'Übersetzer oder Dolmetscher finden',
          },
        },
      ],
      primaryExternalAction: {
        url: 'https://www.justiz-uebersetzer.de/Recherche/',
        label: {
          en: 'Find a translator or interpreter',
          de: 'Übersetzer oder Dolmetscher finden',
        },
      },
      disclaimer: {
        en: 'Final cost depends on the language, document type, certification requirements and duration of the service.',
        de: 'Die endgültigen Kosten hängen von Sprache, Dokumentart, Beglaubigungsbedarf und Dauer der Leistung ab.',
      },
      relatedGuideId: 'documents',
      badge: { en: 'Official Directory', de: 'Offizielles Verzeichnis' },
      isAddableToBasket: false,
    },
    {
      id: 'deutschlandticket',
      title: {
        en: 'Deutschlandticket',
        de: 'Deutschlandticket',
      },
      categoryLabel: { en: 'Transport & Mobility', de: 'Mobilität & Nahverkehr' },
      priceEur: 66.8,
      billingFrequency: 'monthly',
      productKind: 'monthly_subscription',
      paymentTypeLabel: {
        en: 'Monthly subscription from Jan 1, 2027 (EUR 63.00 until Dec 31, 2026)',
        de: 'Monatsabo ab 1. Jan. 2027 (63,00 EUR bis 31. Dez. 2026)',
      },
      illustrativeSeller: {
        en: 'Official provider: Deutsche Bahn',
        de: 'Offizieller Anbieter: Deutsche Bahn',
      },
      summary: {
        en: 'Explore Germany using local and regional public transport with one monthly subscription.',
        de: 'Entdecke Deutschland im öffentlichen Nah- und Regionalverkehr mit einem einzigen Monatsabonnement.',
      },
      imageUrl: deutschlandticketImg,
      includedItems: [
        { en: 'Local buses', de: 'Stadt- und Regionalbusse' },
        { en: 'Trams', de: 'Straßenbahnen' },
        { en: 'Underground trains', de: 'U-Bahnen' },
        { en: 'Suburban trains', de: 'S-Bahnen' },
        { en: 'Eligible regional trains', de: 'Berechtigte Regionalzüge (RB, RE)' },
        { en: 'Travel across participating transport networks', de: 'Fahrten durch teilnehmende Verkehrsverbünde' },
      ],
      externalProviders: [
        {
          name: 'Deutsche Bahn',
          url: 'https://www.bahn.de/angebot/regio/deutschland-ticket',
          ctaLabel: { en: 'Get Deutschlandticket', de: 'Deutschlandticket buchen' },
        },
      ],
      primaryExternalAction: {
        url: 'https://www.bahn.de/angebot/regio/deutschland-ticket',
        label: { en: 'Get Deutschlandticket', de: 'Deutschlandticket buchen' },
      },
      disclaimer: {
        en: 'Effective January 1, 2027: EUR 66.80 per month (EUR 63.00 per month until December 31, 2026). Generally not valid on ICE, IC and EC long-distance trains. Subscriptions are purchased directly via Deutsche Bahn.',
        de: 'Ab 1. Januar 2027: 66,80 EUR pro Monat (bis 31. Dezember 2026: 63,00 EUR pro Monat). Grundsätzlich nicht gültig in ICE-, IC- und EC-Fernzügen. Der Abschluss erfolgt direkt bei der Deutschen Bahn.',
      },
      relatedGuideId: 'transport',
      badge: { en: 'Official DB Link', de: 'Offizieller DB-Link' },
      isAddableToBasket: false,
    },
  ] satisfies StarterProduct[],

  journeyPreviewTasks: [
    {
      id: 'step_housing_prep',
      title: {
        en: 'Find accommodation, sign your rental agreement and prepare move-in steps',
        de: 'Unterkunft finden, Mietvertrag unterschreiben und Einzug vorbereiten',
      },
      phaseLabel: { en: 'Before Arrival', de: 'Vor der Ankunft' },
      linkedGuideId: 'housing',
    },
    {
      id: 'step_wohnungsgeber',
      title: {
        en: 'Obtain your Wohnungsgeberbestätigung from your landlord or housing provider (required for Anmeldung)',
        de: 'Wohnungsgeberbestätigung vom Vermieter oder Wohnheim einholen (Pflicht für die Anmeldung)',
      },
      phaseLabel: { en: 'Move-In', de: 'Einzug' },
      linkedGuideId: 'housing',
    },
    {
      id: 'step_anmeldung_docs',
      title: {
        en: 'Register your address (Anmeldung) at the Worms Bürgerbüro with passport and Wohnungsgeberbestätigung',
        de: 'Wohnsitz mit Reisepass und Wohnungsgeberbestätigung beim Bürgerbüro Worms anmelden',
      },
      phaseLabel: { en: 'Week 1', de: 'Woche 1' },
      linkedGuideId: 'documents',
    },
    {
      id: 'step_health_banking',
      title: {
        en: 'Compare banking basics and health insurance options',
        de: 'Konto- und Krankenversicherungs-Grundlagen vergleichen',
      },
      phaseLabel: { en: 'Week 1 to 2', de: 'Woche 1 bis 2' },
      linkedGuideId: 'banking',
    },
    {
      id: 'step_explore_worms',
      title: {
        en: 'Orient around VRN transit in Worms, Deutschlandticket and everyday essentials',
        de: 'VRN-Nahverkehr in Worms, Deutschlandticket und Alltags-Basics kennenlernen',
      },
      phaseLabel: { en: 'First Month', de: 'Erster Monat' },
      linkedGuideId: 'transport',
    },
  ] satisfies JourneyChecklistPreviewItem[],
};
