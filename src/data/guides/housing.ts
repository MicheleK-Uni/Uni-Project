import type { GuideCategoryDetail } from '../../types/guides';

export const housingGuide: GuideCategoryDetail = {
  id: 'housing',
  introduction: {
    en: 'Finding accommodation in Germany before your first semester or job start in Worms works best when you prepare documents early and know the local housing terms. This guide covers apartments, shared flats (WGs), student dorms, temporary stays, required move-in confirmation and scam prevention.',
    de: 'Die Wohnungssuche in Deutschland vor dem Semester- oder Jobstart in Worms gelingt am besten mit vorbereiteten Unterlagen und Kenntnis der wichtigsten Mietbegriffe. Dieser Ratgeber erklärt Wohnungen, WGs, Wohnheime, Zwischenmiete, die nötige Einzugsbestätigung und Schutz vor Betrug.',
  },
  wohnungsgeberHighlight: {
    title: {
      en: 'Important: Obtain your Wohnungsgeberbestätigung after moving in',
      de: 'Wichtig: Wohnungsgeberbestätigung nach dem Einzug einholen',
    },
    body: {
      en: 'When moving into a rented property in Germany, you need to obtain a Wohnungsgeberbestätigung (housing provider confirmation) from your landlord or housing provider. This document is required for registering your address (Anmeldung) at the local Bürgerbüro. A rental agreement alone is generally not sufficient.',
      de: 'Beim Einzug in eine Mietwohnung oder ein Zimmer in Deutschland benötigst du vom Vermieter oder Wohnungsgeber eine Wohnungsgeberbestätigung. Dieses Dokument ist für die Wohnsitzanmeldung (Anmeldung) beim örtlichen Bürgerbüro erforderlich. Ein Mietvertrag allein reicht in der Regel nicht aus.',
    },
    wormsLinkUrl: 'https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=261',
    wormsLinkLabel: {
      en: 'Official City of Worms registration information',
      de: 'Offizielle Infos der Stadt Worms zur Anmeldung',
    },
  },
  topics: [
    {
      id: 'find-apartment',
      title: {
        en: 'How to find an apartment in Germany',
        de: 'Wie man in Deutschland eine Wohnung findet',
      },
      body: {
        en: 'Most apartments in Germany are advertised online on property portals, local classifieds or university boards. Landlords often receive many applications, so writing a concise, friendly introduction message in German or English and attaching your key documents increases your chances of receiving a viewing invitation (Besichtigungstermin).',
        de: 'Die meisten Wohnungen werden online über Immobilienportale, Kleinanzeigen oder Hochschulbörsen inseriert. Da Vermietende oft viele Anfragen erhalten, erhöht eine höfliche, kurze Vorstellung mit vorbereiteten Unterlagen die Chance auf einen Besichtigungstermin.',
      },
    },
    {
      id: 'shared-wg',
      title: {
        en: 'Shared apartments (WG, Wohngemeinschaft)',
        de: 'Wohngemeinschaften (WG)',
      },
      body: {
        en: 'A Wohngemeinschaft (WG) means sharing an apartment with flatmates where each person has a private bedroom and shares the kitchen and bathroom. WGs are popular among students and young professionals in Worms because costs like electricity and internet are split and it helps you meet people quickly.',
        de: 'In einer Wohngemeinschaft (WG) hat jede Person ein eigenes Zimmer, während Küche und Bad geteilt werden. WGs sind bei Studierenden und Berufseinsteigenden in Worms beliebt, da Nebenkosten geteilt werden und man schnell Anschluss findet.',
      },
    },
    {
      id: 'student-accommodation',
      title: {
        en: 'Student accommodation in Worms',
        de: 'Studierendenwohnheime in Worms',
      },
      body: {
        en: 'Public student halls in Worms are managed by Studierendenwerk Vorderpfalz, and Hochschule Worms also supports international students via its Housing Portal. Places are limited and allocated in advance, so applying as soon as you receive your admission letter is strongly recommended.',
        de: 'Öffentliche Wohnheime in Worms werden vom Studierendenwerk Vorderpfalz verwaltet; zusätzlich unterstützt die Hochschule Worms über ihr Housing-Portal. Da die Plätze begrenzt sind, empfiehlt sich eine Bewerbung direkt nach Erhalt der Zulassung.',
      },
    },
    {
      id: 'temporary-accommodation',
      title: {
        en: 'Temporary accommodation (Zwischenmiete)',
        de: 'Übergangswohnen und Zwischenmiete',
      },
      body: {
        en: 'If you have not secured a long-term room before arriving, short-term sublets (Zwischenmiete), hostels or temporary apartments can bridge your first weeks while you attend in-person viewings in Worms. Check in advance whether your temporary housing provider can issue a Wohnungsgeberbestätigung for address registration.',
        de: 'Falls vor der Ankunft noch kein festes Zimmer gefunden wurde, helfen Zwischenmieten, Hostels oder möblierte Übergangswohnungen für die ersten Wochen. Prüfe vorab, ob du für die Anmeldung eine Wohnungsgeberbestätigung erhalten kannst.',
      },
    },
    {
      id: 'application-documents',
      title: {
        en: 'Rental application documents',
        de: 'Unterlagen für die Wohnungsbewerbung',
      },
      body: {
        en: 'Typical rental applications include a short personal introduction, proof of income or financial support (such as a work contract, scholarship or blocked account confirmation), a copy of your passport or ID and, once you live in Germany, a SCHUFA credit report or Mieterselbstauskunft (tenant self-disclosure form).',
        de: 'Typische Bewerbungsunterlagen sind ein kurzes Anschreiben, Einkommens- oder Finanzierungsnachweise (Arbeitsvertrag, Stipendium oder Sperrkonto), ein Ausweisdokument sowie, sobald in Deutschland vorhanden, eine SCHUFA-Auskunft oder Mieterselbstauskunft.',
      },
    },
    {
      id: 'rental-deposits',
      title: {
        en: 'Rental deposits (Kaution)',
        de: 'Mietkaution verstehen',
      },
      body: {
        en: 'Under German rental law, landlords usually request a security deposit (Kaution) of up to three months of cold rent (Kaltmiete). The deposit is held securely and returned after you move out, provided there is no unpaid rent or damage beyond normal wear and tear.',
        de: 'Vermieterinnen und Vermieter verlangen meist eine Kaution von bis zu drei Kaltmieten. Sie dient als Sicherheit und wird nach dem Auszug zurückgezahlt, sofern keine offenen Forderungen oder Schäden vorliegen.',
      },
    },
    {
      id: 'avoid-scams',
      title: {
        en: 'How to avoid rental scams',
        de: 'Mietbetrug erkennen und vermeiden',
      },
      body: {
        en: 'Never transfer money, deposits or passport scans to strangers before viewing the apartment in person or verifying the landlord through an official university or institutional channel. Be cautious of listings with unrealistically low rent, stories about landlords living abroad who want to mail keys after payment or pressure to pay via anonymous transfer services.',
        de: 'Überweise niemals Geld oder Kaution vorab ohne Besichtigung oder verifizierten Vertragspartner. Sei misstrauisch bei extrem niedrigen Preisen, angeblichen Vermietern im Ausland, die Schlüssel per Post schicken wollen, oder Zeitdruck bei der Zahlung.',
      },
    },
  ],
  steps: [
    {
      title: { en: 'Find accommodation', de: 'Unterkunft finden' },
      description: {
        en: 'Search portals such as Studierendenwerk Vorderpfalz, the Hochschule Worms Housing Portal, WG-Gesucht, ImmoScout24, Immowelt or Kleinanzeigen with your prepared application folder.',
        de: 'Nutze Portale wie Studierendenwerk Vorderpfalz, das Hochschule Worms Housing Portal, WG-Gesucht, ImmoScout24, Immowelt oder Kleinanzeigen mit deinen vorbereiteten Unterlagen.',
      },
    },
    {
      title: { en: 'Sign the rental agreement', de: 'Mietvertrag unterschreiben' },
      description: {
        en: 'Check Kaltmiete, Warmmiete, Nebenkosten, Kaution and cancellation periods carefully before signing your Mietvertrag.',
        de: 'Prüfe Kaltmiete, Warmmiete, Nebenkosten, Kaution und Kündigungsfristen sorgfältig vor der Unterschrift.',
      },
    },
    {
      title: { en: 'Move into the accommodation', de: 'In die Unterkunft einziehen' },
      description: {
        en: 'Complete key handover, document existing room condition in an Übergabeprotokoll and place your name on the mailbox.',
        de: 'Übernimm die Schlüssel, dokumentiere den Zustand im Übergabeprotokoll und bringe deinen Namen am Briefkasten an.',
      },
    },
    {
      title: { en: 'Obtain the Wohnungsgeberbestätigung', de: 'Wohnungsgeberbestätigung einholen' },
      description: {
        en: 'Ask your landlord or housing provider to sign and hand over the Wohnungsgeberbestätigung. A rental agreement alone is generally not sufficient for registration.',
        de: 'Lass dir vom Vermieter oder Wohnungsgeber die unterschriebene Wohnungsgeberbestätigung aushändigen. Der Mietvertrag allein reicht für die Anmeldung grundsätzlich nicht aus.',
      },
    },
    {
      title: { en: 'Register your address at the Bürgerbüro', de: 'Wohnsitz beim Bürgerbüro anmelden' },
      description: {
        en: 'Book an appointment at the City of Worms Bürgerbüro and bring your passport together with the Wohnungsgeberbestätigung.',
        de: 'Buche einen Termin beim Bürgerbüro der Stadt Worms und bringe Reisepass sowie die Wohnungsgeberbestätigung mit.',
      },
    },
  ],
  checklistTitle: {
    en: 'Interactive Rental Preparation Checklist',
    de: 'Interaktive Checkliste: Wohnungssuche',
  },
  checklist: [
    {
      id: 'housing_chk_1',
      text: {
        en: 'Draft a short personal introduction message (EN and DE) for landlords and WGs',
        de: 'Kurze Vorstellung für Vermietende und WGs (DE und EN) vorbereiten',
      },
    },
    {
      id: 'housing_chk_2',
      text: {
        en: 'Gather proof of income, blocked account or university admission letter',
        de: 'Einkommens-, Sperrkonto- oder Zulassungsnachweis bereitlegen',
      },
    },
    {
      id: 'housing_chk_3',
      text: {
        en: 'Apply to Studierendenwerk Vorderpfalz and Hochschule Worms Housing Portal',
        de: 'Bei Studierendenwerk Vorderpfalz und Hochschule Worms Housing Portal bewerben',
      },
    },
    {
      id: 'housing_chk_4',
      text: {
        en: 'Verify Warmmiete, Kaltmiete and Kaution details before signing the Mietvertrag or paying',
        de: 'Warmmiete, Kaltmiete und Kautionsbedingungen vor Unterschrift und Zahlung prüfen',
      },
    },
    {
      id: 'housing_chk_5',
      text: {
        en: 'Obtain a signed Wohnungsgeberbestätigung from your landlord or housing provider after moving in (required for Anmeldung at the Bürgerbüro)',
        de: 'Nach dem Einzug eine unterschriebene Wohnungsgeberbestätigung vom Vermieter oder Wohnungsgeber einholen (Pflicht für die Anmeldung im Bürgerbüro)',
      },
    },
    {
      id: 'housing_chk_6',
      text: {
        en: 'Register your address at the Worms Bürgerbüro with passport and Wohnungsgeberbestätigung',
        de: 'Wohnsitz beim Bürgerbüro Worms mit Reisepass und Wohnungsgeberbestätigung anmelden',
      },
    },
  ],
  resources: [
    {
      id: 'wg-gesucht',
      name: 'WG-Gesucht',
      url: 'https://www.wg-gesucht.de/',
      description: {
        en: 'Shared apartments, rooms and student accommodation.',
        de: 'WG-Zimmer, Apartments und studentische Unterkünfte.',
      },
      type: 'commercial_provider',
      icon: 'building',
    },
    {
      id: 'immoscout24',
      name: 'ImmoScout24',
      url: 'https://www.immobilienscout24.de/',
      description: {
        en: 'Apartments and houses for rent.',
        de: 'Mietwohnungen und Häuser in ganz Deutschland.',
      },
      type: 'commercial_provider',
      icon: 'building',
    },
    {
      id: 'immowelt',
      name: 'Immowelt',
      url: 'https://www.immowelt.de/',
      description: {
        en: 'Rental property listings.',
        de: 'Angebote für Mietwohnungen und Apartments.',
      },
      type: 'commercial_provider',
      icon: 'building',
    },
    {
      id: 'kleinanzeigen',
      name: 'Kleinanzeigen',
      url: 'https://www.kleinanzeigen.de/',
      description: {
        en: 'Private accommodation listings and second-hand furniture.',
        de: 'Private Wohnungsanzeigen und gebrauchte Möbel.',
      },
      type: 'commercial_provider',
      icon: 'shopping',
    },
    {
      id: 'hs-worms-housing',
      name: 'Hochschule Worms Housing Portal',
      url: 'https://housing.hs-worms.de/',
      description: {
        en: 'Accommodation assistance for international students.',
        de: 'Unterstützung bei der Wohnungssuche für internationale Studierende.',
      },
      type: 'university_service',
      icon: 'graduation',
    },
    {
      id: 'hs-worms-living',
      name: 'Hochschule Worms - Living in Worms',
      url: 'https://www.hs-worms.de/studium/orientieren/wohnen-in-worms/',
      description: {
        en: 'Local housing information and student accommodation.',
        de: 'Lokale Wohninfos und Angebote für Studierende in Worms.',
      },
      type: 'university_service',
      icon: 'graduation',
    },
    {
      id: 'studierendenwerk-vp',
      name: 'Studierendenwerk Vorderpfalz',
      url: 'https://www.studierendenwerk-vorderpfalz.de/',
      description: {
        en: 'Student housing and student services.',
        de: 'Studierendenwohnheime und studentische Services.',
      },
      type: 'university_service',
      icon: 'graduation',
    },
    {
      id: 'worms-registration-housing',
      name: 'City of Worms - Address Registration (Anmeldung)',
      url: 'https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=261',
      description: {
        en: 'Official City of Worms service details for registering your address with a Wohnungsgeberbestätigung.',
        de: 'Offizielle Informationen der Stadt Worms zur Wohnsitzanmeldung mit Wohnungsgeberbestätigung.',
      },
      type: 'official_government',
      icon: 'landmark',
    },
  ],
  practicalTips: [
    {
      en: 'Many German apartments are rented unfurnished, sometimes even without kitchen cabinets or ceiling lights. Always verify what is included in the listing.',
      de: 'Viele Wohnungen in Deutschland werden unmöbliert vermietet, teils ohne Einbauküche oder Lampen. Prüfe immer die Ausstattung im Inserat.',
    },
    {
      en: 'Take dated photos of every room during handover (Übergabeprotokoll) so existing scuffs or marks are documented.',
      de: 'Erstelle bei der Wohnungsübergabe Fotos und ein Übergabeprotokoll, um bestehende Mängel festzuhalten.',
    },
    {
      en: 'Also check neighboring towns along the regional rail line such as Frankenthal, Osthofen or Bobenheim-Roxheim if central Worms has limited availability.',
      de: 'Falls im Wormser Zentrum wenig frei ist, lohnt sich auch der Blick auf Orte mit guter Bahnanbindung wie Osthofen oder Frankenthal.',
    },
  ],
  vocabulary: [
    {
      term: 'Kaltmiete',
      explanation: {
        en: 'Base rent for the living space only, excluding heating, water and building service charges.',
        de: 'Grundmiete für den Wohnraum ohne Heiz-, Wasser- und Betriebskosten.',
      },
    },
    {
      term: 'Warmmiete',
      explanation: {
        en: 'Total monthly rent including Kaltmiete plus advance payments for utilities (Nebenkosten).',
        de: 'Gesamtmiete inklusive Kaltmiete und Vorauszahlung für Nebenkosten.',
      },
    },
    {
      term: 'Nebenkosten',
      explanation: {
        en: 'Additional operating and utility costs such as water, heating, waste collection and building upkeep.',
        de: 'Betriebs- und Nebenkosten wie Wasser, Heizung, Müllabfuhr und Hausreinigung.',
      },
    },
    {
      term: 'Kaution',
      explanation: {
        en: 'Refundable security deposit paid at the start of a tenancy, legally capped at 3 months of Kaltmiete.',
        de: 'Rückzahlbare Mietsicherheit zu Mietbeginn, gesetzlich maximal 3 Kaltmieten.',
      },
    },
    {
      term: 'Mietvertrag',
      explanation: {
        en: 'Written rental agreement setting out rent, deposit, house rules and cancellation notice periods.',
        de: 'Schriftlicher Mietvertrag mit Konditionen, Kaution und Kündigungsfristen.',
      },
    },
    {
      term: 'WG',
      explanation: {
        en: 'Wohngemeinschaft: a shared apartment where residents rent private bedrooms and share common areas.',
        de: 'Wohngemeinschaft: gemeinsame Wohnung mit eigenem Zimmer und geteilter Küche und Bad.',
      },
    },
    {
      term: 'Wohnungsgeberbestätigung',
      explanation: {
        en: 'Mandatory written confirmation from your landlord or housing provider proving move-in, required for Anmeldung at the Bürgerbüro.',
        de: 'Pflichtbescheinigung des Vermieters oder Wohnungsgebers über den Einzug, erforderlich für die Anmeldung im Bürgerbüro.',
      },
    },
  ],
  wormsLocalInfo: {
    title: {
      en: 'Housing context in Worms',
      de: 'Wohnen in Worms im Überblick',
    },
    summary: {
      en: 'Worms is a compact Rhine city where Hochschule Worms is within easy walking or cycling distance of central neighborhoods like Innenstadt, Westend and Hochheim.',
      de: 'Worms ist eine kompakte Stadt am Rhein: Die Hochschule Worms ist aus der Innenstadt, dem Westend oder Hochheim bequem zu Fuß oder mit dem Fahrrad erreichbar.',
    },
    highlights: [
      {
        en: 'Student dormitories near campus are coordinated by Studierendenwerk Vorderpfalz.',
        de: 'Studierendenwohnheime in Campusnähe werden vom Studierendenwerk Vorderpfalz vergeben.',
      },
      {
        en: 'International degree and exchange students can contact the Hochschule Worms Housing Portal for guidance.',
        de: 'Internationale Studierende erhalten über das Hochschule Worms Housing Portal gezielte Unterstützung.',
      },
    ],
  },
  faqs: [
    {
      question: {
        en: 'What is a Wohnungsgeberbestätigung?',
        de: 'Was ist eine Wohnungsgeberbestätigung?',
      },
      answer: {
        en: 'A Wohnungsgeberbestätigung is a written housing provider confirmation signed by your landlord or housing provider confirming that you have moved into the property. It is required when registering your address (Anmeldung) at the local Bürgerbüro, and a rental agreement alone is generally not sufficient.',
        de: 'Eine Wohnungsgeberbestätigung ist eine schriftliche Bestätigung des Vermieters oder Wohnungsgebers über deinen Einzug. Sie wird für die Wohnsitzanmeldung (Anmeldung) beim Bürgerbüro benötigt; der Mietvertrag allein reicht in der Regel nicht aus.',
      },
    },
    {
      question: {
        en: 'Where can I obtain a Wohnungsgeberbestätigung?',
        de: 'Wo erhalte ich eine Wohnungsgeberbestätigung?',
      },
      answer: {
        en: 'You obtain the Wohnungsgeberbestätigung directly from your landlord, property management company or student dorm administration when you move in.',
        de: 'Du erhältst die Wohnungsgeberbestätigung direkt von deinem Vermieter, der Hausverwaltung oder der Wohnheimverwaltung beim Einzug.',
      },
    },
    {
      question: {
        en: 'Where can I buy affordable furniture?',
        de: 'Wo kann ich bezahlbare Möbel kaufen?',
      },
      answer: {
        en: 'Affordable furniture in Germany is widely available at stores like IKEA and POCO, as well as second-hand on Kleinanzeigen. WelcomeMate also presents an illustrative Starter Furniture Package (EUR 500.00 one-time estimate) linking directly to these providers.',
        de: 'Bezahlbare Möbel gibt es zum Beispiel bei IKEA, POCO oder gebraucht über Kleinanzeigen. WelcomeMate zeigt im Shop außerdem ein illustratives Starter-Möbelpaket (500,00 EUR Einmalschätzung) mit direkten Links zu diesen Anbietern.',
      },
    },
    {
      question: {
        en: 'How early should I start looking for housing in Worms?',
        de: 'Wie früh sollte ich in Worms mit der Wohnungssuche beginnen?',
      },
      answer: {
        en: 'Start 2 to 3 months before semester start, especially before October and April, as demand from incoming students peaks during those weeks.',
        de: 'Idealerweise 2 bis 3 Monate vor Semesterbeginn, besonders vor Oktober und April, da dann die Nachfrage neuer Studierender am höchsten ist.',
      },
    },
    {
      question: {
        en: 'Do I always need a SCHUFA report as a brand-new arrival?',
        de: 'Brauche ich direkt bei der Ankunft schon eine SCHUFA-Auskunft?',
      },
      answer: {
        en: 'Newcomers arriving from abroad usually do not have a German credit history yet. Explain this politely and provide proof of admission, work contract or blocked account instead.',
        de: 'Neuankömmlinge haben oft noch keine deutsche Kredithistorie. Erkläre dies offen und lege stattdessen Zulassung, Arbeitsvertrag oder Sperrkonto-Nachweis bei.',
      },
    },
  ],
  recommendedProductIds: ['starter-furniture-package', 'bedding-starter', 'power-adapter-kit'],
};
