import type { GuideCategoryDetail } from '../../types/guides';

export const healthGuide: GuideCategoryDetail = {
  id: 'health',
  introduction: {
    en: 'Health insurance is mandatory for everyone residing or studying in Germany. Understanding how statutory (public) and private coverage differ, how to register with a family doctor (Hausarzt), and who to call in urgent situations ensures peace of mind from day one.',
    de: 'Eine Krankenversicherung ist in Deutschland für alle Einwohner und Studierenden verpflichtend. Wer gesetzliche und private Begriffe, den Ablauf bei Hausarzt und Apotheke sowie die Notrufnummern kennt, ist im Alltag gut abgesichert.',
  },
  importantNotices: [
    {
      en: 'Disclaimer: WelcomeMate provides general orientation only and does not offer medical advice or recommend specific health insurance policies. In a medical emergency, contact official emergency services immediately.',
      de: 'Hinweis: WelcomeMate bietet nur allgemeine Orientierung und keine medizinische Beratung oder Tarifempfehlung. Wende dich im Notfall direkt an die offiziellen Notrufstellen.',
    },
  ],
  emergencyNumbers: [
    {
      number: '112',
      label: {
        en: 'Life-threatening emergencies',
        de: 'Lebensbedrohliche Notfälle',
      },
      description: {
        en: 'Emergency ambulance and fire services across Germany and the EU (24/7, free of charge).',
        de: 'Rettungsdienst und Feuerwehr bundesweit und EU-weit (rund um die Uhr, kostenlos).',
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
  topics: [
    {
      id: 'health-insurance-germany',
      title: {
        en: 'Health insurance in Germany',
        de: 'Krankenversicherung in Deutschland',
      },
      body: {
        en: 'Germany operates a dual health insurance system consisting of statutory health insurance (Gesetzliche Krankenversicherung — GKV) and private health insurance (Private Krankenversicherung — PKV). Proof of valid insurance is typically required for university enrollment (Immatrikulation) and residence permit procedures.',
        de: 'Deutschland nutzt ein System aus gesetzlicher (GKV) und privater Krankenversicherung (PKV). Ein gültiger Versicherungsnachweis ist in der Regel Voraussetzung für die Immatrikulation und den Aufenthaltstitel.',
      },
    },
    {
      id: 'public-vs-private',
      title: {
        en: 'Public and private health insurance terminology',
        de: 'Begriffe: Gesetzliche vs. private Versicherung',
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
        en: 'International students from EU/EEA countries may be able to use a European Health Insurance Card (EHIC), while many degree-seeking students enroll in a statutory student tariff or verify exemption rules. Contact Hochschule Worms International Center or a statutory fund directly to confirm your specific case.',
        de: 'Studierende aus der EU/dem EWR nutzen häufig die Europäische Krankenversicherungskarte (EHIC), während viele andere Studierende eine studentische Krankenversicherung abschließen. Das International Center der Hochschule Worms oder eine Krankenkasse klären den Einzelfall.',
      },
    },
    {
      id: 'visiting-doctor',
      title: {
        en: 'Visiting a doctor (Hausarzt & Facharzt)',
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
        de: 'Medikamente gibt es in Deutschland nur in Apotheken (erkennbar am roten „A“). Außerhalb der Öffnungszeiten übernehmen wechselnde Notdienstapotheken die Versorgung abends und sonntags.',
      },
    },
    {
      id: 'medical-appointments',
      title: {
        en: 'Medical appointments',
        de: 'Termine vereinbaren',
      },
      body: {
        en: 'Doctors in Germany work mostly by appointment (Termin). You can call practices directly, check online booking options, or use the 116117 appointment service for statutory insurance patients.',
        de: 'Arztpraxen arbeiten überwiegend mit Terminvergabe. Termine lassen sich telefonisch, über Praxiswebsites oder den Terminservice unter 116117 vereinbaren.',
      },
    },
    {
      id: 'emergency-services',
      title: {
        en: 'Emergency services',
        de: 'Notruf und medizinische Hilfe',
      },
      body: {
        en: 'Call 112 immediately for acute, life-threatening emergencies such as severe injuries, chest pain, or breathing difficulties. Call 116117 for urgent medical help outside opening hours when the condition is not life-threatening.',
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
      title: { en: 'Carry your Gesundheitskarte', de: 'Gesundheitskarte stets mitführen' },
      description: {
        en: 'Present your insurance card at every doctor or clinic visit.',
        de: 'Lege die Gesundheitskarte bei jedem Arzt- oder Klinikbesuch vor.',
      },
    },
    {
      title: { en: 'Save 112 and 116117 in your phone', de: '112 und 116117 im Handy speichern' },
      description: {
        en: 'Keep both numbers saved alongside your local address in Worms.',
        de: 'Speichere beide Nummern zusammen mit deiner aktuellen Adresse in Worms.',
      },
    },
  ],
  checklistTitle: {
    en: 'Interactive Healthcare Readiness Checklist',
    de: 'Interaktive Checkliste: Gesundheit & Versicherung',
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
        en: 'Locate a nearby general practitioner (Hausarzt) and pharmacy in Worms',
        de: 'Hausarztpraxis und Apotheke in der Nähe in Worms heraussuchen',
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
      en: 'When calling a doctor’s office, ask politely whether English or another language is spoken at the practice.',
      de: 'Frage bei der Terminvereinbarung kurz nach, ob in der Praxis auch Englisch gesprochen wird.',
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
        en: 'Health insurance coverage (mandatory for residents and students in Germany).',
        de: 'Krankenversicherung – für alle Einwohner und Studierenden verpflichtend.',
      },
    },
    {
      term: 'Hausarzt',
      explanation: {
        en: 'General practitioner / family doctor who acts as your primary medical contact.',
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
        en: 'Doctor’s referral document directing you to a medical specialist.',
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
      en: 'Worms has local general practitioners, dental offices, pharmacies in the city center and neighborhoods, plus Klinikum Worms for hospital care.',
      de: 'In Worms gibt es Hausarzt- und Facharztpraxen, Apotheken in allen Stadtteilen sowie das Klinikum Worms für die stationäre Versorgung.',
    },
    highlights: [
      {
        en: 'Use the Google Maps quick search buttons below to locate practices and pharmacies near your address.',
        de: 'Mit den Google-Maps-Suchbuttons unten findest du Praxen und Apotheken in deiner Nähe.',
      },
    ],
  },
  faqs: [
    {
      question: {
        en: 'Can WelcomeMate advise which Krankenkasse I should pick?',
        de: 'Kann WelcomeMate mir eine bestimmte Krankenkasse empfehlen?',
      },
      answer: {
        en: 'No. WelcomeMate is an academic prototype and presents providers strictly as neutral examples without recommending specific insurance policies.',
        de: 'Nein. WelcomeMate ist ein akademischer Prototyp und nennt Kassen nur als neutrale Beispiele ohne Tarifempfehlung.',
      },
    },
    {
      question: {
        en: 'What number should I call at night if I am sick but it is not life-threatening?',
        de: 'Welche Nummer wähle ich nachts bei dringenden, aber nicht lebensbedrohlichen Beschwerden?',
      },
      answer: {
        en: 'Call 116117 for the statutory on-call medical service across Germany. Only call 112 for emergencies.',
        de: 'Wähle 116117 für den ärztlichen Bereitschaftsdienst. Bei akuten Notfällen immer 112.',
      },
    },
  ],
  recommendedProductIds: ['admin-organizer'],
};
