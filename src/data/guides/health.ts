import type { GuideCategoryDetail } from '../../types/guides';

export const healthGuide: GuideCategoryDetail = {
  id: 'health',
  introduction: {
    en: 'Health insurance is mandatory for everyone residing or studying in Germany. Understanding how public and private coverage terms differ, how to search for doctors and book appointments online with Doctolib or a Hausarzt and knowing which number to call in urgent situations gives you confidence from day one. This guide provides general orientation only and does not offer medical advice or recommend specific insurance policies.',
    de: 'Eine Krankenversicherung ist in Deutschland für alle Einwohner und Studierenden verpflichtend. Wer gesetzliche und private Begriffe, die Arztsuche und Online-Terminbuchung über Doctolib oder beim Hausarzt sowie die Notrufnummern kennt, ist im Alltag gut abgesichert. Dieser Ratgeber bietet allgemeine Orientierung und keine medizinische Beratung oder Tarifempfehlung.',
  },
  emergencyNumbers: [
    {
      number: '112',
      label: {
        en: 'Life-threatening emergencies',
        de: 'Lebensbedrohliche Notfälle',
      },
      description: {
        en: 'Emergency ambulance and fire services across Germany and the EU (24/7, free of charge).',
        de: 'Rettungsdienst und Feuerwehr bundesweit und EU-weit rund um die Uhr und kostenlos.',
      },
    },
    {
      number: '116117',
      label: {
        en: 'Urgent non-life-threatening medical assistance',
        de: 'Ärztlicher Bereitschaftsdienst (nicht lebensbedrohlich)',
      },
      description: {
        en: 'On-call medical service outside regular doctor office hours when an issue cannot wait until the next day.',
        de: 'Ärztliche Hilfe außerhalb regulärer Sprechzeiten bei dringenden, nicht lebensbedrohlichen Beschwerden.',
      },
    },
  ],
  doctolibHighlight: {
    name: 'Doctolib',
    url: 'https://www.doctolib.de/',
    description: {
      en: 'Find doctors and healthcare professionals, search for available appointments and book medical appointments online.',
      de: 'Finde Ärztinnen, Ärzte und medizinische Fachkräfte, suche verfügbare Termine und buche Arzttermine direkt online.',
    },
    ctaLabel: {
      en: 'Find a doctor and book an appointment',
      de: 'Arzt finden und Termin buchen',
    },
    searchTopics: [
      { en: 'General practitioners', de: 'Hausärztinnen und Hausärzte' },
      { en: 'Specialists', de: 'Fachärztinnen und Fachärzte' },
      { en: 'Healthcare professionals', de: 'Medizinische Fachkräfte' },
      { en: 'Available appointments', de: 'Freie Termine' },
      { en: 'Doctors in Worms', de: 'Ärztinnen und Ärzte in Worms' },
    ],
    filterDetails: {
      en: 'Depending on available search options, you can filter results by language, medical specialty and insurance type (statutory or private).',
      de: 'Je nach verfügbaren Suchoptionen lassen sich Ergebnisse nach Sprache, Fachrichtung und Versicherungsart (gesetzlich oder privat) filtern.',
    },
  },
  topics: [
    {
      id: 'health-insurance-germany',
      title: {
        en: 'Health insurance in Germany',
        de: 'Krankenversicherung in Deutschland',
      },
      body: {
        en: 'Germany operates a dual health insurance system consisting of statutory health insurance (Gesetzliche Krankenversicherung, GKV) and private health insurance (Private Krankenversicherung, PKV). Proof of valid insurance is typically required for university enrollment (Immatrikulation) and residence permit procedures.',
        de: 'Deutschland nutzt ein System aus gesetzlicher (GKV) und privater Krankenversicherung (PKV). Ein gültiger Versicherungsnachweis ist in der Regel Voraussetzung für die Immatrikulation und den Aufenthaltstitel.',
      },
    },
    {
      id: 'public-vs-private',
      title: {
        en: 'Public and private health insurance terminology',
        de: 'Begriffe: Gesetzliche und private Versicherung',
      },
      body: {
        en: 'Public statutory funds (Krankenkassen) provide standardized benefits and issue an electronic health card (Gesundheitskarte) for direct billing with doctors. Private policies operate via individual contracts where patients often pay medical invoices first and submit receipts for reimbursement.',
        de: 'Gesetzliche Krankenkassen bieten einheitliche Leistungen und stellen eine Gesundheitskarte für die direkte Abrechnung aus. Bei privaten Tarifen werden Rechnungen meist zunächst bezahlt und anschließend eingereicht.',
      },
    },
    {
      id: 'student-insurance',
      title: {
        en: 'Health insurance for international students',
        de: 'Krankenversicherung für internationale Studierende',
      },
      body: {
        en: 'International students from EU or EEA countries may be able to use a European Health Insurance Card (EHIC), while many degree-seeking students enroll in a statutory student tariff or verify exemption rules. Contact Hochschule Worms International Center or a statutory fund directly to confirm your specific case.',
        de: 'Studierende aus der EU oder dem EWR nutzen häufig die Europäische Krankenversicherungskarte (EHIC), während viele andere Studierende eine studentische Krankenversicherung abschließen. Das International Center der Hochschule Worms oder eine Krankenkasse klären den Einzelfall.',
      },
    },
    {
      id: 'visiting-doctor',
      title: {
        en: 'Visiting a doctor (Hausarzt and Facharzt)',
        de: 'Arztbesuch in Deutschland',
      },
      body: {
        en: 'For general health concerns, your first point of contact is a general practitioner (Hausarzt). If specialist care is required, the Hausarzt often issues a referral (Überweisung). Always bring your Gesundheitskarte and book appointments in advance whenever possible.',
        de: 'Erste Anlaufstelle ist meist eine Hausarztpraxis. Bei Bedarf stellt diese eine Überweisung an eine Facharztpraxis (Facharzt) aus. Nimm immer deine Gesundheitskarte mit und vereinbare möglichst vorab einen Termin.',
      },
    },
    {
      id: 'finding-pharmacy',
      title: {
        en: 'Finding a pharmacy (Apotheke)',
        de: 'Apotheken und Notdienstapotheken',
      },
      body: {
        en: 'Over-the-counter and prescription medicines in Germany are sold only in licensed pharmacies (Apotheke), marked by a red "A" sign. Outside regular hours, rotating emergency pharmacies (Notdienstapotheken) stay open overnight and on Sundays.',
        de: 'Medikamente gibt es in Deutschland nur in Apotheken (erkennbar am roten A). Außerhalb der Öffnungszeiten übernehmen wechselnde Notdienstapotheken die Versorgung abends und sonntags.',
      },
    },
    {
      id: 'medical-appointments',
      title: {
        en: 'Medical appointments and online booking with Doctolib',
        de: 'Arzttermine vereinbaren und Online-Buchung über Doctolib',
      },
      body: {
        en: 'Doctors in Germany work mostly by appointment (Termin). You can call practices directly, use the 116117 appointment service or search online platforms such as Doctolib to find general practitioners, specialists and healthcare professionals in Worms, check available appointments and filter by language, specialty and insurance type where available.',
        de: 'Arztpraxen arbeiten überwiegend mit Terminvergabe. Termine lassen sich telefonisch, über 116117 oder online über Plattformen wie Doctolib suchen. Dort kannst du je nach Suchoption nach Hausärzten, Fachärzten, freien Terminen in Worms sowie nach Sprache, Fachrichtung und Versicherungsart filtern.',
      },
    },
    {
      id: 'emergency-services',
      title: {
        en: 'Emergency services',
        de: 'Notruf und medizinische Hilfe',
      },
      body: {
        en: 'Call 112 immediately for acute, life-threatening emergencies such as severe injuries, chest pain or breathing difficulties. Call 116117 for urgent medical help outside opening hours when the condition is not life-threatening.',
        de: 'Wähle 112 bei akuten, lebensbedrohlichen Notfällen. Für dringende medizinische Hilfe außerhalb der Praxiszeiten ohne Lebensgefahr steht 116117 bereit.',
      },
    },
  ],
  steps: [
    {
      title: { en: 'Clarify insurance status before arrival', de: 'Versicherungsstatus vorab klären' },
      description: {
        en: 'Confirm whether your home coverage is accepted or register with a German statutory provider.',
        de: 'Prüfe, ob ein bestehender Schutz anerkannt wird oder schließe rechtzeitig eine deutsche Versicherung ab.',
      },
    },
    {
      title: { en: 'Search for a local doctor or book via Doctolib', de: 'Praxis vor Ort oder über Doctolib finden' },
      description: {
        en: 'Locate a general practitioner (Hausarzt) in Worms and filter by language, specialty and insurance type where supported.',
        de: 'Suche eine Hausarztpraxis in Worms und filtere bei Bedarf nach Sprache, Fachrichtung und Versicherungsart.',
      },
    },
    {
      title: { en: 'Carry your Gesundheitskarte and save 112 and 116117', de: 'Gesundheitskarte mitführen und 112 sowie 116117 speichern' },
      description: {
        en: 'Present your insurance card at every clinic visit and keep both urgent numbers saved in your phone.',
        de: 'Lege die Gesundheitskarte bei jedem Besuch vor und speichere beide Notrufnummern im Telefon.',
      },
    },
  ],
  checklistTitle: {
    en: 'Interactive Healthcare Readiness Checklist',
    de: 'Interaktive Checkliste: Gesundheit und Versicherung',
  },
  checklist: [
    {
      id: 'health_chk_1',
      text: {
        en: 'Verify health insurance proof for university enrollment or residence permit',
        de: 'Krankenversicherungsnachweis für Immatrikulation oder Aufenthaltstitel prüfen',
      },
    },
    {
      id: 'health_chk_2',
      text: {
        en: 'Save emergency numbers 112 and 116117 in phone contacts',
        de: 'Notrufnummern 112 und 116117 im Telefon speichern',
      },
    },
    {
      id: 'health_chk_3',
      text: {
        en: 'Locate a nearby general practitioner (Hausarzt) and pharmacy in Worms via Doctolib or Maps',
        de: 'Hausarztpraxis und Apotheke in der Nähe in Worms über Doctolib oder Maps heraussuchen',
      },
    },
    {
      id: 'health_chk_4',
      text: {
        en: 'Keep your Gesundheitskarte and ID together when visiting a clinic',
        de: 'Gesundheitskarte und Ausweis für Arzttermine griffbereit halten',
      },
    },
  ],
  resources: [
    {
      id: 'doctolib',
      name: 'Doctolib',
      url: 'https://www.doctolib.de/',
      description: {
        en: 'Find doctors and healthcare professionals, search for available appointments and book medical appointments online.',
        de: 'Ärztinnen, Ärzte und medizinische Fachkräfte finden, freie Termine suchen und online buchen.',
      },
      type: 'commercial_provider',
      icon: 'heart',
      ctaLabel: {
        en: 'Find a doctor and book an appointment',
        de: 'Arzt finden und Termin buchen',
      },
    },
    {
      id: 'gesund-bund',
      name: 'Official German Health Information Portal',
      url: 'https://gesund.bund.de/',
      description: {
        en: 'Federal Ministry of Health portal explaining healthcare and insurance in Germany.',
        de: 'Offizielles Gesundheitsportal des Bundesministeriums für Gesundheit.',
      },
      type: 'official_government',
      icon: 'shield',
    },
    {
      id: 'tk',
      name: 'Techniker Krankenkasse',
      url: 'https://www.tk.de/',
      description: {
        en: 'Neutral example: German statutory health insurance provider (Krankenkasse).',
        de: 'Neutrales Beispiel: gesetzliche Krankenkasse in Deutschland.',
      },
      type: 'commercial_provider',
      icon: 'heart',
    },
    {
      id: 'aok',
      name: 'AOK',
      url: 'https://www.aok.de/',
      description: {
        en: 'Neutral example: regional statutory health insurance network.',
        de: 'Neutrales Beispiel: regionale gesetzliche Krankenkasse.',
      },
      type: 'commercial_provider',
      icon: 'heart',
    },
    {
      id: 'barmer',
      name: 'Barmer',
      url: 'https://www.barmer.de/',
      description: {
        en: 'Neutral example: nationwide statutory health insurance provider.',
        de: 'Neutrales Beispiel: bundesweite gesetzliche Krankenkasse.',
      },
      type: 'commercial_provider',
      icon: 'heart',
    },
    {
      id: 'service-116117',
      name: 'Medical appointment and non-emergency service',
      url: 'https://www.116117.de/',
      description: {
        en: 'Official 116117 portal for on-call medical care and doctor appointment assistance.',
        de: 'Offizielles Portal des ärztlichen Bereitschaftsdienstes 116117.',
      },
      type: 'official_government',
      icon: 'heart',
    },
    {
      id: 'hs-worms-intl-health',
      name: 'Hochschule Worms International Center',
      url: 'https://www.hs-worms.de/international-center/',
      description: {
        en: 'Campus guidance for international students regarding arrival and insurance checks.',
        de: 'Beratung für internationale Studierende zu Ankunft und Versicherungsnachweis.',
      },
      type: 'university_service',
      icon: 'graduation',
    },
  ],
  mapsSearches: [
    {
      id: 'maps-gp-worms',
      label: { en: 'General practitioners in Worms', de: 'Hausärzte in Worms' },
      query: 'Hausarzt Worms',
    },
    {
      id: 'maps-pharmacy-worms',
      label: { en: 'Pharmacies in Worms', de: 'Apotheken in Worms' },
      query: 'Apotheke Worms',
    },
    {
      id: 'maps-hospital-worms',
      label: { en: 'Hospitals in Worms', de: 'Krankenhäuser in Worms' },
      query: 'Krankenhaus Worms',
    },
  ],
  practicalTips: [
    {
      en: 'When booking via Doctolib or calling a practice, check language filters or ask politely whether English or another language is spoken at the practice.',
      de: 'Prüfe bei Doctolib die Sprachfilter oder frage bei der Terminvereinbarung kurz nach, welche Sprachen in der Praxis gesprochen werden.',
    },
    {
      en: 'Electronic prescriptions (E-Rezept) are commonly loaded directly onto your Gesundheitskarte and redeemed at any Apotheke.',
      de: 'Rezepte werden häufig als E-Rezept direkt auf der Gesundheitskarte gespeichert und in der Apotheke eingelöst.',
    },
  ],
  vocabulary: [
    {
      term: 'Krankenversicherung',
      explanation: {
        en: 'Health insurance coverage, mandatory for residents and students in Germany.',
        de: 'Krankenversicherung, für alle Einwohner und Studierenden verpflichtend.',
      },
    },
    {
      term: 'Hausarzt',
      explanation: {
        en: 'General practitioner or family doctor who acts as your primary medical contact.',
        de: 'Hausarztpraxis als erste ärztliche Anlaufstelle.',
      },
    },
    {
      term: 'Apotheke',
      explanation: {
        en: 'Licensed pharmacy where prescription and over-the-counter medicines are dispensed.',
        de: 'Apotheke für verschreibungspflichtige und frei verkäufliche Medikamente.',
      },
    },
    {
      term: 'Rezept',
      explanation: {
        en: 'Medical prescription issued by a doctor for specific medication.',
        de: 'Ärztliche Verordnung für Medikamente.',
      },
    },
    {
      term: 'Überweisung',
      explanation: {
        en: 'Doctor referral document directing you to a medical specialist.',
        de: 'Ärztliche Überweisung an eine Facharztpraxis.',
      },
    },
    {
      term: 'Gesundheitskarte',
      explanation: {
        en: 'Electronic insurance card presented at medical practices and pharmacies.',
        de: 'Elektronische Gesundheitskarte für Arztbesuche und Apotheken.',
      },
    },
  ],
  wormsLocalInfo: {
    title: {
      en: 'Healthcare access in Worms',
      de: 'Medizinische Versorgung in Worms',
    },
    summary: {
      en: 'Worms has local general practitioners, specialists and pharmacies across the city center and districts, alongside Klinikum Worms for hospital care. You can also search Doctolib or Google Maps for doctors and pharmacies in Worms.',
      de: 'In Worms gibt es Hausarzt- und Facharztpraxen, Apotheken in den Stadtteilen sowie das Klinikum Worms für die stationäre Versorgung. Über Doctolib oder Google Maps lassen sich Praxen und Apotheken in Worms direkt suchen.',
    },
    highlights: [
      {
        en: 'Use Doctolib to search for available appointments and filter by specialty, language and insurance type where supported.',
        de: 'Nutze Doctolib, um freie Termine zu finden und je nach Angebot nach Fachrichtung, Sprache und Versicherungsart zu filtern.',
      },
      {
        en: 'Use the Google Maps quick search buttons below to locate practices, pharmacies and hospitals in Worms.',
        de: 'Mit den Google-Maps-Suchbuttons unten findest du Praxen, Apotheken und Krankenhäuser in Worms.',
      },
    ],
  },
  faqs: [
    {
      question: {
        en: 'How can I find a doctor in Worms?',
        de: 'Wie finde ich eine Ärztin oder einen Arzt in Worms?',
      },
      answer: {
        en: 'You can search online platforms such as Doctolib (doctolib.de) to find general practitioners, specialists and available appointments in Worms, often with filters for language, specialty and insurance type. You can also use the Google Maps search links for Worms or the official 116117 appointment service.',
        de: 'Du kannst Online-Plattformen wie Doctolib (doctolib.de) nutzen, um Hausärzte, Fachärzte und freie Termine in Worms zu suchen und nach Sprache, Fachrichtung oder Versicherungsart zu filtern. Alternativ helfen die Google-Maps-Links für Worms oder der Terminservice unter 116117.',
      },
    },
    {
      question: {
        en: 'Can WelcomeMate recommend a specific Krankenkasse or insurance tariff?',
        de: 'Kann WelcomeMate mir eine bestimmte Krankenkasse empfehlen?',
      },
      answer: {
        en: 'No. WelcomeMate provides neutral orientation only, lists health insurers as examples and does not offer medical advice or recommend specific policies.',
        de: 'Nein. WelcomeMate bietet allgemeine Orientierung, nennt Krankenkassen lediglich als neutrale Beispiele und erteilt keine medizinische Beratung oder Tarifempfehlung.',
      },
    },
    {
      question: {
        en: 'What number should I call at night if I am sick but it is not life-threatening?',
        de: 'Welche Nummer wähle ich nachts bei dringenden, aber nicht lebensbedrohlichen Beschwerden?',
      },
      answer: {
        en: 'Call 116117 for the statutory on-call medical service across Germany. Only call 112 for life-threatening emergencies.',
        de: 'Wähle 116117 für den ärztlichen Bereitschaftsdienst. Bei lebensbedrohlichen Notfällen immer 112.',
      },
    },
  ],
  recommendedProductIds: ['admin-organizer'],
};
