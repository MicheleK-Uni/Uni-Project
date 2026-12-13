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
        en: 'Campus arrival in Worms, dorm essentials & semester setup',
        de: 'Ankunft am Campus Worms, Wohnheim-Basics & Semesterstart',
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
        en: 'Registration, banking basics, commuter rail & home setup',
        de: 'Anmeldung, Banking-Grundlagen, Pendlerbahn & Wohnung',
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
        en: 'Family healthcare, housing orientation & household planning',
        de: 'Familienversicherung, Wohnorientierung & Haushalt',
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
        en: 'First-month paperwork, utilities & everyday orientation',
        de: 'Erste Behördenschritte, Verträge & Alltagsorientierung',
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
        en: 'Rental terms, WG search basics, deposits and moving-in orientation.',
        de: 'Mietbegriffe, WG-Suche, Kaution und Orientierung beim Einzug.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Interactive',
        de: 'Worms-Ratgeber · Interaktiv',
      },
    },
    {
      id: 'documents',
      title: {
        en: 'Documents and administration',
        de: 'Dokumente und Behörden',
      },
      shortSummary: {
        en: 'Overview of Anmeldung, residence permits and municipal paperwork concepts.',
        de: 'Überblick zu Anmeldung, Aufenthaltstitel und wichtigen Unterlagen.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Interactive',
        de: 'Worms-Ratgeber · Interaktiv',
      },
    },
    {
      id: 'transport',
      title: {
        en: 'Transport and Deutsche Bahn',
        de: 'Mobilität und Deutsche Bahn',
      },
      shortSummary: {
        en: 'Regional rail connections, transit passes and everyday mobility in Germany.',
        de: 'Regionalverbindungen, Nahverkehrstickets und Mobilität im Alltag.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Interactive',
        de: 'Worms-Ratgeber · Interaktiv',
      },
    },
    {
      id: 'banking',
      title: {
        en: 'Banking and payments',
        de: 'Banking und Bezahlen',
      },
      shortSummary: {
        en: 'IBAN accounts, SEPA transfers, blocked account basics and card types.',
        de: 'Girokonto, SEPA-Überweisung, Sperrkonto-Grundlagen und Zahlarten.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Interactive',
        de: 'Worms-Ratgeber · Interaktiv',
      },
    },
    {
      id: 'health',
      title: {
        en: 'Health insurance and healthcare',
        de: 'Krankenversicherung und Gesundheit',
      },
      shortSummary: {
        en: 'Public vs. private coverage concepts and finding general care info.',
        de: 'Gesetzliche vs. private Versicherung und Orientierung im Gesundheitssystem.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Interactive',
        de: 'Worms-Ratgeber · Interaktiv',
      },
    },
    {
      id: 'utilities',
      title: {
        en: 'Mobile, internet and utilities',
        de: 'Mobilfunk, Internet und Energie',
      },
      shortSummary: {
        en: 'SIM options, home broadband contracts, electricity and waste sorting.',
        de: 'SIM-Tarife, Internetverträge, Stromanmeldung und Mülltrennung.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Interactive',
        de: 'Worms-Ratgeber · Interaktiv',
      },
    },
    {
      id: 'everyday',
      title: {
        en: 'Everyday life in Germany',
        de: 'Alltag in Deutschland',
      },
      shortSummary: {
        en: 'Grocery routines, Pfand bottle return, Sunday quiet hours and local norms.',
        de: 'Einkaufen, Pfandsystem, Ruhezeiten am Sonntag und Alltagsregeln.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Interactive',
        de: 'Worms-Ratgeber · Interaktiv',
      },
    },
    {
      id: 'jobs-study',
      title: {
        en: 'Jobs, study and integration',
        de: 'Job, Studium und Integration',
      },
      shortSummary: {
        en: 'Part-time work basics, language courses and campus/community integration.',
        de: 'Nebenjobs, Sprachkurse und Ankommen in Studium und Gesellschaft.',
      },
      topicCountLabel: {
        en: 'Worms Guide · Interactive',
        de: 'Worms-Ratgeber · Interaktiv',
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
      categoryLabel: { en: 'Home Basics', de: 'Wohnen-Basics' },
      priceEur: 49.0,
      illustrativeSeller: {
        en: 'Illustrative Academic Partner Store',
        de: 'Illustrativer akademischer Beispiel-Händler',
      },
      summary: {
        en: 'Illustrative starter bundle featuring fitted sheet, duvet cover and pillowcase for single beds.',
        de: 'Illustrative Erstausstattung mit Spannbettlaken, Bettbezug und Kissenbezug für Einzelbetten.',
      },
      relatedGuideId: 'housing',
      badge: { en: 'Illustrative Price', de: 'Beispielpreis' },
    },
    {
      id: 'power-adapter-kit',
      title: {
        en: 'Type F Power Strip & Multi-Adapter Kit',
        de: 'Schuko-Steckdosenleiste & Reiseadapter-Set',
      },
      categoryLabel: { en: 'Tech & Power', de: 'Technik & Strom' },
      priceEur: 19.5,
      illustrativeSeller: {
        en: 'Illustrative Academic Electronics Demo',
        de: 'Illustrativer Beispiel-Elektronikhändler',
      },
      summary: {
        en: 'Illustrative German socket starter kit to connect international laptops and chargers safely.',
        de: 'Illustratives Adapter- und Leisten-Set für internationale Laptops und Ladegeräte.',
      },
      relatedGuideId: 'utilities',
      badge: { en: 'Arrival Essential', de: 'Ankunfts-Basis' },
    },
    {
      id: 'admin-organizer',
      title: {
        en: 'A4 Documents & Anmeldung Filing Folder',
        de: 'A4-Dokumentenmappe für Behörden & Anmeldung',
      },
      categoryLabel: { en: 'Paperwork', de: 'Dokumente' },
      priceEur: 12.9,
      illustrativeSeller: {
        en: 'Illustrative Campus Stationery Demo',
        de: 'Illustrativer Beispiel-Schreibwarenladen',
      },
      summary: {
        en: 'Illustrative tabbed folder designed to keep lease contracts, passport copies and registration letters neat.',
        de: 'Illustrative Ordnungsmappe für Mietvertrag, Passkopien und Meldebescheinigung.',
      },
      relatedGuideId: 'documents',
      badge: { en: 'Illustrative Price', de: 'Beispielpreis' },
    },
    {
      id: 'worms-rain-kit',
      title: {
        en: 'Rhine Commuter Rain Jacket & Bike Lock Pack',
        de: 'Rhein-Pendler Regenjacke & Fahrradschloss-Set',
      },
      categoryLabel: { en: 'Mobility', de: 'Mobilität' },
      priceEur: 58.0,
      illustrativeSeller: {
        en: 'Illustrative Mobility Demo Store',
        de: 'Illustrativer Beispiel-Mobilitätsshop',
      },
      summary: {
        en: 'Illustrative everyday commuting starter bundle for walking and cycling around Worms.',
        de: 'Illustratives Pendler-Starterpaket für Wege zu Fuß und mit dem Rad in Worms.',
      },
      relatedGuideId: 'transport',
      badge: { en: 'Pilot City Pick', de: 'Pilotstadt-Tipp' },
    },
  ] satisfies StarterProduct[],

  journeyPreviewTasks: [
    {
      id: 'step_housing_prep',
      title: {
        en: 'Review housing terms & temporary stay checklist',
        de: 'Wohnbegriffe & Checkliste für den Einzug prüfen',
      },
      phaseLabel: { en: 'Before Arrival', de: 'Vor der Ankunft' },
      linkedGuideId: 'housing',
    },
    {
      id: 'step_anmeldung_docs',
      title: {
        en: 'Organize passport, lease & registration documents',
        de: 'Reisepass, Mietvertrag & Meldeunterlagen sortieren',
      },
      phaseLabel: { en: 'Week 1', de: 'Woche 1' },
      linkedGuideId: 'documents',
    },
    {
      id: 'step_health_banking',
      title: {
        en: 'Compare basic banking & health insurance concepts',
        de: 'Konto- & Krankenversicherungs-Grundlagen vergleichen',
      },
      phaseLabel: { en: 'Week 1–2', de: 'Woche 1–2' },
      linkedGuideId: 'banking',
    },
    {
      id: 'step_explore_worms',
      title: {
        en: 'Orient around Worms transit & everyday essentials',
        de: 'Nahverkehr in Worms & Alltags-Basics kennenlernen',
      },
      phaseLabel: { en: 'First Month', de: 'Erster Monat' },
      linkedGuideId: 'everyday',
    },
  ] satisfies JourneyChecklistPreviewItem[],
};
