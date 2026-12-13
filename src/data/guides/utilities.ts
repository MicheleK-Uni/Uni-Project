import type { GuideCategoryDetail } from '../../types/guides';

export const utilitiesGuide: GuideCategoryDetail = {
  id: 'utilities',
  introduction: {
    en: 'Setting up a German mobile number, home broadband internet, electricity and household broadcasting registration involves clear contract durations and cancellation rules. Providers listed below are neutral examples, so always review official contract summaries before signing.',
    de: 'Beim Einrichten von Mobilfunk, Internet, Strom und Rundfunkbeitrag gelten in Deutschland oft feste Vertragslaufzeiten und Kündigungsfristen. Die genannten Anbieter dienen als neutrale Beispiele; prüfe vor Vertragsabschluss stets die offiziellen Vertragszusammenfassungen.',
  },
  topics: [
    {
      id: 'german-sim',
      title: {
        en: 'Getting a German SIM card',
        de: 'Deutsche SIM-Karte erhalten',
      },
      body: {
        en: 'By German law, activating any German SIM card requires identity verification (passport or ID check in-store, online VideoIdent or at a post office). Keep your passport and German residential address ready when registering.',
        de: 'Für die Aktivierung jeder deutschen SIM-Karte ist gesetzlich eine Identitätsprüfung erforderlich (im Shop, per VideoIdent oder PostIdent). Halte dafür Reisepass und deutsche Adresse bereit.',
      },
    },
    {
      id: 'prepaid-vs-contract',
      title: {
        en: 'Prepaid versus mobile contracts',
        de: 'Prepaid vs. Laufzeitvertrag',
      },
      body: {
        en: 'Prepaid SIM cards can be topped up flexibly without long-term commitment and are convenient right after arrival before you have a German bank account. Postpaid mobile contracts (Laufzeitvertrag) typically require a German IBAN, address registration and may run for 12 or 24 months.',
        de: 'Prepaid-Tarife lassen sich flexibel ohne lange Bindung aufladen und eignen sich direkt nach der Ankunft. Laufzeitverträge erfordern meist ein deutsches Konto, Meldeadresse und binden oft für 12 oder 24 Monate.',
      },
    },
    {
      id: 'internet-contracts',
      title: {
        en: 'Internet contracts (DSL, Kabel and Glasfaser)',
        de: 'Internetverträge für die Wohnung',
      },
      body: {
        en: 'In shared flats (WGs) and dorms, internet is often already arranged. When renting your own apartment, you choose a broadband plan (DSL, cable or fiber depending on building availability) and wait for technician activation. Check if your building uses a TAE phone socket or coaxial cable outlet.',
        de: 'In WGs oder Wohnheimen ist Internet oft bereits vorhanden. In einer eigenen Wohnung wählst du je nach Anschlussart (DSL, Kabel oder Glasfaser) einen Tarif und vereinbarst einen Freischalttermin.',
      },
    },
    {
      id: 'electricity-contracts',
      title: {
        en: 'Electricity contracts (Strom)',
        de: 'Stromvertrag anmelden',
      },
      body: {
        en: 'If electricity is not included in your Warmmiete, you select an electricity supplier using your apartment meter number (Zählernummer) and meter reading (Zählerstand) on move-in day. Otherwise, the local basic supplier (Grundversorger, such as EWR in Worms) supplies power automatically under default terms.',
        de: 'Ist Strom nicht in der Warmmiete enthalten, schließt du mit Zählernummer und Zählerstand am Einzugstag einen Stromvertrag ab. Andernfalls greift zunächst die örtliche Grundversorgung (in Worms z. B. über EWR).',
      },
    },
    {
      id: 'household-utilities',
      title: {
        en: 'Household utilities',
        de: 'Nebenkosten und Energie im Haushalt',
      },
      body: {
        en: 'For electricity and gas, you pay fixed monthly advance installments (Abschlag). Once a year, the supplier reads the meter and compares your actual consumption with your advance payments, resulting in either a refund or an additional bill.',
        de: 'Für Strom oder Gas zahlst du monatliche Abschläge. Einmal jährlich wird der tatsächliche Verbrauch mit den Vorauszahlungen abgeglichen, was zu einer Gutschrift oder Nachzahlung führt.',
      },
    },
    {
      id: 'contract-cancellation',
      title: {
        en: 'Contract duration and cancellation conditions',
        de: 'Laufzeit und Kündigungsfristen',
      },
      body: {
        en: 'Always inspect minimum contract duration (Mindestlaufzeit) and notice period (Kündigungsfrist) in the standardized contract summary before signing. Under German consumer law, after an initial fixed term expires, contracts generally renew monthly with a 1-month notice period, so always check your exact terms.',
        de: 'Prüfe vor Unterschrift immer Mindestlaufzeit und Kündigungsfrist in der Vertragszusammenfassung. Nach Ablauf einer Erstlaufzeit verlängern sich Verträge in der Regel auf unbestimmte Zeit mit kurzer Kündigungsfrist. Lies stets die genauen Bedingungen.',
      },
    },
    {
      id: 'rundfunkbeitrag',
      title: {
        en: 'German broadcasting contribution (Rundfunkbeitrag)',
        de: 'Rundfunkbeitrag verstehen',
      },
      body: {
        en: 'In Germany, every household (one payment per apartment, not per person) contributes to public broadcasting via the Rundfunkbeitrag. After registering your address (Anmeldung), you receive a registration letter from ARD ZDF Deutschlandradio Beitragsservice. In a WG, flatmates share one household contribution using one Beitragsnummer.',
        de: 'In Deutschland fällt pro Wohnung (nicht pro Person) der gesetzliche Rundfunkbeitrag an. Nach der Anmeldung erhältst du ein Schreiben vom Beitragsservice. In einer WG teilen sich Mitbewohnende eine gemeinsame Beitragsnummer.',
      },
    },
  ],
  steps: [
    {
      title: { en: 'Check what your rent already includes', de: 'Prüfen, was in der Miete enthalten ist' },
      description: {
        en: 'Ask your landlord or WG whether internet, electricity and Rundfunkbeitrag are already covered.',
        de: 'Kläre mit Vermietenden oder WG, ob Internet, Strom und Rundfunkbeitrag schon geregelt sind.',
      },
    },
    {
      title: { en: 'Photograph meter readings on move-in day', de: 'Zählerstände beim Einzug fotografieren' },
      description: {
        en: 'Take a clear photo of your electricity meter and serial number when receiving the keys.',
        de: 'Fotografiere Stromzähler und Zählernummer direkt bei der Schlüsselübergabe.',
      },
    },
    {
      title: { en: 'Set calendar reminders for contract notices', de: 'Kündigungsfristen im Kalender notieren' },
      description: {
        en: 'Track contract start dates and notice periods in case you move or graduate.',
        de: 'Notiere Vertragsbeginn und Kündigungsfristen für eventuelle Umzüge.',
      },
    },
  ],
  checklistTitle: {
    en: 'Interactive Connectivity and Utilities Checklist',
    de: 'Interaktive Checkliste: Mobilfunk, Internet und Energie',
  },
  checklist: [
    {
      id: 'util_chk_1',
      text: {
        en: 'Verify Type F and Europlug power adapters for your laptop and phone chargers',
        de: 'Passende Schuko- und Eurostecker-Adapter für Laptop und Ladegeräte prüfen',
      },
    },
    {
      id: 'util_chk_2',
      text: {
        en: 'Choose between a flexible prepaid SIM or contract after checking ID verification rules',
        de: 'Zwischen flexiblem Prepaid-Tarif und Laufzeitvertrag abwägen',
      },
    },
    {
      id: 'util_chk_3',
      text: {
        en: 'Record electricity meter number and reading on move-in day if renting independently',
        de: 'Bei eigener Wohnung Zählernummer und Zählerstand am Einzugstag notieren',
      },
    },
    {
      id: 'util_chk_4',
      text: {
        en: 'Coordinate household Rundfunkbeitrag registration or share your WG Beitragsnummer',
        de: 'Rundfunkbeitrag für die Wohnung anmelden oder WG-Beitragsnummer abstimmen',
      },
    },
  ],
  resources: [
    {
      id: 'telekom',
      name: 'Telekom MagentaEINS',
      url: 'https://www.telekom.de/shop/optionen/mobilfunk-optionen/magenta-eins-vertragsvorteil',
      description: {
        en: 'Combined home internet, landline and mobile options from Deutsche Telekom.',
        de: 'Kombi-Angebote für Festnetz-Internet, Telefon und Mobilfunk der Deutschen Telekom.',
      },
      type: 'commercial_provider',
      icon: 'wifi',
    },
    {
      id: 'vodafone',
      name: 'Vodafone Kombi',
      url: 'https://www.vodafone.de/privat/vodafonekombi.html',
      description: {
        en: 'Combined mobile, cable and broadband packages from Vodafone.',
        de: 'Kombi-Pakete für Mobilfunk, Kabel und Internet von Vodafone.',
      },
      type: 'commercial_provider',
      icon: 'wifi',
    },
    {
      id: 'o2',
      name: 'O2',
      url: 'https://www.o2online.de/',
      description: {
        en: 'Mobile network and home internet plans from O2.',
        de: 'Mobilfunk- und Internetanbieter mit Kombitarifen.',
      },
      type: 'commercial_provider',
      icon: 'wifi',
    },
    {
      id: 'aldi-talk',
      name: 'ALDI TALK',
      url: 'https://www.alditalk.de/',
      description: {
        en: 'Prepaid mobile SIM starter packs and flexible options.',
        de: 'Prepaid-Mobilfunktarife und Starter-Sets.',
      },
      type: 'commercial_provider',
      icon: 'wifi',
    },
    {
      id: 'lidl-connect',
      name: 'Lidl Connect',
      url: 'https://www.lidl.de/',
      description: {
        en: 'Retail prepaid mobile options available in supermarkets.',
        de: 'Prepaid-Mobilfunkangebote im Einzelhandel.',
      },
      type: 'commercial_provider',
      icon: 'wifi',
    },
    {
      id: 'check24',
      name: 'CHECK24',
      url: 'https://www.check24.de/',
      description: {
        en: 'Commercial comparison portal for broadband, mobile and electricity tariffs.',
        de: 'Kommerzielles Vergleichsportal für Internet-, Mobilfunk- und Stromtarife.',
      },
      type: 'commercial_provider',
      icon: 'globe',
    },
    {
      id: 'bundesnetzagentur',
      name: 'Bundesnetzagentur',
      url: 'https://www.bundesnetzagentur.de/',
      description: {
        en: 'Federal Network Agency providing official consumer rights info on telecom and energy.',
        de: 'Bundesnetzagentur mit offiziellen Verbraucherrechten zu Telekommunikation und Energie.',
      },
      type: 'official_government',
      icon: 'shield',
    },
    {
      id: 'rundfunkbeitrag',
      name: 'Rundfunkbeitrag',
      url: 'https://www.rundfunkbeitrag.de/',
      description: {
        en: 'Official portal to register, update or share a household broadcasting fee account.',
        de: 'Offizielles Portal zur Anmeldung und Verwaltung des Rundfunkbeitrags.',
      },
      type: 'official_government',
      icon: 'landmark',
    },
    {
      id: 'ewr-worms',
      name: 'EWR - Regional energy provider',
      url: 'https://www.ewr.de/',
      description: {
        en: 'Regional energy and utility provider serving Worms and Rheinhessen.',
        de: 'Regionaler Energieversorger für Worms und Rheinhessen.',
      },
      type: 'local_service',
      icon: 'zap',
    },
  ],
  practicalTips: [
    {
      en: 'Before signing any 24-month broadband contract, ask what happens if you move abroad or to a dorm that already has internet.',
      de: 'Prüfe vor einem 24-Monats-Vertrag die Sonderkündigungsregeln bei Umzug ins Ausland oder ins Wohnheim.',
    },
    {
      en: 'In Germany, wall sockets use Type F (Schuko) at 230V / 50Hz. Check your device chargers before plugging them in.',
      de: 'Deutsche Steckdosen nutzen Typ F (Schuko) mit 230V / 50Hz. Prüfe deine Netzteile vor dem Anschließen.',
    },
  ],
  vocabulary: [
    {
      term: 'Prepaid',
      explanation: {
        en: 'Pay-as-you-go mobile SIM plan without long-term binding contract.',
        de: 'Guthabenbasierter Mobilfunktarif ohne lange Vertragsbindung.',
      },
    },
    {
      term: 'Laufzeit',
      explanation: {
        en: 'Agreed duration or minimum term of a contract, such as monthly, 12 months or 24 months.',
        de: 'Vereinbarte Vertragslaufzeit (z. B. monatlich, 12 oder 24 Monate).',
      },
    },
    {
      term: 'Kündigungsfrist',
      explanation: {
        en: 'Mandatory advance notice period required to cancel a contract on time.',
        de: 'Frist, bis wann eine Kündigung spätestens eingehen muss.',
      },
    },
    {
      term: 'Strom',
      explanation: {
        en: 'Electrical power supplied to your apartment.',
        de: 'Elektrische Energieversorgung für den Haushalt.',
      },
    },
    {
      term: 'Abschlag',
      explanation: {
        en: 'Fixed monthly advance payment toward annual electricity or heating usage.',
        de: 'Monatliche Vorauszahlung auf die spätere Jahresabrechnung.',
      },
    },
    {
      term: 'Rundfunkbeitrag',
      explanation: {
        en: 'Mandatory household contribution supporting German public radio and television.',
        de: 'Gesetzlicher Haushaltsbeitrag für den öffentlich-rechtlichen Rundfunk.',
      },
    },
  ],
  wormsLocalInfo: {
    title: {
      en: 'Utilities and connectivity in Worms',
      de: 'Versorgung und Internet in Worms',
    },
    summary: {
      en: 'EWR acts as the regional utility provider in Worms, while major mobile and fixed-line carriers serve the city area.',
      de: 'In Worms ist die EWR der regionale Energieversorger; Mobilfunk- und Internetanbieter decken das Stadtgebiet ab.',
    },
    highlights: [
      {
        en: 'Check eduroam Wi-Fi setup if you are studying at Hochschule Worms for seamless campus internet.',
        de: 'Richte als Studierende der Hochschule Worms direkt das Campus-WLAN eduroam ein.',
      },
    ],
  },
  faqs: [
    {
      question: {
        en: 'How can I arrange home internet and a mobile plan?',
        de: 'Wie kann ich Festnetz-Internet und einen Mobilfunktarif abschließen?',
      },
      answer: {
        en: 'Check whether your apartment or WG already includes internet. If you need your own connection, compare providers such as Telekom MagentaEINS, Vodafone Kombi and O2 for combined home internet, Wi-Fi, landline and mobile plans. In our shop, the Complete Connectivity Package outlines an estimated budget of EUR 100.00 per month and links directly to these providers.',
        de: 'Prüfe zuerst, ob in deiner Wohnung oder WG bereits Internet vorhanden ist. Für einen eigenen Anschluss kannst du Kombitarife von Anbietern wie Telekom MagentaEINS, Vodafone Kombi oder O2 vergleichen. Im Shop stellt das Komplett-Konnektivitätspaket ein geschätztes Monatsbudget von 100,00 EUR vor und verlinkt direkt zu den Anbietern.',
      },
    },
    {
      question: {
        en: 'Do all roommates in a WG pay Rundfunkbeitrag separately?',
        de: 'Müssen alle Mitbewohnenden einer WG den Rundfunkbeitrag einzeln zahlen?',
      },
      answer: {
        en: 'No. Only one person pays per apartment or household, and roommates can register under that same Beitragsnummer and split the cost privately.',
        de: 'Nein. Pro Wohnung wird nur ein Beitrag gezahlt; Mitbewohnende geben dieselbe Beitragsnummer an und teilen die Kosten intern.',
      },
    },
    {
      question: {
        en: 'Can I compare contract providers neutrally?',
        de: 'Wie vergleiche ich Anbieter möglichst neutral?',
      },
      answer: {
        en: 'Check official provider websites, consumer guidance on Bundesnetzagentur or Verbraucherzentrale and always read the mandatory contract summary (Vertragszusammenfassung).',
        de: 'Nutze direkte Anbieterseiten, Verbraucherhinweise der Bundesnetzagentur und lies stets die gesetzliche Vertragszusammenfassung.',
      },
    },
  ],
  recommendedProductIds: ['complete-connectivity-package', 'power-adapter-kit'],
};
