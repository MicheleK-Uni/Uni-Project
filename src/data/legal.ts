import type { LocalizedText } from '../types/models';

/**
 * Centralized legal operator & contact configuration.
 * Update the placeholder values here before publishing official operator details.
 * Do not add invented registration numbers, VAT IDs or unauthorized university postal addresses.
 */
export const LegalConfig = {
  brandName: {
    en: 'WelcomeMate Germany',
    de: 'WelcomeMate Deutschland',
  },
  tagline: {
    en: 'Your new life in Germany, made easier.',
    de: 'Dein neuer Start in Deutschland, einfacher gemacht.',
  },
  projectLocation: {
    en: ['Worms, Rhineland-Palatinate', 'Germany'],
    de: ['Worms, Rheinland-Pfalz', 'Deutschland'],
  },
  responsibleOperatorName: {
    en: "[Insert actual responsible person's full name]",
    de: '[Vollständigen Namen der verantwortlichen Person einfügen]',
  },
  responsibleOperatorAddress: {
    en: "[Insert actual responsible operator's postal address]",
    de: '[Ladungsfähige Postanschrift der verantwortlichen Person einfügen]',
  },
  contactEmail: {
    en: '[Insert actual monitored project email address]',
    de: '[Aktive, überwachte Projekt-E-Mail-Adresse einfügen]',
  },
  academicInstitution: {
    name: 'Hochschule Worms',
    subtitle: {
      en: 'University of Applied Sciences',
      de: 'Hochschule für angewandte Wissenschaften',
    },
    url: 'https://www.hs-worms.de/',
  },
  academicContext: {
    en: "Master's E-Commerce Project",
    de: 'Master-Projekt im Bereich E-Commerce',
  },
} as const;

export interface LegalNoticeSection {
  id: string;
  heading: LocalizedText;
  paragraphs: LocalizedText[];
}

export const LegalNoticeContent = {
  pageTitle: {
    en: 'Legal Notice',
    de: 'Impressum',
  },
  pageSubtitle: {
    en: 'Project details, responsible operator placeholders and academic context for WelcomeMate Germany.',
    de: 'Projektangaben, Platzhalter für die verantwortliche Person und akademischer Kontext von WelcomeMate Deutschland.',
  },
  projectInformationParagraphs: [
    {
      en: "WelcomeMate Germany is an independent academic project developed as part of a Master's E-Commerce course at Hochschule Worms.",
      de: 'WelcomeMate Deutschland ist ein unabhängiges akademisches Projekt, das im Rahmen eines Master-Kurses im Bereich E-Commerce an der Hochschule Worms entwickelt wurde.',
    },
    {
      en: 'The project demonstrates a digital marketplace combining newcomer guidance, products and services for international students, professionals, families and other newcomers to Germany.',
      de: 'Das Projekt veranschaulicht einen digitalen Marktplatz, der Orientierungshilfen für Neuankömmlinge mit Produkten und Services für internationale Studierende, Fachkräfte, Familien und weitere Zugezogene in Deutschland verbindet.',
    },
  ] satisfies LocalizedText[],
  disclosureSections: [
    {
      id: 'independence',
      heading: {
        en: 'Independence',
        de: 'Unabhängigkeit',
      },
      paragraphs: [
        {
          en: 'WelcomeMate Germany is an independent student project. It is not an official service operated by Hochschule Worms, the City of Worms or any German government authority.',
          de: 'WelcomeMate Deutschland ist ein unabhängiges Studierendenprojekt. Es handelt sich nicht um ein offizielles Angebot der Hochschule Worms, der Stadt Worms oder einer deutschen Behörde.',
        },
      ],
    },
    {
      id: 'commercial-activity',
      heading: {
        en: 'Commercial activity',
        de: 'Geschäftliche Aktivität',
      },
      paragraphs: [
        {
          en: 'The website demonstrates an e-commerce business concept. No actual commercial transactions, deliveries, paid services or subscription contracts are processed.',
          de: 'Die Website stellt ein E-Commerce-Geschäftskonzept vor. Es werden keine realen geschäftlichen Transaktionen, Lieferungen, kostenpflichtigen Serviceleistungen oder Abonnementverträge abgewickelt.',
        },
      ],
    },
    {
      id: 'external-links',
      heading: {
        en: 'External links',
        de: 'Externe Links',
      },
      paragraphs: [
        {
          en: 'The newcomer guides contain links to external information sources and service providers. The respective external providers are responsible for their own content.',
          de: 'Die Newcomer-Ratgeber enthalten Links zu externen Informationsquellen und Diensteanbietern. Für die Inhalte der verlinkten externen Seiten sind ausschließlich die jeweiligen Anbieter verantwortlich.',
        },
      ],
    },
    {
      id: 'copyright',
      heading: {
        en: 'Copyright',
        de: 'Urheberrecht',
      },
      paragraphs: [
        {
          en: 'Website content, images and design elements are subject to applicable copyright law and the respective rights of their owners.',
          de: 'Inhalte, Bilder und Gestaltungselemente dieser Website unterliegen dem geltenden Urheberrecht und den jeweiligen Rechten ihrer Eigentümerinnen und Eigentümer.',
        },
      ],
    },
  ] satisfies LegalNoticeSection[],
};

export interface TermsClause {
  number: string;
  title: LocalizedText;
  paragraphs: LocalizedText[];
}

export const TermsConditionsContent = {
  pageTitle: {
    en: 'Terms & Conditions',
    de: 'Allgemeine Geschäftsbedingungen (AGB)',
  },
  pageSubtitle: {
    en: 'Concise terms governing the academic use of the WelcomeMate Germany orientation hub and simulated marketplace.',
    de: 'Verständliche Nutzungsbedingungen für das akademische Orientierungsportal und den simulierten Marktplatz von WelcomeMate Deutschland.',
  },
  clauses: [
    {
      number: '1',
      title: {
        en: 'Scope',
        de: 'Geltungsbereich',
      },
      paragraphs: [
        {
          en: 'These terms describe the use of the WelcomeMate Germany website, including its newcomer information, marketplace, products and services.',
          de: 'Diese Allgemeinen Geschäftsbedingungen beschreiben die Nutzung der Website WelcomeMate Deutschland einschließlich der Informationen für Neuankömmlinge, des Marktplatzes, der dargestellten Produkte und der Services.',
        },
      ],
    },
    {
      number: '2',
      title: {
        en: 'Products and Services',
        de: 'Produkte und Services',
      },
      paragraphs: [
        {
          en: 'WelcomeMate Germany presents products, starter packages, subscriptions and services intended to support international newcomers settling in Germany.',
          de: 'WelcomeMate Deutschland präsentiert Produkte, Starter-Pakete, Abonnements und Services zur Unterstützung internationaler Neuankömmlinge beim Ankommen in Deutschland.',
        },
        {
          en: 'Product descriptions, images and prices illustrate the proposed marketplace concept.',
          de: 'Produktbeschreibungen, Bilder und Preise veranschaulichen das vorgeschlagene Marktplatzkonzept.',
        },
      ],
    },
    {
      number: '3',
      title: {
        en: 'Orders and Contract Formation',
        de: 'Bestellungen und Vertragsschluss',
      },
      paragraphs: [
        {
          en: 'Users can add products and services to their shopping basket and complete a simulated checkout.',
          de: 'Nutzerinnen und Nutzer können Produkte und Services in den Warenkorb legen und einen simulierten Bestellvorgang durchlaufen.',
        },
        {
          en: 'Submitting an order does not create a legally binding purchase, subscription or service contract.',
          de: 'Durch das Absenden einer Bestellung entsteht kein rechtlich verbindlicher Kauf-, Abonnement- oder Dienstleistungsvertrag.',
        },
      ],
    },
    {
      number: '4',
      title: {
        en: 'Prices and Payments',
        de: 'Preise und Zahlungen',
      },
      paragraphs: [
        {
          en: 'All prices are displayed in euros.',
          de: 'Alle Preise werden in Euro angezeigt.',
        },
        {
          en: 'One-time purchases and recurring monthly costs are displayed separately.',
          de: 'Einmalkäufe und monatlich wiederkehrende Kosten werden getrennt ausgewiesen.',
        },
        {
          en: 'No actual payments are collected or processed through WelcomeMate Germany.',
          de: 'Über WelcomeMate Deutschland werden keine tatsächlichen Zahlungen eingezogen oder verarbeitet.',
        },
      ],
    },
    {
      number: '5',
      title: {
        en: 'Shipping and Delivery',
        de: 'Versand und Lieferung',
      },
      paragraphs: [
        {
          en: 'Displayed shipping charges, delivery options and delivery information are illustrative.',
          de: 'Angezeigte Versandkosten, Lieferoptionen und Lieferhinweise dienen ausschließlich der Veranschaulichung.',
        },
        {
          en: 'No physical products are shipped and no paid services are performed.',
          de: 'Es werden keine physischen Produkte versendet und keine kostenpflichtigen Leistungen ausgeführt.',
        },
      ],
    },
    {
      number: '6',
      title: {
        en: 'Subscriptions',
        de: 'Abonnements',
      },
      paragraphs: [
        {
          en: 'Products such as the Deutschlandticket and connectivity packages may display recurring monthly prices.',
          de: 'Angebote wie das Deutschlandticket und Konnektivitätspakete können monatlich wiederkehrende Preise ausweisen.',
        },
        {
          en: 'Adding these products to the basket does not activate a real subscription or create recurring payment obligations.',
          de: 'Das Hinzufügen dieser Angebote zum Warenkorb aktiviert kein echtes Abonnement und begründet keine wiederkehrenden Zahlungspflichten.',
        },
      ],
    },
    {
      number: '7',
      title: {
        en: 'Cancellation and Returns',
        de: 'Stornierung und Rückgabe',
      },
      paragraphs: [
        {
          en: 'As no actual purchase contracts are concluded, no physical returns, payment refunds or subscription cancellations are required.',
          de: 'Da keine realen Kaufverträge geschlossen werden, sind weder physische Rücksendungen noch Rückerstattungen oder Abonnementkündigungen erforderlich.',
        },
        {
          en: 'Users can remove products from their basket before completing the simulated checkout.',
          de: 'Nutzerinnen und Nutzer können Produkte jederzeit vor Abschluss des simulierten Checkouts aus dem Warenkorb entfernen.',
        },
      ],
    },
    {
      number: '8',
      title: {
        en: 'Information and Guidance',
        de: 'Informationen und Orientierungshilfen',
      },
      paragraphs: [
        {
          en: 'The newcomer guides provide general information about living, studying and working in Germany.',
          de: 'Die Newcomer-Ratgeber bieten allgemeine Informationen rund um das Leben, Studieren und Arbeiten in Deutschland.',
        },
        {
          en: 'Administrative requirements, prices and service conditions may change.',
          de: 'Behördliche Anforderungen, Preise und Angebotsbedingungen können sich ändern.',
        },
        {
          en: 'Users should confirm current requirements with the responsible authority or service provider.',
          de: 'Aktuelle Vorgaben sollten stets direkt bei der zuständigen Behörde oder dem jeweiligen Diensteanbieter überprüft werden.',
        },
      ],
    },
    {
      number: '9',
      title: {
        en: 'External Websites',
        de: 'Externe Websites',
      },
      paragraphs: [
        {
          en: 'WelcomeMate Germany provides links to external websites within its informational guides.',
          de: 'WelcomeMate Deutschland verweist innerhalb der Informationsratgeber auf externe Websites.',
        },
        {
          en: "External services are subject to the respective provider's own terms and conditions.",
          de: 'Für externe Angebote gelten jeweils die eigenen Geschäfts- und Nutzungsbedingungen des betreffenden Anbieters.',
        },
      ],
    },
    {
      number: '10',
      title: {
        en: 'Intellectual Property',
        de: 'Geistiges Eigentum',
      },
      paragraphs: [
        {
          en: 'Website content and images may be protected by copyright.',
          de: 'Inhalte und Bilder dieser Website können urheberrechtlich geschützt sein.',
        },
        {
          en: 'Third-party content remains subject to the rights of its respective owners.',
          de: 'Inhalte Dritter unterliegen weiterhin den Rechten ihrer jeweiligen Eigentümerinnen und Eigentümer.',
        },
      ],
    },
    {
      number: '11',
      title: {
        en: 'Applicable Law',
        de: 'Anwendbares Recht',
      },
      paragraphs: [
        {
          en: 'Applicable statutory provisions remain unaffected.',
          de: 'Die geltenden gesetzlichen Bestimmungen bleiben unberührt.',
        },
      ],
    },
  ] satisfies TermsClause[],
};
