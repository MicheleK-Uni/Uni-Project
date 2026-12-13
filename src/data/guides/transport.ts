import type { GuideCategoryDetail } from '../../types/guides';

export const transportGuide: GuideCategoryDetail = {
  id: 'transport',
  introduction: {
    en: 'Germany has an integrated network of regional trains, buses, trams and long-distance rail. In Worms, walking and cycling are ideal inside the city, while VRN regional transit and Deutsche Bahn connect you to Mannheim, Mainz and Frankfurt. Use the external journey planner and official VRN or Deutsche Bahn portals for real-time schedules and fares.',
    de: 'Deutschland verfügt über ein eng vernetztes System aus Regionalbahnen, Bussen, Straßenbahnen und Fernverkehr. In Worms sind viele Wege zu Fuß oder per Rad machbar, während VRN und Deutsche Bahn den Anschluss in die Region sichern. Nutze für aktuelle Fahrpläne und Preise den externen Routenplaner sowie die Portale von VRN und Deutscher Bahn.',
  },
  hasJourneyPlanner: true,
  transportNetworksSection: {
    title: {
      en: 'Regional Public Transport Networks in Germany',
      de: 'Regionale Verkehrsverbünde in Deutschland',
    },
    wormsHighlight: {
      en: 'Worms is part of the VRN (Verkehrsverbund Rhein-Neckar) network.',
      de: 'Worms gehört zum Verkehrsverbund Rhein-Neckar (VRN).',
    },
    interNetworkRule: {
      en: 'Germany has several regional public transport networks. Tickets purchased for one network are not automatically valid in another network. When travelling between different transport regions, you may need an additional ticket or a ticket that covers the entire journey. Special transitional fares may apply.',
      de: 'Deutschland hat mehrere regionale Verkehrsverbünde. Tickets für einen Verbund gelten nicht automatisch in einem anderen Verbund. Bei Fahrten zwischen verschiedenen Tarifregionen benötigst du gegebenenfalls ein Zusatzticket, ein durchgehendes Ticket oder spezielle Übergangstarife.',
    },
    networks: [
      {
        code: 'VRN',
        fullName: 'Verkehrsverbund Rhein-Neckar',
        url: 'https://www.vrn.de/',
        description: {
          en: 'Covers Worms, Mannheim, Ludwigshafen, Heidelberg and surrounding Rhein-Neckar routes.',
          de: 'Umfasst Worms, Mannheim, Ludwigshafen, Heidelberg und das umliegende Rhein-Neckar-Gebiet.',
        },
        isLocalWorms: true,
      },
      {
        code: 'RMV',
        fullName: 'Rhein-Main-Verkehrsverbund',
        url: 'https://www.rmv.de/',
        description: {
          en: 'Regional transport network covering Frankfurt, Darmstadt, Wiesbaden and southern Hesse.',
          de: 'Verkehrsverbund für Frankfurt, Darmstadt, Wiesbaden und das Rhein-Main-Gebiet.',
        },
      },
      {
        code: 'RNN',
        fullName: 'Rhein-Nahe Nahverkehrsverbund',
        url: 'https://www.rnn.info/',
        description: {
          en: 'Regional transport network covering Mainz, Bingen, Bad Kreuznach and Rheinhessen-Nahe.',
          de: 'Verkehrsverbund für Mainz, Bingen, Bad Kreuznach und die Region Rheinhessen-Nahe.',
        },
      },
    ],
    ticketTypesTitle: {
      en: 'Understanding German Transit Ticket Types',
      de: 'Ticketarten im öffentlichen Nahverkehr im Überblick',
    },
    ticketTypes: [
      {
        id: 'regional-tickets',
        title: { en: 'Regional transport tickets', de: 'Verbundtickets (Regionaltarif)' },
        body: {
          en: 'Issued by a regional network such as VRN for travel within selected fare zones on buses, trams, S-Bahn and regional trains.',
          de: 'Gelten innerhalb ausgewählter Tarifzonen eines Verbunds wie dem VRN für Bus, Tram, S-Bahn und Regionalbahn.',
        },
      },
      {
        id: 'single-tickets',
        title: { en: 'Single journey tickets (Einzelfahrschein)', de: 'Einzelfahrschein' },
        body: {
          en: 'Covers one one-way trip from start to destination within the permitted zones and time window.',
          de: 'Gilt für eine einfache Fahrt vom Start zum Ziel innerhalb der gewählten Tarifzonen.',
        },
      },
      {
        id: 'monthly-tickets',
        title: { en: 'Monthly tickets (Monatskarte)', de: 'Monatskarte' },
        body: {
          en: 'Allows unlimited rides within chosen regional zones over a calendar month or 30-day period.',
          de: 'Ermöglicht unbegrenzte Fahrten in den gewählten Zonen eines Verbunds für einen Monat.',
        },
      },
      {
        id: 'transitional-fares',
        title: { en: 'Transitional fares (Übergangstarife)', de: 'Übergangstarife' },
        body: {
          en: 'Special cross-border fare rules for routes crossing between two adjacent networks, such as VRN and RNN or VRN and RMV.',
          de: 'Spezielle Tarifregelungen für Fahrten über Verbundgrenzen hinweg, etwa zwischen VRN und RNN oder VRN und RMV.',
        },
      },
      {
        id: 'deutschlandticket-type',
        title: { en: 'Deutschlandticket', de: 'Deutschlandticket' },
        body: {
          en: 'Nationwide monthly subscription valid across participating local and regional transport networks throughout Germany without zone boundaries.',
          de: 'Bundesweites Monatsabo für den teilnehmenden Nah- und Regionalverkehr in ganz Deutschland ohne Verbundgrenzen.',
        },
      },
    ],
  },
  deutschlandticketSection: {
    title: {
      en: 'Deutschlandticket: Convenient Nationwide Regional Transit',
      de: 'Deutschlandticket: Deutschlandweit im Nahverkehr unterwegs',
    },
    description: {
      en: 'For international newcomers who commute or explore cities beyond Worms, the Deutschlandticket removes the complexity of regional network boundaries across participating transport associations.',
      de: 'Für internationale Neuankömmlinge, die regelmäßig pendeln oder andere Städte entdecken möchten, entfällt mit dem Deutschlandticket das Prüfen einzelner Verbundgrenzen.',
    },
    validitySummary: {
      en: 'Generally valid on participating local and regional public transport throughout Germany including buses, trams, U-Bahn, S-Bahn, RB and RE trains.',
      de: 'Gilt bundesweit im teilnehmenden öffentlichen Nah- und Regionalverkehr einschließlich Bus, Tram, U-Bahn, S-Bahn, RB und RE.',
    },
    restrictionSummary: {
      en: 'Generally not valid on ICE, IC and EC long-distance trains.',
      de: 'Grundsätzlich nicht gültig in Fernzügen wie ICE, IC und EC.',
    },
    priceCurrent: {
      en: 'Until December 31, 2026: EUR 63.00 per month',
      de: 'Bis 31. Dezember 2026: 63,00 EUR pro Monat',
    },
    priceFrom2027: {
      en: 'From January 1, 2027: EUR 66.80 per month',
      de: 'Ab 1. Januar 2027: 66,80 EUR pro Monat',
    },
    purchaseUrl: 'https://www.bahn.de/angebot/regio/deutschland-ticket',
    ctaLabel: {
      en: 'Get your Deutschlandticket',
      de: 'Deutschlandticket bei DB buchen',
    },
  },
  topics: [
    {
      id: 'public-transport',
      title: {
        en: 'Public transport in Germany',
        de: 'Öffentlicher Nahverkehr in Deutschland',
      },
      body: {
        en: 'Local buses, trams, S-Bahn and regional trains (RB and RE) are organized into regional transport associations (Verkehrsverbünde). Worms belongs to the VRN (Verkehrsverbund Rhein-Neckar) network, where one valid local ticket covers connected buses and regional trains within the selected zones.',
        de: 'Busse, Straßenbahnen, S-Bahnen und Regionalzüge (RB und RE) sind in regionalen Verkehrsverbünden organisiert. Worms gehört zum VRN (Verkehrsverbund Rhein-Neckar), sodass ein gültiges Ticket im jeweiligen Geltungsbereich übergreifend gilt.',
      },
    },
    {
      id: 'trains-and-buses',
      title: {
        en: 'How to use trains and buses',
        de: 'Züge und Busse nutzen',
      },
      body: {
        en: 'Most train stations do not have turnstiles, so you must purchase and if required validate your ticket before boarding. On buses, you generally board at the front and show your ticket or Deutschlandticket to the driver, or buy a single ticket directly.',
        de: 'An den meisten Bahnhöfen gibt es keine Zugangssperren. Tickets müssen vor dem Einsteigen gekauft und bei Bedarf entwertet sein. Im Bus steigt man meist vorne ein und zeigt das Ticket vor.',
      },
    },
    {
      id: 'plan-journey',
      title: {
        en: 'How to plan a journey',
        de: 'Verbindungen richtig planen',
      },
      body: {
        en: 'Use DB Navigator, bahn.de, VRN or Google Maps to check platform numbers (Gleis), transfer times (Umstieg) and live delay notices. Always verify whether your ticket covers regional trains only or also long-distance ICE, IC and EC services.',
        de: 'Nutze DB Navigator, bahn.de, VRN oder Google Maps für Gleisangaben, Umstiegszeiten und aktuelle Hinweise. Prüfe immer, ob dein Ticket nur im Nahverkehr oder auch im ICE, IC und EC gilt.',
      },
    },
    {
      id: 'deutschlandticket',
      title: {
        en: 'Deutschlandticket',
        de: 'Deutschlandticket',
      },
      body: {
        en: 'The Deutschlandticket is a monthly subscription valid on participating local and regional public transport throughout Germany. Until December 31, 2026 the monthly price is EUR 63.00, and from January 1, 2027 it is EUR 66.80 per month. It is generally not valid on ICE, IC and EC long-distance trains.',
        de: 'Das Deutschlandticket ist ein Monatsabo für den teilnehmenden öffentlichen Nah- und Regionalverkehr in ganz Deutschland. Bis 31. Dezember 2026 beträgt der Preis 63,00 EUR pro Monat und ab 1. Januar 2027 66,80 EUR pro Monat. In ICE-, IC- und EC-Fernzügen gilt es grundsätzlich nicht.',
      },
    },
    {
      id: 'semester-ticket',
      title: {
        en: 'Semester ticket options',
        de: 'Semesterticket-Optionen',
      },
      body: {
        en: 'Enrolled students in Germany often have access to discounted semester transit passes or Deutschlandticket upgrades integrated with student fees. Check current semester ticket details directly through Hochschule Worms or VRN upon enrollment.',
        de: 'Immatrikulierte Studierende erhalten häufig vergünstigte Semestertickets oder Deutschlandticket-Upgrades. Aktuelle Konditionen findest du direkt über die Hochschule Worms oder den VRN.',
      },
    },
    {
      id: 'regional-vs-longdistance',
      title: {
        en: 'Regional and long-distance trains',
        de: 'Nahverkehr und Fernverkehr',
      },
      body: {
        en: 'Regional trains (S-Bahn, RB and RE) connect nearby cities such as Worms, Mannheim, Ludwigshafen and Mainz. Long-distance trains (IC, EC and ICE) travel faster between major hubs across Germany and Europe and usually require separate tickets.',
        de: 'Regionalzüge (S-Bahn, RB und RE) verbinden Städte wie Worms, Mannheim, Ludwigshafen und Mainz. Fernzüge (IC, EC und ICE) verbinden Großstädte deutschlandweit und erfordern meist gesonderte Tickets.',
      },
    },
    {
      id: 'walking-cycling',
      title: {
        en: 'Walking and cycling in Worms',
        de: 'Zu Fuß und mit dem Fahrrad in Worms',
      },
      body: {
        en: 'Because Worms has flat terrain and short distances between Worms Hauptbahnhof, the city center and Hochschule Worms, walking and cycling are popular everyday choices. Always use bike lights at night and a sturdy lock when parking at the station or campus.',
        de: 'Da Worms flach ist und kurze Wege zwischen Hauptbahnhof, Innenstadt und Hochschule Worms bietet, sind Laufen und Radfahren im Alltag ideal. Nutze abends Fahrradbeleuchtung und ein stabiles Schloss.',
      },
    },
  ],
  steps: [
    {
      title: { en: 'Check your route before leaving', de: 'Route vor der Abfahrt prüfen' },
      description: {
        en: 'Use the journey planner below, VRN or Deutsche Bahn to inspect departure platforms and walking paths.',
        de: 'Nutze den Routenplaner unten, VRN oder Deutsche Bahn für Abfahrtsgleise und Fußwege.',
      },
    },
    {
      title: { en: 'Check network boundaries and valid tickets', de: 'Verbundgrenzen und Tarif vor Einstieg prüfen' },
      description: {
        en: 'Verify whether your trip stays inside VRN or crosses into RMV or RNN, or use a valid Deutschlandticket for regional transit.',
        de: 'Prüfe, ob deine Fahrt im VRN bleibt oder in RMV bzw. RNN übergeht, oder nutze im Nahverkehr ein gültiges Deutschlandticket.',
      },
    },
    {
      title: { en: 'Check platform and direction signs', de: 'Gleis und Fahrtrichtung kontrollieren' },
      description: {
        en: 'Read digital displays on the platform (Gleis) carefully, especially when two trains share one track.',
        de: 'Achte auf die Anzeigen am Gleis, besonders wenn mehrere Linien am selben Bahnsteig halten.',
      },
    },
  ],
  checklistTitle: {
    en: 'Interactive Mobility Preparation Checklist',
    de: 'Interaktive Checkliste: Mobilität in Worms',
  },
  checklist: [
    {
      id: 'trans_chk_1',
      text: {
        en: 'Test a route from your accommodation to Hochschule Worms or Worms Hauptbahnhof',
        de: 'Verbindung von der Unterkunft zur Hochschule Worms oder zum Hauptbahnhof testen',
      },
    },
    {
      id: 'trans_chk_2',
      text: {
        en: 'Compare VRN regional tickets, semester ticket options and the Deutschlandticket',
        de: 'VRN-Tickets, Semesterticket-Optionen und das Deutschlandticket vergleichen',
      },
    },
    {
      id: 'trans_chk_3',
      text: {
        en: 'Remember that VRN tickets are not automatically valid in RMV or RNN without transitional or combined fares',
        de: 'Merken, dass VRN-Tickets ohne Übergangstarif oder Verbundticket nicht automatisch bei RMV oder RNN gelten',
      },
    },
    {
      id: 'trans_chk_4',
      text: {
        en: 'Verify regional (RE, RB, S-Bahn) vs. long-distance (ICE, IC, EC) train rules',
        de: 'Unterschied zwischen Nahverkehr (RE, RB, S-Bahn) und Fernverkehr (ICE, IC, EC) merken',
      },
    },
    {
      id: 'trans_chk_5',
      text: {
        en: 'Prepare rain gear and a strong bike lock if commuting by bicycle in Worms',
        de: 'Regenausrüstung und stabiles Fahrradschloss für den Alltag in Worms einplanen',
      },
    },
  ],
  resources: [
    {
      id: 'db',
      name: 'Deutsche Bahn',
      url: 'https://www.bahn.de/',
      description: {
        en: 'National railway timetable, regional and long-distance train connections and tickets.',
        de: 'Bundesweite Fahrplanauskunft, Regional- und Fernverkehr sowie Tickets.',
      },
      type: 'commercial_provider',
      icon: 'train',
    },
    {
      id: 'db-deutschlandticket',
      name: 'Deutsche Bahn - Deutschlandticket',
      url: 'https://www.bahn.de/angebot/regio/deutschland-ticket',
      description: {
        en: 'Official Deutsche Bahn page to view conditions and purchase the Deutschlandticket.',
        de: 'Offizielle Seite der Deutschen Bahn für Konditionen und Buchung des Deutschlandtickets.',
      },
      type: 'commercial_provider',
      icon: 'train',
      ctaLabel: {
        en: 'Get your Deutschlandticket',
        de: 'Deutschlandticket buchen',
      },
    },
    {
      id: 'vrn',
      name: 'VRN - Local public transport',
      url: 'https://www.vrn.de/',
      description: {
        en: 'Verkehrsverbund Rhein-Neckar bus and regional transit portal covering Worms.',
        de: 'Verkehrsverbund Rhein-Neckar für Busse und Regionalbahnen rund um Worms.',
      },
      type: 'local_service',
      icon: 'train',
    },
    {
      id: 'rmv',
      name: 'RMV - Rhein-Main-Verkehrsverbund',
      url: 'https://www.rmv.de/',
      description: {
        en: 'Regional transport network serving Frankfurt, Darmstadt, Wiesbaden and southern Hesse.',
        de: 'Verkehrsverbund für Frankfurt, Darmstadt, Wiesbaden und das Rhein-Main-Gebiet.',
      },
      type: 'local_service',
      icon: 'train',
    },
    {
      id: 'rnn',
      name: 'RNN - Rhein-Nahe Nahverkehrsverbund',
      url: 'https://www.rnn.info/',
      description: {
        en: 'Regional transport network serving Mainz, Bingen and Rheinhessen-Nahe.',
        de: 'Verkehrsverbund für Mainz, Bingen und die Region Rheinhessen-Nahe.',
      },
      type: 'local_service',
      icon: 'train',
    },
    {
      id: 'gmaps',
      name: 'Google Maps',
      url: 'https://maps.google.com/',
      description: {
        en: 'Interactive maps and external walking, cycling and transit directions.',
        de: 'Karten und externe Wegbeschreibungen für Fußweg, Rad und ÖPNV.',
      },
      type: 'commercial_provider',
      icon: 'map',
    },
  ],
  practicalTips: [
    {
      en: 'Keep extra buffer time when changing trains (Umstieg), especially at larger hubs like Mannheim Hbf or Mainz Hbf.',
      de: 'Plane an größeren Umsteigebahnhöfen wie Mannheim Hbf oder Mainz Hbf etwas Pufferzeit ein.',
    },
    {
      en: 'On escalators in Germany, stand on the right and leave the left lane free for people walking past.',
      de: 'Auf Rolltreppen steht man rechts und lässt links Platz zum Vorbeigehen.',
    },
  ],
  vocabulary: [
    {
      term: 'Bahnhof',
      explanation: {
        en: 'Train station. Hauptbahnhof (Hbf) means main central station.',
        de: 'Bahnhof. Hauptbahnhof (Hbf) bezeichnet den zentralen Bahnhof.',
      },
    },
    {
      term: 'Haltestelle',
      explanation: {
        en: 'Bus or tram stop along a local transit route.',
        de: 'Haltestelle für Bus oder Straßenbahn.',
      },
    },
    {
      term: 'Fahrkarte',
      explanation: {
        en: 'Transit ticket required for riding buses, trams or trains.',
        de: 'Fahrschein oder Ticket für Bus, Straßenbahn oder Bahn.',
      },
    },
    {
      term: 'Gleis',
      explanation: {
        en: 'Railway platform track number where your train departs or arrives.',
        de: 'Bahnsteig bzw. Gleisnummer für Abfahrt und Ankunft.',
      },
    },
    {
      term: 'Umstieg',
      explanation: {
        en: 'Transfer or connection change between two transit lines.',
        de: 'Umsteigen zwischen zwei Zügen oder Buslinien.',
      },
    },
    {
      term: 'Verspätung',
      explanation: {
        en: 'Delay announced on station boards or transit apps.',
        de: 'Verspätung eines Zuges oder Busses.',
      },
    },
  ],
  wormsLocalInfo: {
    title: {
      en: 'Getting around Worms',
      de: 'Unterwegs in Worms',
    },
    summary: {
      en: 'Worms lies in the VRN network, and Worms Hauptbahnhof sits close to the pedestrian city center with direct regional trains toward Mannheim (VRN), Mainz (RNN) and Frankfurt (RMV).',
      de: 'Worms liegt im VRN-Gebiet. Der Hauptbahnhof liegt nahe der Innenstadt und bietet direkte Regionalverbindungen Richtung Mannheim (VRN), Mainz (RNN) und Frankfurt (RMV).',
    },
    highlights: [
      {
        en: 'Local city buses connect residential districts with Worms Hbf and Hochschule Worms.',
        de: 'Stadtbusse verbinden die Stadtteile mit dem Hauptbahnhof und der Hochschule Worms.',
      },
      {
        en: 'Use the journey planner below to open Google Maps directions right away.',
        de: 'Mit dem Routenplaner unten lassen sich Direktziele in Worms sofort in Google Maps öffnen.',
      },
    ],
  },
  faqs: [
    {
      question: {
        en: 'Can I use my VRN ticket within the RMV network?',
        de: 'Kann ich mein VRN-Ticket im RMV-Gebiet nutzen?',
      },
      answer: {
        en: 'No, tickets purchased for one regional network are not automatically valid in another network. When travelling between VRN and RMV or RNN, you need an additional ticket, a ticket covering the entire journey, an applicable transitional fare or a Deutschlandticket.',
        de: 'Nein, Tickets eines Verkehrsverbunds gelten nicht automatisch in einem anderen Verbund. Bei Fahrten zwischen VRN und RMV oder RNN benötigst du ein durchgehendes Ticket, einen Übergangstarif, ein Zusatzticket oder ein Deutschlandticket.',
      },
    },
    {
      question: {
        en: 'What is the Deutschlandticket?',
        de: 'Was ist das Deutschlandticket?',
      },
      answer: {
        en: 'The Deutschlandticket is a monthly subscription valid on participating local and regional public transport (buses, trams, U-Bahn, S-Bahn, RB and RE) throughout Germany. It is generally not valid on ICE, IC and EC long-distance trains.',
        de: 'Das Deutschlandticket ist ein monatliches Abonnement für den teilnehmenden öffentlichen Nah- und Regionalverkehr (Bus, Tram, U-Bahn, S-Bahn, RB und RE) in ganz Deutschland. In ICE-, IC- und EC-Fernzügen gilt es grundsätzlich nicht.',
      },
    },
    {
      question: {
        en: 'How much does the Deutschlandticket cost?',
        de: 'Wie viel kostet das Deutschlandticket?',
      },
      answer: {
        en: 'Until December 31, 2026, the monthly price is EUR 63.00. From January 1, 2027, the price is EUR 66.80 per month.',
        de: 'Bis 31. Dezember 2026 beträgt der Monatspreis 63,00 EUR. Ab 1. Januar 2027 liegt der Preis bei 66,80 EUR pro Monat.',
      },
    },
    {
      question: {
        en: 'Does the journey planner here show live ticket prices or arrival times?',
        de: 'Zeigt der Routenplaner hier Live-Preise oder Fahrzeiten an?',
      },
      answer: {
        en: 'No. It creates an external Google Maps directions link for your chosen start, destination and travel mode so you can check current times externally.',
        de: 'Nein. Er erstellt einen externen Google-Maps-Link für Start, Ziel und Fortbewegungsart, damit du aktuelle Zeiten extern abrufen kannst.',
      },
    },
  ],
  recommendedProductIds: ['deutschlandticket', 'worms-rain-kit'],
};
