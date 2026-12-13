import beddingImg from '../assets/images/product_folded_bedding_1797193131757.jpg';
import powerAdapterImg from '../assets/images/product_power_adapter_kit_1797191651180.jpg';
import adminOrganizerImg from '../assets/images/product_admin_organizer_1797191651663.jpg';
import mobilityRainImg from '../assets/images/product_mobility_rain_kit_1797191652545.jpg';
import furnitureImg from '../assets/images/product_furniture_package_1797190262441.jpg';
import connectivityImg from '../assets/images/product_connectivity_setup_1797192908472.jpg';
import translationImg from '../assets/images/product_translator_service_1797191653934.jpg';
import deutschlandticketImg from '../assets/images/product_deutschlandticket_pass_1797191653350.jpg';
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
      requiresShipping: true,
      paymentTypeLabel: { en: 'One-time purchase', de: 'Einmalkauf' },
      illustrativeSeller: {
        en: 'WelcomeMate Marketplace',
        de: 'WelcomeMate Marktplatz',
      },
      summary: {
        en: 'Starter bundle featuring fitted sheet, duvet cover and pillowcase for single beds.',
        de: 'Erstausstattung mit Spannbettlaken, Bettbezug und Kissenbezug für Einzelbetten.',
      },
      imageUrl: beddingImg,
      imageAlt: {
        en: 'Neatly folded white fitted sheet, warm beige duvet cover and light grey pillowcase stacked on a plain light studio background',
        de: 'Ordentlich gefaltetes weißes Spannbettlaken, beigefarbener Bettbezug und hellgrauer Kissenbezug auf schlichtem hellem Studiohintergrund',
      },
      includedItems: [
        { en: 'Fitted sheet (90 x 200 cm)', de: 'Spannbettlaken (90 x 200 cm)' },
        { en: 'Duvet cover (135 x 200 cm)', de: 'Bettbezug (135 x 200 cm)' },
        { en: 'Pillowcase (80 x 80 cm)', de: 'Kissenbezug (80 x 80 cm)' },
      ],
      relatedGuideId: 'housing',
      badge: { en: 'Home Basics', de: 'Wohnen-Basics' },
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
      requiresShipping: true,
      paymentTypeLabel: { en: 'One-time purchase', de: 'Einmalkauf' },
      illustrativeSeller: {
        en: 'WelcomeMate Marketplace',
        de: 'WelcomeMate Marktplatz',
      },
      summary: {
        en: 'German socket starter kit to connect international laptops and chargers safely.',
        de: 'Adapter- und Leisten-Set für internationale Laptops und Ladegeräte.',
      },
      imageUrl: powerAdapterImg,
      imageAlt: {
        en: 'White European Type F Schuko 4-way power strip, universal travel plug adapter and braided USB-C cables on an oak desk',
        de: 'Weiße europäische Schuko-4-fach-Steckdosenleiste, Universal-Reiseadapter und USB-C-Ladekabel auf einem Eichenschreibtisch',
      },
      includedItems: [
        { en: '4-way Type F Schuko power strip', de: '4-fach Schuko-Steckdosenleiste' },
        { en: 'Universal travel plug adapter for Germany', de: 'Universal-Reiseadapter für Deutschland' },
      ],
      relatedGuideId: 'utilities',
      badge: { en: 'Arrival Essential', de: 'Ankunfts-Basis' },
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
      requiresShipping: true,
      paymentTypeLabel: { en: 'One-time purchase', de: 'Einmalkauf' },
      illustrativeSeller: {
        en: 'WelcomeMate Marketplace',
        de: 'WelcomeMate Marktplatz',
      },
      summary: {
        en: 'Tabbed folder designed to keep lease contracts, Wohnungsgeberbestätigung, passport copies and registration letters neat.',
        de: 'Ordnungsmappe für Mietvertrag, Wohnungsgeberbestätigung, Passkopien und Meldebescheinigung.',
      },
      imageUrl: adminOrganizerImg,
      imageAlt: {
        en: 'Dark teal A4 ring binder organizer with colored tabbed dividers, registration paperwork, pen and notebook on a bright desk',
        de: 'Dunkelpetrolfarbener A4-Ringordner mit farbigen Registern, Dokumenten, Stift und Notizbuch auf einem hellen Schreibtisch',
      },
      includedItems: [
        { en: 'A4 water-resistant ring folder', de: 'Wasserabweisende A4-Ordnungsmappe' },
        { en: 'Pre-labeled dividers for Anmeldung and contracts', de: 'Register für Anmeldung und Verträge' },
      ],
      relatedGuideId: 'documents',
      badge: { en: 'Paperwork', de: 'Dokumente' },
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
      requiresShipping: true,
      paymentTypeLabel: { en: 'One-time purchase', de: 'Einmalkauf' },
      illustrativeSeller: {
        en: 'WelcomeMate Marketplace',
        de: 'WelcomeMate Marktplatz',
      },
      summary: {
        en: 'Everyday commuting starter bundle for walking and cycling around Worms.',
        de: 'Pendler-Starterpaket für Wege zu Fuß und mit dem Rad in Worms.',
      },
      imageUrl: mobilityRainImg,
      imageAlt: {
        en: 'Folded dark teal waterproof commuting rain jacket beside a heavy-duty black bicycle U-lock and compact LED bike lights',
        de: 'Gefaltete dunkelpetrolfarbene Regenjacke neben einem stabilen schwarzen Fahrradbügelschloss und kompakten LED-Fahrradlichtern',
      },
      includedItems: [
        { en: 'Compact waterproof commuting jacket', de: 'Kompakte wasserfeste Regenjacke' },
        { en: 'Hardened steel bicycle lock', de: 'Stabiles Fahrradschloss' },
      ],
      relatedGuideId: 'transport',
      badge: { en: 'Worms Mobility', de: 'Worms-Mobilität' },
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
      requiresShipping: true,
      paymentTypeLabel: { en: 'One-time purchase', de: 'Einmalkauf' },
      illustrativeSeller: {
        en: 'WelcomeMate Marketplace',
        de: 'WelcomeMate Marktplatz',
      },
      summary: {
        en: 'Get your first apartment ready with an affordable furniture package containing the essential items needed to start your new life in Germany.',
        de: 'Mach deine erste Wohnung bezugsfertig mit einem bezahlbaren Möbelpaket, das die wichtigsten Grundlagen für deinen Start in Deutschland enthält.',
      },
      imageUrl: furnitureImg,
      imageAlt: {
        en: 'Bright modern student apartment furnished with a single wooden bed, compact kitchen unit and two tall wooden cupboards',
        de: 'Helles modernes Studentenzimmer eingerichtet mit einem Holz-Einzelbett, kompakter Küchenzeile und zwei großen Kleiderschränken',
      },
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
      disclaimer: {
        en: 'EUR 500.00 is an illustrative one-time package estimate in the WelcomeMate shop.',
        de: '500,00 EUR ist ein illustrativer Einmal-Schätzwert im WelcomeMate-Shop.',
      },
      relatedGuideId: 'housing',
      badge: { en: 'One-time bundle', de: 'Einmal-Paket' },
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
      requiresShipping: false,
      paymentTypeLabel: { en: 'Monthly subscription', de: 'Monatsabonnement' },
      illustrativeSeller: {
        en: 'WelcomeMate Marketplace',
        de: 'WelcomeMate Marktplatz',
      },
      summary: {
        en: 'Stay connected from your first day in Germany with a comprehensive connectivity package covering home internet, landline telephone and unlimited mobile data.',
        de: 'Bleib ab dem ersten Tag in Deutschland verbunden mit einem Komplettpaket für Festnetz-Internet, Festnetztelefonie und unbegrenzte mobile Daten.',
      },
      imageUrl: connectivityImg,
      imageAlt: {
        en: 'Modern home internet setup with white Wi-Fi router, smartphone, cordless landline telephone and open laptop on an oak desk',
        de: 'Modernes Heim-Internet-Setup mit weißem WLAN-Router, Smartphone, schnurlosem Festnetztelefon und aufgeklapptem Laptop auf einem Eichenschreibtisch',
      },
      includedItems: [
        { en: 'Home internet connection', de: 'Festnetz-Internetanschluss' },
        { en: 'Home Wi-Fi', de: 'WLAN für zu Hause' },
        { en: 'Landline telephone connection', de: 'Festnetz-Telefonanschluss' },
        { en: 'Mobile phone plan', de: 'Mobilfunktarif' },
        { en: 'Unlimited mobile data', de: 'Unbegrenztes mobiles Datenvolumen' },
      ],
      disclaimer: {
        en: 'EUR 100.00 per month is an illustrative monthly subscription estimate. No physical shipping charges apply and no real subscription contract is activated.',
        de: '100,00 EUR pro Monat ist ein illustrativer Monatsbetrag. Es fallen keine Versandkosten an und es wird kein echter Vertrag abgeschlossen.',
      },
      relatedGuideId: 'utilities',
      badge: { en: 'Monthly plan', de: 'Monatsabo' },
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
      productKind: 'service',
      requiresShipping: false,
      paymentTypeLabel: { en: 'One-time service', de: 'Einmalige Serviceleistung' },
      illustrativeSeller: {
        en: 'WelcomeMate Marketplace',
        de: 'WelcomeMate Marktplatz',
      },
      summary: {
        en: 'Get professional language assistance for official documents, administrative appointments and everyday communication in Germany.',
        de: 'Erhalte professionelle Sprachunterstützung für offizielle Dokumente, Behördentermine und Kommunikation im Alltag.',
      },
      imageUrl: translationImg,
      imageAlt: {
        en: 'Friendly professional translator wearing a headset at a wooden desk with a laptop, notepad and printed documents',
        de: 'Freundliche professionelle Übersetzerin mit Headset am Holzschreibtisch mit Laptop, Notizblock und gedruckten Dokumenten',
      },
      includedItems: [
        { en: 'Document translation', de: 'Dokumentenübersetzung' },
        { en: 'Certified translations where required', de: 'Beglaubigte Übersetzungen bei Bedarf' },
        { en: 'Interpreting for administrative appointments', de: 'Dolmetschen bei Behördenterminen' },
        { en: 'Language assistance', de: 'Sprachunterstützung' },
      ],
      disclaimer: {
        en: 'EUR 100.00 is an illustrative one-time service estimate. Actual fees depend on language, document type and scope, and no physical shipping charges apply.',
        de: '100,00 EUR ist ein illustrativer Schätzwert für eine Serviceleistung. Es fallen keine physischen Versandkosten an.',
      },
      relatedGuideId: 'documents',
      badge: { en: 'Language Service', de: 'Sprachservice' },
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
      requiresShipping: false,
      paymentTypeLabel: {
        en: 'Monthly subscription (EUR 66.80/month from Jan 1, 2027; EUR 63.00 until Dec 31, 2026)',
        de: 'Monatsabo (66,80 EUR/Monat ab 1. Jan. 2027; 63,00 EUR bis 31. Dez. 2026)',
      },
      illustrativeSeller: {
        en: 'WelcomeMate Marketplace',
        de: 'WelcomeMate Marktplatz',
      },
      summary: {
        en: 'Explore Germany using local and regional public transport with one monthly subscription.',
        de: 'Entdecke Deutschland im öffentlichen Nah- und Regionalverkehr mit einem einzigen Monatsabonnement.',
      },
      imageUrl: deutschlandticketImg,
      imageAlt: {
        en: 'Hand holding a smartphone displaying a digital QR transit ticket at a modern German railway station with a red regional train',
        de: 'Hand mit einem Smartphone, das ein digitales QR-Nahverkehrsticket auf einem modernen deutschen Bahnhof mit rotem Regionalzug zeigt',
      },
      includedItems: [
        { en: 'Local buses', de: 'Stadt- und Regionalbusse' },
        { en: 'Trams', de: 'Straßenbahnen' },
        { en: 'Underground trains', de: 'U-Bahnen' },
        { en: 'Suburban trains', de: 'S-Bahnen' },
        { en: 'Eligible regional trains', de: 'Berechtigte Regionalzüge (RB, RE)' },
        { en: 'Travel across participating transport networks', de: 'Fahrten durch teilnehmende Verkehrsverbünde' },
      ],
      disclaimer: {
        en: 'Effective January 1, 2027: EUR 66.80 per month (EUR 63.00 per month until December 31, 2026). Generally not valid on ICE, IC and EC long-distance trains. No shipping charges apply and no real subscription is activated.',
        de: 'Ab 1. Januar 2027: 66,80 EUR pro Monat (bis 31. Dezember 2026: 63,00 EUR pro Monat). Grundsätzlich nicht gültig in ICE-, IC- und EC-Fernzügen. Es fallen keine Versandkosten an und es wird kein echtes Abo aktiviert.',
      },
      relatedGuideId: 'transport',
      badge: { en: 'Monthly subscription', de: 'Monatsabo' },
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
