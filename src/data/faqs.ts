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
      en: 'What is included in the Starter Furniture Package and is EUR 500.00 a one-time price?',
      de: 'Was ist im Starter-Möbelpaket enthalten und ist 500,00 EUR ein Einmalpreis?',
    },
    answer: {
      en: 'The Starter Furniture Package includes essential items for your first apartment: one bed, basic kitchen furniture and two cupboards. EUR 500.00 is an illustrative one-time purchase estimate in the WelcomeMate shop. You can also explore furniture stores like IKEA, POCO and Kleinanzeigen in our Housing and Accommodation guide.',
      de: 'Das Starter-Möbelpaket umfasst eine Basisausstattung mit einem Bett, grundlegenden Küchenmöbeln und zwei Schränken. 500,00 EUR ist ein illustrativer Einmal-Schätzwert im WelcomeMate-Shop. Im Ratgeber Wohnen und Unterkunft findest du zudem hilfreiche Links zu IKEA, POCO und Kleinanzeigen.',
    },
  },
  {
    question: {
      en: 'How does the Complete Connectivity Package work?',
      de: 'Wie funktioniert das Komplett-Konnektivitätspaket?',
    },
    answer: {
      en: 'It represents a monthly subscription at EUR 100.00 per month covering home internet, home Wi-Fi, landline telephone, a mobile plan and unlimited mobile data. You can add it directly to your basket, where monthly subscription costs are listed separately from one-time purchases without physical shipping fees.',
      de: 'Es handelt sich um ein Monatsabonnement zu 100,00 EUR pro Monat für Festnetz-Internet, WLAN, Festnetztelefon, Mobilfunktarif und unbegrenzte Daten. Du kannst es direkt in den Warenkorb legen; Monatskosten werden dort getrennt von Einmalkäufen und ohne Versandkosten ausgewiesen.',
    },
  },
  {
    question: {
      en: 'Can I add services and monthly subscriptions like the Deutschlandticket to my WelcomeMate basket?',
      de: 'Kann ich Services und Monatsabos wie das Deutschlandticket in den WelcomeMate-Warenkorb legen?',
    },
    answer: {
      en: 'Yes. Every physical item, bundle, service and monthly subscription in the WelcomeMate shop can be added directly to your basket. One-time costs, recurring monthly costs and applicable demo shipping for physical goods are calculated separately, and services or subscriptions never incur shipping charges.',
      de: 'Ja. Alle physischen Artikel, Pakete, Services und Monatsabos im WelcomeMate-Shop lassen sich direkt in den Warenkorb legen. Einmalkosten, monatliche Kosten und Demo-Versandkosten für physische Waren werden getrennt berechnet; auf Services und Abonnements fallen keine Versandkosten an.',
    },
  },
  {
    question: {
      en: 'Does the WelcomeMate Shop process real payments, subscriptions or physical shipments?',
      de: 'Werden im WelcomeMate-Shop echte Zahlungen, Abos oder Lieferungen abgewickelt?',
    },
    answer: {
      en: 'No. WelcomeMate provides a simulated shopping basket and checkout preview saved locally in your browser. No real payment, shipping order or binding subscription contract is triggered.',
      de: 'Nein. WelcomeMate bietet einen simulierten Warenkorb und eine lokal gespeicherte Bestellvorschau. Es werden keine echten Zahlungen, Lieferungen oder verbindlichen Aboverträge ausgelöst.',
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
