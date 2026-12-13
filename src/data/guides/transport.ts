import type { GuideCategoryDetail } from '../../types/guides';

export const transportGuide: GuideCategoryDetail = {
  id: 'transport',
  introduction: {
    en: 'Germany has an integrated network of regional trains, buses, trams, and long-distance rail. In Worms, walking and cycling are ideal inside the city, while VRN regional transit and Deutsche Bahn connect you to Mannheim, Mainz, and Frankfurt.',
    de: 'Deutschland verfügt über ein eng vernetztes System aus Regionalbahnen, Bussen, Straßenbahnen und Fernverkehr. In Worms sind viele Wege zu Fuß oder per Rad machbar, während VRN und Deutsche Bahn den Anschluss in die Region sichern.',
  },
  importantNotices: [
    {
      en: 'Note: WelcomeMate does not invent live timetables, travel durations, or ticket fares. Use the external journey planner and official VRN or Deutsche Bahn portals for real-time connections and pricing.',
      de: 'Hinweis: WelcomeMate erfindet keine aktuellen Fahrzeiten oder Ticketpreise. Nutze den externen Routenplaner sowie VRN und Deutsche Bahn für Echtzeitdaten und Tarife.',
    },
  ],
  hasJourneyPlanner: true,
  topics: [
    {
      id: 'public-transport',
      title: {
        en: 'Public transport in Germany',
        de: 'Öffentlicher Nahverkehr in Deutschland',
      },
      body: {
        en: 'Local buses, trams, S-Bahn, and regional trains (RB/RE) are organized into regional transport associations (Verkehrsverbünde). Worms belongs to the VRN (Verkehrsverbund Rhein-Neckar) network, meaning one valid local ticket covers connected buses and regional trains within the chosen zones.',
        de: 'Busse, Straßenbahnen, S-Bahnen und Regionalzüge (RB/RE) sind in regionalen Verkehrsverbünden organisiert. Worms gehört zum VRN (Verkehrsverbund Rhein-Neckar), sodass ein gültiges Ticket im jeweiligen Geltungsbereich übergreifend gilt.',
      },
    },
    {
      id: 'trains-and-buses',
      title: {
        en: 'How to use trains and buses',
        de: 'Züge und Busse nutzen',
      },
      body: {
        en: 'Most train stations do not have turnstiles—you must purchase and (if required) validate your ticket before boarding. On buses, you generally board at the front and show your ticket or Deutschlandticket to the driver, or buy a ticket directly if cash/card is supported.',
        de: 'An den meisten Bahnhöfen gibt es keine Zugangssperren – Tickets müssen vor dem Einsteigen gekauft und ggf. entwertet sein. Im Bus steigt man meist vorne ein und zeigt das Ticket vor.',
      },
    },
    {
      id: 'plan-journey',
      title: {
        en: 'How to plan a journey',
        de: 'Verbindungen richtig planen',
      },
      body: {
        en: 'Use DB Navigator / bahn.de, VRN, or Google Maps to check platform numbers (Gleis), transfer times (Umstieg), and live delay notices. Always double-check whether your ticket is valid on regional trains only or also on high-speed ICE/IC services.',
        de: 'Nutze DB Navigator / bahn.de, VRN oder Google Maps für Gleisangaben, Umstiegszeiten und aktuelle Hinweise. Prüfe immer, ob dein Ticket nur im Nahverkehr oder auch im ICE/IC gilt.',
      },
    },
    {
      id: 'deutschlandticket',
      title: {
        en: 'Deutschlandticket',
        de: 'Deutschlandticket',
      },
      body: {
        en: 'The Deutschlandticket is a nationwide subscription pass valid on local and regional public transport (buses, trams, S-Bahn, RB, RE) across Germany. It is not valid on long-distance ICE, IC, or EC trains unless specifically noted.',
        de: 'Das Deutschlandticket ist ein bundesweites Abo für den öffentlichen Nah- und Regionalverkehr (Bus, Tram, S-Bahn, RB, RE) in ganz Deutschland. Im Fernverkehr (ICE, IC, EC) gilt es grundsätzlich nicht.',
      },
    },
    {
      id: 'semester-ticket',
      title: {
        en: 'Semester ticket options',
        de: 'Semesterticket-Optionen',
      },
      body: {
        en: 'Enrolled students in Germany often have access to discounted semester transit passes or upgrade models integrated with student fees. Check current semester ticket details directly through Hochschule Worms or VRN upon enrollment.',
        de: 'Immatrikulierte Studierende erhalten häufig vergünstigte Semestertickets oder Deutschlandticket-Upgrades. Aktuelle Konditionen findest du direkt über die Hochschule Worms oder den VRN.',
      },
    },
    {
      id: 'regional-vs-longdistance',
      title: {
        en: 'Regional and long-distance trains',
        de: 'Nahverkehr vs. Fernverkehr',
      },
      body: {
        en: 'Regional trains (S-Bahn, RB, RE) connect nearby cities such as Worms, Mannheim, Ludwigshafen, and Mainz. Long-distance trains (IC, EC, ICE) travel faster between major hubs across Germany and Europe and usually require separate tickets.',
        de: 'Regionalzüge (S-Bahn, RB, RE) verbinden Städte wie Worms, Mannheim, Ludwigshafen und Mainz. Fernzüge (IC, EC, ICE) verbinden Großstädte deutschlandweit und erfordern meist gesonderte Tickets.',
      },
    },
    {
      id: 'walking-cycling',
      title: {
        en: 'Walking and cycling in Worms',
        de: 'Zu Fuß und mit dem Fahrrad in Worms',
      },
      body: {
        en: 'Because Worms has flat terrain and short distances between Worms Hauptbahnhof, city center, and Hochschule Worms, walking and cycling are popular everyday choices. Always use bike lights at night and a sturdy lock when parking at the station or campus.',
        de: 'Da Worms flach ist und kurze Wege zwischen Hauptbahnhof, Innenstadt und Hochschule Worms bietet, sind Laufen und Radfahren im Alltag ideal. Nutze abends Fahrradbeleuchtung und ein stabiles Schloss.',
      },
    },
  ],
  steps: [
    {
      title: { en: 'Check your route before leaving', de: 'Route vor der Abfahrt prüfen' },
      description: {
        en: 'Use the journey planner below or VRN / Deutsche Bahn to inspect departure platforms and walking paths.',
        de: 'Nutze den Routenplaner unten oder VRN / Deutsche Bahn für Abfahrtsgleise und Fußwege.',
      },
    },
    {
      title: { en: 'Verify valid ticket category', de: 'Gültigen Tarif vor Einstieg prüfen' },
      description: {
        en: 'Ensure you hold a valid VRN ticket, Semesterticket, or Deutschlandticket before stepping onto a train.',
        de: 'Stelle sicher, dass du vor Fahrtantritt ein gültiges VRN-Ticket, Semesterticket oder Deutschlandticket besitzt.',
      },
    },
    {
      title: { en: 'Check platform & direction signs', de: 'Gleis und Fahrtrichtung kontrollieren' },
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
        en: 'Check current semester ticket or Deutschlandticket eligibility on VRN / university site',
        de: 'Infos zu Semesterticket oder Deutschlandticket bei Hochschule / VRN prüfen',
      },
    },
    {
      id: 'trans_chk_3',
      text: {
        en: 'Verify regional (RE/RB/S) vs. long-distance (ICE/IC) train rules',
        de: 'Unterschied zwischen Nahverkehr (RE/RB/S) und Fernverkehr (ICE/IC) merken',
      },
    },
    {
      id: 'trans_chk_4',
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
        en: 'National railway timetable, regional & long-distance train connections and tickets.',
        de: 'Bundesweite Fahrplanauskunft, Regional- und Fernverkehr sowie Tickets.',
      },
      type: 'commercial_provider',
      icon: 'train',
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
      id: 'gmaps',
      name: 'Google Maps',
      url: 'https://maps.google.com/',
      description: {
        en: 'Interactive maps and external walking, cycling, and transit directions.',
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
        en: 'Train station (Hauptbahnhof / Hbf means main central station).',
        de: 'Bahnhof (Hauptbahnhof / Hbf bezeichnet den zentralen Bahnhof).',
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
        en: 'Transit ticket required for riding buses, trams, or trains.',
        de: 'Fahrschein bzw. Ticket für Bus, Straßenbahn oder Bahn.',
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
      en: 'Worms Hauptbahnhof sits close to the pedestrian city center and links directly to regional lines toward Mainz, Mannheim, and Alzey.',
      de: 'Der Wormser Hauptbahnhof liegt nahe der Innenstadt und bietet direkte Regionalverbindungen Richtung Mainz, Mannheim und Alzey.',
    },
    highlights: [
      {
        en: 'Local city buses connect residential districts with Worms Hbf and Hochschule Worms.',
        de: 'Stadtbusse verbinden die Stadtteile mit dem Hauptbahnhof und der Hochschule Worms.',
      },
      {
        en: 'Use the quick-destination planner below to open Google Maps directions right away.',
        de: 'Mit dem Routenplaner unten lassen sich Direktziele in Worms sofort in Google Maps öffnen.',
      },
    ],
  },
  faqs: [
    {
      question: {
        en: 'Does the journey planner here show live ticket prices or arrival times?',
        de: 'Zeigt der Routenplaner hier Live-Preise oder Fahrzeiten an?',
      },
      answer: {
        en: 'No. To avoid invented figures, it builds an external Google Maps directions link for your chosen start, destination, and mode.',
        de: 'Nein. Um keine Daten zu erfinden, erstellt der Planer einen externen Google-Maps-Link für Start, Ziel und Fortbewegungsart.',
      },
    },
    {
      question: {
        en: 'Can I ride ICE trains with a Deutschlandticket or VRN ticket?',
        de: 'Darf ich mit Deutschlandticket oder VRN-Ticket im ICE fahren?',
      },
      answer: {
        en: 'Generally no—local and regional passes only cover regional trains (RB, RE, S-Bahn) and local buses/trams.',
        de: 'Grundsätzlich nein – Nahverkehrstickets gelten nur in Regionalzügen (RB, RE, S-Bahn), Bussen und Straßenbahnen.',
      },
    },
  ],
  recommendedProductIds: ['worms-rain-kit'],
};
