import type { GuideCategoryDetail } from '../../types/guides';

export const everydayGuide: GuideCategoryDetail = {
  id: 'everyday',
  introduction: {
    en: 'Daily routines in Germany have a few distinctive habits, from bringing your own shopping bag and returning deposit bottles (Pfand) to Sunday shop closures and careful waste separation. Here is how to feel at home quickly in Worms.',
    de: 'Der Alltag in Deutschland bringt einige typische Besonderheiten mit sich, von eigenen Einkaufstaschen über das Pfandsystem bis zu geschlossenen Geschäften am Sonntag und konsequenter Mülltrennung. So findest du dich in Worms schnell zurecht.',
  },
  topics: [
    {
      id: 'grocery-shopping',
      title: {
        en: 'Affordable grocery shopping',
        de: 'Günstig Lebensmittel einkaufen',
      },
      body: {
        en: 'Bring reusable cloth bags to supermarkets, since plastic or paper bags cost extra at checkout, and pack items quickly at the end of the conveyor belt into your bag or trolley. Weekly flyers highlight rotating special offers (Sonderangebot) on fresh produce and staples.',
        de: 'Bringe eigene Taschen zum Einkaufen mit, da Tüten extra kosten, und packe an der Kasse zügig ein. Wöchentliche Prospekte zeigen wechselnde Sonderangebote für Grundnahrungsmittel und frische Produkte.',
      },
    },
    {
      id: 'supermarkets-discounters',
      title: {
        en: 'Supermarkets and discount stores',
        de: 'Supermärkte, Discounter und Drogerien',
      },
      body: {
        en: 'Germany distinguishes between discount chains (like ALDI SÜD and Lidl, known for lower-priced store brands) and full-range supermarkets (like REWE and EDEKA, carrying wider specialty selections). Drugstores (Drogerien) such as dm and Rossmann sell toiletries, cleaning supplies and household basics.',
        de: 'Man unterscheidet zwischen Discountern (z. B. ALDI SÜD, Lidl) mit günstigen Eigenmarken und Vollsortimentern (z. B. REWE, EDEKA) mit größerer Auswahl. Drogerien wie dm und Rossmann führen Hygiene- und Haushaltsartikel.',
      },
    },
    {
      id: 'waste-separation',
      title: {
        en: 'Recycling and waste separation',
        de: 'Mülltrennung und Recycling',
      },
      body: {
        en: 'Sorting household waste accurately is standard across Germany. Typical bins include residual waste (Restmüll), organic waste (Biomüll), paper and cardboard (Altpapier), packaging (Gelber Sack / Gelbe Tonne) and glass containers separated by color (white, green and brown) at neighborhood collection banks.',
        de: 'Mülltrennung gehört fest zum Alltag: Restmüll, Biomüll, Altpapier, Verpackungen (Gelber Sack / Gelbe Tonne) sowie nach Farben sortiertes Altglas an Sammelcontainern. In Worms informiert der ebwo über lokale Abholregeln.',
      },
    },
    {
      id: 'pfand',
      title: {
        en: 'Bottle deposits (Pfand)',
        de: 'Pfandsystem für Flaschen und Dosen',
      },
      body: {
        en: 'Most plastic bottles, cans and many glass beverage bottles carry a refundable deposit (Pfand) paid at purchase. Return empty, uncrushed bottles with intact labels to reverse vending machines (Pfandautomat) inside supermarkets to print a receipt voucher you deduct from your next grocery bill or redeem for cash.',
        de: 'Auf viele Getränkedosen, Plastik- und Glasflaschen fällt Pfand an. Gib unzerdrückte Flaschen mit lesbarem Etikett am Pfandautomaten im Supermarkt ab und löse den Bon an der Kasse ein.',
      },
    },
    {
      id: 'sunday-shopping',
      title: {
        en: 'Shopping on Sundays (Ruhezeit)',
        de: 'Einkaufen am Sonntag und Ruhezeiten',
      },
      body: {
        en: 'Supermarkets, retail stores and pharmacies (except emergency pharmacies) are closed on Sundays and public holidays across Rhineland-Palatinate, including Worms. Plan grocery shopping by Saturday evening; only bakeries (limited hours), petrol stations and train station shops stay open.',
        de: 'Sonntags und an Feiertagen bleiben Supermärkte und Geschäfte in Worms geschlossen. Erledige deinen Einkauf daher spätestens am Samstag; geöffnet haben nur Bäckereien (eingeschränkt), Tankstellen und einzelne Shops am Bahnhof.',
      },
    },
    {
      id: 'household-essentials',
      title: {
        en: 'Household essentials',
        de: 'Haushalts-Basics besorgen',
      },
      body: {
        en: 'For bedding, kitchenware, laundry detergent and storage boxes, check drugstores, discount non-food aisles and second-hand options or Kleinanzeigen before buying everything new.',
        de: 'Für Bettwäsche, Küchenutensilien, Waschmittel und Boxen lohnen sich Drogerien, Aktionsregale sowie Second-Hand-Läden oder Kleinanzeigen.',
      },
    },
    {
      id: 'student-budget-eating',
      title: {
        en: 'Eating out on a student budget',
        de: 'Günstig essen mit kleinem Budget',
      },
      body: {
        en: 'If you study at Hochschule Worms, the campus Mensa (canteen) offers affordable warm meals with student pricing. Across town, bakeries, street food and lunch menus provide budget-friendly alternatives alongside cooking at home.',
        de: 'Für Studierende bietet die Mensa der Hochschule Worms preiswerte warme Mahlzeiten. Außerdem findest du in Worms Bäckereien, Imbisse und preiswerte Mittagsmenüs.',
      },
    },
    {
      id: 'local-customs',
      title: {
        en: 'Local customs and quiet hours',
        de: 'Alltagsregeln und Ruhezeiten',
      },
      body: {
        en: 'Quiet hours (Ruhezeiten) apply at night (typically 22:00 to 06:00) and all day Sunday, so avoid vacuuming, loud music or noisy chores during those times. Punctuality is appreciated for appointments, and friendly greetings ("Hallo", "Guten Tag", "Tschüss") in small shops are customary.',
        de: 'Abends (meist 22:00 bis 06:00 Uhr) sowie sonntags gelten Ruhezeiten für laute Hausarbeit oder Musik. Pünktlichkeit wird geschätzt und ein freundliches „Hallo“ oder „Tschüss“ im Laden ist üblich.',
      },
    },
  ],
  steps: [
    {
      title: { en: 'Plan groceries before Sunday', de: 'Wocheneinkauf vor Sonntag planen' },
      description: {
        en: 'Check Saturday closing hours so you are stocked up for Sunday.',
        de: 'Erledige Lebensmitteleinkäufe rechtzeitig bis Samstagabend.',
      },
    },
    {
      title: { en: 'Set up recycling bins at home', de: 'Mülltrennung zu Hause einrichten' },
      description: {
        en: 'Keep separate bags or bins for Restmüll, Biomüll, paper, Gelber Sack and Pfand bottles.',
        de: 'Richte getrennte Sammelbehälter für Restmüll, Biomüll, Papier, Gelben Sack und Pfand ein.',
      },
    },
    {
      title: { en: 'Explore Worms Mensa and local markets', de: 'Mensa und Wormser Wochenmarkt entdecken' },
      description: {
        en: 'Try the campus canteen and local shops around Worms center.',
        de: 'Teste die Hochschul-Mensa sowie Einkaufsmöglichkeiten in der Wormser Innenstadt.',
      },
    },
  ],
  checklistTitle: {
    en: 'Interactive Everyday Life Checklist',
    de: 'Interaktive Checkliste: Alltag in Worms',
  },
  checklist: [
    {
      id: 'life_chk_1',
      text: {
        en: 'Pack reusable shopping bags and keep a 1 EUR or 50 cent coin for supermarket carts',
        de: 'Stofftaschen einpacken und 1-Euro- bzw. 50-Cent-Münze für Einkaufswagen bereithalten',
      },
    },
    {
      id: 'life_chk_2',
      text: {
        en: 'Locate your building waste bins and ebwo Worms recycling guidelines',
        de: 'Mülltonnen am Haus und Regeln der ebwo Worms kennenlernen',
      },
    },
    {
      id: 'life_chk_3',
      text: {
        en: 'Test returning empty Pfand bottles at a supermarket Pfandautomat',
        de: 'Leere Pfandflaschen einmal am Pfandautomaten im Supermarkt abgeben',
      },
    },
    {
      id: 'life_chk_4',
      text: {
        en: 'Discover nearby supermarkets and the Hochschule Worms Mensa',
        de: 'Supermärkte in der Nähe und die Mensa der Hochschule Worms erkunden',
      },
    },
  ],
  resources: [
    {
      id: 'aldi-sued',
      name: 'ALDI SÜD',
      url: 'https://www.aldi-sued.de/',
      description: {
        en: 'Discount supermarket chain operating across southern and western Germany including Worms.',
        de: 'Lebensmittel-Discounter mit Filialen auch in Worms.',
      },
      type: 'commercial_provider',
      icon: 'shopping',
    },
    {
      id: 'lidl',
      name: 'Lidl',
      url: 'https://www.lidl.de/',
      description: {
        en: 'Discount grocery chain offering everyday foods, bakery items and household deals.',
        de: 'Lebensmittel-Discounter mit Backshop und Haushaltsartikeln.',
      },
      type: 'commercial_provider',
      icon: 'shopping',
    },
    {
      id: 'rewe',
      name: 'REWE',
      url: 'https://www.rewe.de/',
      description: {
        en: 'Full-range supermarket chain with groceries, fresh produce and store brands.',
        de: 'Supermarkt mit breitem Sortiment an frischen und täglichen Produkten.',
      },
      type: 'commercial_provider',
      icon: 'shopping',
    },
    {
      id: 'edeka',
      name: 'EDEKA',
      url: 'https://www.edeka.de/',
      description: {
        en: 'Supermarket network offering regional foods and broad grocery selections.',
        de: 'Supermarktverbund mit regionaler und vielfältiger Lebensmittelauswahl.',
      },
      type: 'commercial_provider',
      icon: 'shopping',
    },
    {
      id: 'dm',
      name: 'dm',
      url: 'https://www.dm.de/',
      description: {
        en: 'Drugstore chain for toiletries, cosmetics, baby care and household cleaning supplies.',
        de: 'Drogeriemarkt für Pflege-, Hygiene- und Haushaltsprodukte.',
      },
      type: 'commercial_provider',
      icon: 'shopping',
    },
    {
      id: 'rossmann',
      name: 'Rossmann',
      url: 'https://www.rossmann.de/',
      description: {
        en: 'Drugstore retailer with personal care items, snacks and everyday home basics.',
        de: 'Drogerie für Körperpflege, Haushaltsbedarf und Snacks.',
      },
      type: 'commercial_provider',
      icon: 'shopping',
    },
    {
      id: 'mensa-worms',
      name: 'University canteen Worms',
      url: 'https://www.hs-worms.de/footer/service/mensa',
      description: {
        en: 'Information about the Hochschule Worms campus canteen (Mensa) for students.',
        de: 'Infos zur Mensa am Campus der Hochschule Worms.',
      },
      type: 'university_service',
      icon: 'utensils',
    },
    {
      id: 'ebwo-worms',
      name: 'Local waste management Worms',
      url: 'https://www.ebwo.de/',
      description: {
        en: 'Municipal waste management and recycling guidance for the City of Worms (ebwo).',
        de: 'Entsorgungs- und Baubetrieb Worms (ebwo) mit Abfuhr- und Trennhinweisen.',
      },
      type: 'local_service',
      icon: 'recycle',
    },
  ],
  mapsSearches: [
    {
      id: 'maps-supermarkets',
      label: { en: 'Supermarkets in Worms', de: 'Supermärkte in Worms' },
      query: 'Supermarkt Worms',
    },
    {
      id: 'maps-affordable-food',
      label: { en: 'Affordable restaurants in Worms', de: 'Günstige Restaurants in Worms' },
      query: 'günstige Restaurants Worms',
    },
    {
      id: 'maps-halal',
      label: { en: 'Halal restaurants in Worms', de: 'Halal-Restaurants in Worms' },
      query: 'Halal Restaurant Worms',
    },
    {
      id: 'maps-asian-market',
      label: { en: 'Asian supermarkets in Worms', de: 'Asiatische Supermärkte in Worms' },
      query: 'Asia Supermarkt Worms',
    },
    {
      id: 'maps-cafes',
      label: { en: 'Cafes in Worms', de: 'Cafés in Worms' },
      query: 'Cafe Worms',
    },
    {
      id: 'maps-second-hand',
      label: { en: 'Second-hand shops in Worms', de: 'Second-Hand-Läden in Worms' },
      query: 'Second Hand Shop Worms',
    },
  ],
  practicalTips: [
    {
      en: 'Keep glass bottles and jars clean before dropping them into neighborhood Altglas containers between 07:00 and 20:00 on weekdays to avoid noise.',
      de: 'Wirf Altglas werktags nur zwischen 07:00 und 20:00 Uhr ein, um Ruhezeiten einzuhalten.',
    },
    {
      en: 'Look for the DPG Pfand symbol on beverage cans and plastic bottles so you know which ones go into the supermarket return machine.',
      de: 'Achte auf das Pfandsymbol auf Dosen und Flaschen, damit du kein Pfandgeld verschenkst.',
    },
  ],
  vocabulary: [
    {
      term: 'Pfand',
      explanation: {
        en: 'Refundable container deposit paid on eligible bottles and cans and reclaimed at supermarkets.',
        de: 'Rückerstattbares Flaschen- und Dosenpfand.',
      },
    },
    {
      term: 'Restmüll',
      explanation: {
        en: 'Non-recyclable residual household waste (dark or grey bin).',
        de: 'Nicht verwertbarer Restmüll (graue oder schwarze Tonne).',
      },
    },
    {
      term: 'Biomüll',
      explanation: {
        en: 'Compostable organic kitchen and food waste (brown bin).',
        de: 'Kompostierbare Bio- und Küchenabfälle (braune Tonne).',
      },
    },
    {
      term: 'Gelber Sack',
      explanation: {
        en: 'Yellow bag or bin for lightweight packaging materials such as plastics, foils, cans and cartons.',
        de: 'Gelber Sack bzw. Gelbe Tonne für Verpackungen aus Kunststoff, Metall und Verbundstoff.',
      },
    },
    {
      term: 'Sonderangebot',
      explanation: {
        en: 'Weekly or temporary promotional discount offer in supermarkets.',
        de: 'Zeitlich begrenztes Sonderangebot im Handel.',
      },
    },
    {
      term: 'Öffnungszeiten',
      explanation: {
        en: 'Store opening hours. Shops are normally closed on Sundays in Germany.',
        de: 'Öffnungszeiten von Geschäften (sonntags regulär geschlossen).',
      },
    },
  ],
  wormsLocalInfo: {
    title: {
      en: 'Everyday spots in Worms',
      de: 'Alltagstipps für Worms',
    },
    summary: {
      en: 'From discounters near campus and central supermarkets around Kaiserpassage to local waste guidance by ebwo, Worms makes daily errands straightforward.',
      de: 'Von Discountern in Campusnähe über Supermärkte in der Innenstadt bis zu den Abfallinfos des ebwo sind Alltagswege in Worms kurz.',
    },
    highlights: [
      {
        en: 'Use the Google Maps search links below to discover supermarkets, international food stores, cafes and second-hand shops around Worms.',
        de: 'Nutze die Google-Maps-Suchbuttons unten für Supermärkte, internationale Lebensmittelläden, Cafés und Second-Hand-Shops.',
      },
    ],
  },
  faqs: [
    {
      question: {
        en: 'Why do supermarkets charge for bags at the register?',
        de: 'Warum kosten Einkaufstüten an der Kasse extra?',
      },
      answer: {
        en: 'To reduce single-use waste, German stores charge for bags. Almost everyone brings a backpack or reusable tote bag.',
        de: 'Um Verpackungsmüll zu reduzieren, sind Tüten kostenpflichtig. Ein eigener Rucksack oder Stoffbeutel gehört daher dazu.',
      },
    },
    {
      question: {
        en: 'Can I put all glass bottles into the Gelber Sack?',
        de: 'Gehören Glasflaschen in den Gelben Sack?',
      },
      answer: {
        en: 'No. Non-deposit glass jars and bottles belong in public color-sorted Altglas containers, while deposit bottles go back to supermarket Pfand machines.',
        de: 'Nein. Einwegglas ohne Pfand gehört nach Farben getrennt in Altglascontainer, Pfandflaschen zurück in den Supermarkt.',
      },
    },
  ],
  recommendedProductIds: ['bedding-starter', 'worms-rain-kit'],
};
