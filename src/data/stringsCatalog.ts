import type { LocalizedText } from '../types/models';

export const UiCopy = {
  // Brand & Shell
  brandTitle: {
    en: 'WelcomeMate Germany',
    de: 'WelcomeMate Deutschland',
  },
  tagline: {
    en: 'Your new life in Germany, made easier.',
    de: 'Dein neuer Start in Deutschland, einfacher gemacht.',
  },
  prototypeBadge: {
    en: 'Academic Prototype · Pilot City: Worms',
    de: 'Akademischer Prototyp · Pilotstadt: Worms',
  },
  prototypeNoticeBanner: {
    en: "Independent Master's E-Commerce prototype. Prices, sellers & checkout are illustrative; external services are clearly marked.",
    de: 'Unabhängiger Master-E-Commerce-Prototyp. Preise, Händler & Checkout sind illustrativ; externe Dienste werden klar gekennzeichnet.',
  },

  // Navigation & Top Actions
  navHome: { en: 'Home', de: 'Start' },
  navGuides: { en: 'Guides', de: 'Ratgeber' },
  navWorms: { en: 'Worms', de: 'Worms' },
  navShop: { en: 'Shop', de: 'Shop' },
  navJourney: { en: 'Journey', de: 'Mein Weg' },
  navAbout: { en: 'About & Support', de: 'Über uns & Hilfe' },
  navBasket: { en: 'Shopping Basket', de: 'Warenkorb' },

  // Homepage Sections
  heroExploreGuidesCta: { en: 'Explore Guides', de: 'Ratgeber entdecken' },
  heroShopStarterCta: { en: 'Starter Shop', de: 'Starter-Shop' },
  sectionWhoWeServeTitle: {
    en: 'Who WelcomeMate serves',
    de: 'Für wen WelcomeMate gemacht ist',
  },
  sectionWhoWeServeSubtitle: {
    en: 'Select your profile to personalize your prototype journey preview',
    de: 'Wähle dein Profil für eine passende Vorschau deiner Checkliste',
  },
  profileSelectedBadge: {
    en: 'Selected profile',
    de: 'Ausgewähltes Profil',
  },

  sectionGuideCategoriesTitle: {
    en: 'Newcomer Guide Categories',
    de: 'Ratgeber-Kategorien',
  },
  sectionGuideCategoriesSubtitle: {
    en: 'Eight core topics covering arrival, administration, and everyday life',
    de: 'Acht zentrale Themen rund um Ankunft, Behörden und Alltag',
  },
  viewAllGuides: { en: 'All Guides', de: 'Alle Ratgeber' },

  sectionWormsSpotlightTitle: {
    en: 'Pilot City: Worms, Germany',
    de: 'Pilotstadt: Worms, Deutschland',
  },
  sectionWormsSpotlightBody: {
    en: 'Positioned along the Rhine with a compact university town feel, Worms serves as our academic pilot city for testing localized newcomer orientation.',
    de: 'Am Rhein gelegen und kompakt strukturiert, dient Worms als akademische Pilotstadt für lokale Orientierungshilfen.',
  },
  exploreWormsCta: { en: 'Explore Worms Hub', de: 'Worms entdecken' },

  sectionFeaturedShopTitle: {
    en: 'Illustrative Starter Essentials',
    de: 'Illustrative Starter-Artikel',
  },
  sectionFeaturedShopSubtitle: {
    en: 'Sample curated products for arrival setup · No real transactions',
    de: 'Beispielhafte Erstausstattung für den Start · Keine echten Käufe',
  },
  viewShopCta: { en: 'Open Shop', de: 'Zum Shop' },
  addToBasketCta: { en: 'Add to Basket', de: 'In den Korb' },
  addedToBasketCta: { en: 'Added', de: 'Im Korb' },

  sectionJourneyTeaserTitle: {
    en: 'My Arrival Journey Preview',
    de: 'Vorschau: Meine Ankunfts-Checkliste',
  },
  sectionJourneyTeaserBody: {
    en: 'Track prototype onboarding milestones saved locally on your device.',
    de: 'Verfolge erste Orientierungsschritte lokal auf deinem Gerät gespeichert.',
  },
  openJourneyCta: { en: 'Open My Journey', de: 'Zur Checkliste' },

  footerAcademicHeader: {
    en: "Independent Academic Master's Prototype",
    de: 'Unabhängiger akademischer Master-Prototyp',
  },
  footerAcademicDetails: {
    en: 'WelcomeMate Germany is a university e-commerce research prototype. No official legal advice, real merchant fulfillment, or sensitive data collection takes place. External services are clearly labeled when referenced.',
    de: 'WelcomeMate Deutschland ist ein Hochschul-Forschungsprototyp. Es erfolgt keine offizielle Rechtsberatung, kein echter Warenverkauf und keine Erhebung sensibler Daten. Externe Dienste werden eindeutig markiert.',
  },
  aboutSupportCta: {
    en: 'About, FAQ & Support',
    de: 'Über uns, FAQ & Support',
  },
  openBasketCta: { en: 'View Basket', de: 'Warenkorb ansehen' },

  // Temporary Page Labels
  tempPhaseBadge: {
    en: 'Milestone 1 Shell · Detailed Content Planned Next',
    de: 'Meilenstein 1 · Detailinhalte folgen im nächsten Schritt',
  },
  externalServiceDisclaimer: {
    en: 'External service notice: Any future links to municipal portals, Deutsche Bahn, banks, or insurers will be clearly marked as external third-party services.',
    de: 'Hinweis zu externen Diensten: Zukünftige Verweise auf Behördenportale, Deutsche Bahn, Banken oder Versicherer werden klar als externe Dienste markiert.',
  },
  illustrativeProductNotice: {
    en: 'Academic notice: Product prices, sellers, and stock statuses shown here are illustrative placeholders for prototype evaluation only.',
    de: 'Akademischer Hinweis: Preise, Anbieter und Verfügbarkeiten sind rein illustrative Platzhalter für diesen Prototyp.',
  },
  backLabel: { en: 'Back', de: 'Zurück' },
} satisfies Record<string, LocalizedText>;
