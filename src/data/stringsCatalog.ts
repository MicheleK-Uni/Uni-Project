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
  citySubtitle: {
    en: 'Newcomer Orientation · Worms, Germany',
    de: 'Newcomer-Orientierung · Worms, Deutschland',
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
    en: 'Select your profile to personalize your arrival checklist preview',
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
    en: 'Eight core topics covering arrival, administration and everyday life',
    de: 'Acht zentrale Themen rund um Ankunft, Behörden und Alltag',
  },
  viewAllGuides: { en: 'All Guides', de: 'Alle Ratgeber' },

  sectionWormsSpotlightTitle: {
    en: 'Worms, Germany',
    de: 'Worms, Deutschland',
  },
  sectionWormsSpotlightBody: {
    en: 'Positioned along the Rhine with a compact university town feel, Worms offers short daily distances and direct regional rail links for students, professionals and families.',
    de: 'Am Rhein gelegen und kompakt strukturiert, bietet Worms kurze Alltagswege und direkte Regionalverbindungen für Studierende, Fachkräfte und Familien.',
  },
  exploreWormsCta: { en: 'Explore Worms Hub', de: 'Worms entdecken' },

  sectionFeaturedShopTitle: {
    en: 'Starter Essentials & Packages',
    de: 'Starter-Artikel & Pakete',
  },
  sectionFeaturedShopSubtitle: {
    en: 'Curated starter essentials, furniture bundles, services and monthly subscriptions',
    de: 'Ausgewählte Starter-Artikel, Möbelpakete, Services und Monatsabonnements',
  },
  viewShopCta: { en: 'Open Shop', de: 'Zum Shop' },
  addToBasketCta: { en: 'Add to basket', de: 'In den Warenkorb' },
  addedToBasketCta: { en: 'Add to basket', de: 'In den Warenkorb' },

  sectionJourneyTeaserTitle: {
    en: 'My Arrival Journey Preview',
    de: 'Vorschau: Meine Ankunfts-Checkliste',
  },
  sectionJourneyTeaserBody: {
    en: 'Track your arrival milestones locally in your browser.',
    de: 'Verfolge deine Ankunftsschritte lokal gespeichert in deinem Browser.',
  },
  openJourneyCta: { en: 'Open My Journey', de: 'Zur Checkliste' },

  footerHeader: {
    en: 'WelcomeMate Germany · Worms Guide & Starter Hub',
    de: 'WelcomeMate Deutschland · Worms-Ratgeber & Starter-Hub',
  },
  footerDetails: {
    en: 'Practical newcomer orientation, local Worms guides, curated starter packages and verified links to official municipal, university and public transport portals.',
    de: 'Praxisnahe Orientierung für Neuankömmlinge, lokale Worms-Ratgeber, ausgewählte Starter-Pakete sowie direkte Links zu Behörden-, Hochschul- und Nahverkehrsportalen.',
  },
  aboutSupportCta: {
    en: 'FAQ, Support & About',
    de: 'FAQ, Support & Über uns',
  },
  openBasketCta: { en: 'View Basket', de: 'Warenkorb ansehen' },

  // Shared Labels
  externalServiceSummary: {
    en: 'Links marked with an external link icon open official municipal, university, transport or provider websites in a new tab.',
    de: 'Links mit dem Symbol für externe Links öffnen offizielle Behörden-, Hochschul-, Verkehrs- oder Anbieterseiten in einem neuen Tab.',
  },
  backLabel: { en: 'Back', de: 'Zurück' },
} satisfies Record<string, LocalizedText>;
