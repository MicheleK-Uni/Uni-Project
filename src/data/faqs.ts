import type { GuideFaqItem } from '../types/guides';
import type { LocalizedText } from '../types/models';
import { guideDetailsById } from './guides';
import { WelcomeMateCatalog } from './welcomeMateCatalog';

export interface FaqResourceLink {
  label: LocalizedText;
  url: string;
}

export interface FaqCategorySection {
  id: string;
  title: LocalizedText;
  guideId?: string;
  faqs: GuideFaqItem[];
  officialLinks: FaqResourceLink[];
}

export const shoppingAndServicesFaqs: GuideFaqItem[] = [
  {
    question: {
      en: 'What is included in the Starter Furniture Package and is EUR 500.00 an official store price?',
      de: 'Was ist im Starter-Möbelpaket enthalten und sind 500,00 EUR ein offizieller Händlerpreis?',
    },
    answer: {
      en: 'The Starter Furniture Package covers essential items for your first apartment: one bed, basic kitchen furniture and two cupboards. EUR 500.00 is an illustrative WelcomeMate one-time estimate rather than a verified offer from IKEA, POCO or Kleinanzeigen. Direct links on the product card take you to those external providers to check current availability and pricing.',
      de: 'Das Starter-Möbelpaket umfasst eine Basisausstattung mit einem Bett, grundlegenden Küchenmöbeln und zwei Schränken. 500,00 EUR ist ein illustrativer Einmal-Schätzwert von WelcomeMate und kein bestätigtes Angebot von IKEA, POCO oder Kleinanzeigen. Über die direkten Links gelangst du zu den externen Anbietern.',
    },
  },
  {
    question: {
      en: 'How does the Complete Connectivity Package work?',
      de: 'Wie funktioniert das Komplett-Konnektivitätspaket?',
    },
    answer: {
      en: 'It outlines an estimated monthly budget of EUR 100.00 for home internet, home Wi-Fi, landline telephone, a mobile plan and unlimited mobile data. Actual tariffs, speeds and contract durations depend on the selected provider, and the product page links directly to Telekom MagentaEINS, Vodafone Kombi and O2.',
      de: 'Es beschreibt ein geschätztes Monatsbudget von 100,00 EUR für Festnetz-Internet, WLAN, Festnetztelefon, Mobilfunk und unbegrenzte Daten. Tatsächliche Preise und Konditionen hängen vom Anbieter ab; die Produktseite verlinkt direkt zu Telekom MagentaEINS, Vodafone Kombi und O2.',
    },
  },
  {
    question: {
      en: 'Can I book the Translation & Interpreting Service or Deutschlandticket through the WelcomeMate basket?',
      de: 'Kann ich den Übersetzungsservice oder das Deutschlandticket über den WelcomeMate-Warenkorb buchen?',
    },
    answer: {
      en: 'No. External subscriptions and official directory services such as the Complete Connectivity Package, the Translation & Interpreting Service and the Deutschlandticket redirect you directly to the external provider or official directory (Deutsche Bahn or Justiz-Übersetzerverzeichnis). They are not processed as WelcomeMate orders.',
      de: 'Nein. Externe Abonnements und Verzeichnisdienste wie das Komplett-Konnektivitätspaket, der Übersetzungs- und Dolmetscherservice sowie das Deutschlandticket leiten direkt zu den jeweiligen Anbietern bzw. offiziellen Portalen (Deutsche Bahn oder Justiz-Übersetzerverzeichnis) weiter und werden nicht über den Warenkorb bestellt.',
    },
  },
  {
    question: {
      en: 'Does the WelcomeMate Shop process real payments or physical shipments?',
      de: 'Werden im WelcomeMate-Shop echte Zahlungen oder Lieferungen abgewickelt?',
    },
    answer: {
      en: 'No. WelcomeMate sample starter items can be added to a local demonstration basket to preview an order summary, while external provider buttons open third-party websites directly in a new tab. No real payment or order takes place.',
      de: 'Nein. Beispiel-Artikel von WelcomeMate können für eine Bestellvorschau lokal in den Warenkorb gelegt werden, während externe Anbieterbuttons direkt zu Drittanbietern führen. Es findet keine echte Zahlung oder Bestellung statt.',
    },
  },
];

const OFFICIAL_LINKS_BY_CATEGORY: Record<string, FaqResourceLink[]> = {
  housing: [
    {
      label: {
        en: 'City of Worms Address Registration',
        de: 'Stadt Worms Wohnsitzanmeldung',
      },
      url: 'https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=261',
    },
    {
      label: {
        en: 'Hochschule Worms Housing Portal',
        de: 'Hochschule Worms Wohnportal',
      },
      url: 'https://housing.hs-worms.de/',
    },
  ],
  documents: [
    {
      label: {
        en: 'City of Worms Bürgerbüro Registration',
        de: 'Bürgerbüro Worms Anmeldung',
      },
      url: 'https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=261',
    },
    {
      label: {
        en: 'Justiz-Übersetzerverzeichnis',
        de: 'Justiz-Übersetzerverzeichnis',
      },
      url: 'https://www.justiz-uebersetzer.de/Recherche/',
    },
  ],
  transport: [
    {
      label: {
        en: 'Deutsche Bahn Deutschlandticket',
        de: 'Deutsche Bahn Deutschlandticket',
      },
      url: 'https://www.bahn.de/angebot/regio/deutschland-ticket',
    },
    {
      label: {
        en: 'VRN Transport Association',
        de: 'Verkehrsverbund Rhein-Neckar (VRN)',
      },
      url: 'https://www.vrn.de/',
    },
  ],
  banking: [
    {
      label: {
        en: 'Make it in Germany - Bank Account',
        de: 'Make it in Germany - Bankkonto',
      },
      url: 'https://www.make-it-in-germany.com/en/arriving-living/getting-started/open-bank-account',
    },
  ],
  health: [
    {
      label: {
        en: 'Doctolib Doctor Search',
        de: 'Doctolib Arztsuche',
      },
      url: 'https://www.doctolib.de/',
    },
    {
      label: {
        en: 'Federal Ministry of Health',
        de: 'Bundesministerium für Gesundheit',
      },
      url: 'https://www.bundesgesundheitsministerium.de/',
    },
  ],
  utilities: [
    {
      label: {
        en: 'Bundesnetzagentur Consumer Info',
        de: 'Bundesnetzagentur Verbraucherinfos',
      },
      url: 'https://www.bundesnetzagentur.de/',
    },
    {
      label: {
        en: 'Rundfunkbeitrag Official Portal',
        de: 'Rundfunkbeitrag Offizielles Portal',
      },
      url: 'https://www.rundfunkbeitrag.de/',
    },
  ],
  everyday: [
    {
      label: {
        en: 'ebwo Worms Waste Management',
        de: 'ebwo Abfallberatung Worms',
      },
      url: 'https://www.ebwo.de/',
    },
  ],
  'jobs-study': [
    {
      label: {
        en: 'Hochschule Worms International Center',
        de: 'Hochschule Worms International Center',
      },
      url: 'https://www.hs-worms.de/international-center/',
    },
    {
      label: {
        en: 'Federal Employment Agency',
        de: 'Bundesagentur für Arbeit',
      },
      url: 'https://www.arbeitsagentur.de/',
    },
  ],
  'shopping-services': [
    {
      label: {
        en: 'Deutsche Bahn Deutschlandticket',
        de: 'Deutsche Bahn Deutschlandticket',
      },
      url: 'https://www.bahn.de/angebot/regio/deutschland-ticket',
    },
    {
      label: {
        en: 'Justiz-Übersetzerverzeichnis',
        de: 'Justiz-Übersetzerverzeichnis',
      },
      url: 'https://www.justiz-uebersetzer.de/Recherche/',
    },
  ],
};

export function getCentralFaqSections(): FaqCategorySection[] {
  const guideSections: FaqCategorySection[] = WelcomeMateCatalog.guideCategories.map((cat) => ({
    id: cat.id,
    title: cat.title,
    guideId: cat.id,
    faqs: guideDetailsById[cat.id]?.faqs ?? [],
    officialLinks: OFFICIAL_LINKS_BY_CATEGORY[cat.id] ?? [],
  }));

  const shoppingSection: FaqCategorySection = {
    id: 'shopping-services',
    title: {
      en: 'Shopping and services',
      de: 'Shop und Services',
    },
    faqs: shoppingAndServicesFaqs,
    officialLinks: OFFICIAL_LINKS_BY_CATEGORY['shopping-services'],
  };

  return [...guideSections, shoppingSection];
}
