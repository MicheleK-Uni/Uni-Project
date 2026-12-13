import type { GuideCategoryDetail } from '../../types/guides';

export const bankingGuide: GuideCategoryDetail = {
  id: 'banking',
  introduction: {
    en: 'Having a local bank account makes paying rent, receiving a salary and setting up utility contracts much simpler in Germany. The banks listed below serve as neutral examples, and account fees or eligibility criteria vary by provider and residence status.',
    de: 'Ein deutsches Bankkonto erleichtert Mietzahlungen, Gehaltseingänge und Verträge enorm. Die aufgeführten Banken dienen als neutrale Beispiele; Kontogebühren und Voraussetzungen hängen vom jeweiligen Anbieter und Aufenthaltsstatus ab.',
  },
  topics: [
    {
      id: 'how-accounts-work',
      title: {
        en: 'How bank accounts work in Germany',
        de: 'Wie Bankkonten in Deutschland funktionieren',
      },
      body: {
        en: 'An everyday checking account in Germany is called a Girokonto. It comes with a unique IBAN (International Bank Account Number) used to receive salaries, pay rent and authorize recurring utility bills. Many banks charge monthly account maintenance fees (Kontoführungsgebühr), though conditions vary by age, student status or account tier.',
        de: 'Das normale Alltagskonto heißt Girokonto. Es besitzt eine eigene IBAN für Gehalt, Miete und Verträge. Viele Banken erheben eine monatliche Kontoführungsgebühr; Konditionen hängen oft von Alter, Studierendenstatus oder Kontomodell ab.',
      },
    },
    {
      id: 'opening-requirements',
      title: {
        en: 'Common account-opening requirements',
        de: 'Übliche Voraussetzungen zur Kontoeröffnung',
      },
      body: {
        en: 'Banks typically ask for a valid passport, proof of address registration (Meldebescheinigung from your Anmeldung) and, depending on status, a residence permit, student enrollment certificate or work contract. Identity verification may take place in a branch, via video call (VideoIdent) or at a post office (PostIdent).',
        de: 'Banken verlangen meist Reisepass, Meldebescheinigung sowie je nach Status Aufenthaltstitel, Immatrikulationsbescheinigung oder Arbeitsvertrag. Die Identitätsprüfung erfolgt in der Filiale, per VideoIdent oder PostIdent.',
      },
    },
    {
      id: 'iban-transfers',
      title: {
        en: 'IBAN and bank transfers (Überweisung)',
        de: 'IBAN und Überweisungen',
      },
      body: {
        en: 'German IBANs start with "DE" followed by 20 digits. You use the recipient name and IBAN in online banking or banking apps to send a transfer (Überweisung) or set up a standing order (Dauerauftrag) for recurring fixed payments like monthly rent.',
        de: 'Deutsche IBANs beginnen mit „DE“ gefolgt von 20 Ziffern. Im Online-Banking nutzt du Name und IBAN für eine Überweisung oder richtest für feste monatliche Beträge wie Miete einen Dauerauftrag ein.',
      },
    },
    {
      id: 'debit-cards',
      title: {
        en: 'Debit cards (Girocard, Visa Debit and Mastercard Debit)',
        de: 'Debitkarten im Alltag',
      },
      body: {
        en: 'Traditional German banks often issue a Girocard (formerly EC-Karte), while many modern accounts provide a Visa or Mastercard Debit card. Some smaller local shops or municipal counters accept Girocard or cash only, whereas major supermarkets and online shops widely support Visa and Mastercard debit cards.',
        de: 'Klassische Filialbanken geben oft eine Girocard (früher EC-Karte) aus, während andere Konten auf Visa oder Mastercard Debit setzen. Kleinere Läden oder Behörden akzeptieren teils nur Girocard oder Bargeld.',
      },
    },
    {
      id: 'direct-debit',
      title: {
        en: 'Direct debit payments (Lastschrift)',
        de: 'Lastschriftverfahren verstehen',
      },
      body: {
        en: 'Many German mobile, internet, insurance and gym contracts use SEPA direct debit (SEPA-Lastschrift): you sign or confirm a mandate allowing the provider to withdraw the agreed bill directly from your IBAN on the due date.',
        de: 'Viele Mobilfunk-, Internet-, Strom- oder Versicherungsverträge nutzen das SEPA-Lastschriftmandat: Du erlaubst dem Anbieter, fällige Beträge automatisch von deinem Konto abzubuchen.',
      },
    },
    {
      id: 'cash-vs-card',
      title: {
        en: 'Cash and card payments',
        de: 'Bargeld und Kartenzahlung',
      },
      body: {
        en: 'Card and contactless payments are widespread in Germany, yet keeping a small amount of cash (Bargeld) is still practical for bakeries, smaller cafes, street markets or coin lockers. Also check which ATM network your bank belongs to so you can withdraw cash without extra ATM fees.',
        de: 'Kartenzahlung ist weit verbreitet, dennoch bleibt etwas Bargeld für Bäckereien, kleinere Cafés oder Märkte sinnvoll. Prüfe außerdem, an welchen Geldautomaten deine Bank kostenlose Abhebungen ermöglicht.',
      },
    },
    {
      id: 'sepa-transfers',
      title: {
        en: 'SEPA transfers',
        de: 'SEPA-Überweisungen in Europa',
      },
      body: {
        en: 'SEPA (Single Euro Payments Area) allows euro bank transfers across Germany and participating European countries using IBANs under standardized rules. Transfers in other currencies or outside SEPA may involve conversion fees or intermediary bank charges.',
        de: 'SEPA ermöglicht standardisierte Euro-Überweisungen per IBAN innerhalb Deutschlands und teilnehmender europäischer Länder. Überweisungen in Fremdwährungen außerhalb des SEPA-Raums können zusätzliche Gebühren verursachen.',
      },
    },
  ],
  steps: [
    {
      title: { en: 'Complete your Anmeldung first if required', de: 'Bei Bedarf zuerst Anmeldung abschließen' },
      description: {
        en: 'Most branch banks ask for your Meldebescheinigung before finalizing a standard Girokonto.',
        de: 'Viele Filialbanken benötigen für ein reguläres Girokonto die Meldebescheinigung.',
      },
    },
    {
      title: { en: 'Compare fee schedules and verification methods', de: 'Gebührenmodelle und Legitimation prüfen' },
      description: {
        en: 'Review monthly fees, cash withdrawal rules and whether VideoIdent supports your passport.',
        de: 'Prüfe Kontogebühren, Bargeldabhebungen und ob dein Reisepass für VideoIdent akzeptiert wird.',
      },
    },
    {
      title: { en: 'Keep your PIN and TAN details secure', de: 'PIN und TAN-Verfahren sicher einrichten' },
      description: {
        en: 'Store banking activation letters safely and set up two-factor app approvals carefully.',
        de: 'Bewahre Aktivierungsbriefe sicher auf und richte die Banking-App geschützt ein.',
      },
    },
  ],
  checklistTitle: {
    en: 'Interactive Banking Preparation Checklist',
    de: 'Interaktive Checkliste: Bankkonto',
  },
  checklist: [
    {
      id: 'bank_chk_1',
      text: {
        en: 'Read official Make it in Germany guidance on opening a bank account',
        de: 'Offizielle Hinweise von Make it in Germany zur Kontoeröffnung lesen',
      },
    },
    {
      id: 'bank_chk_2',
      text: {
        en: 'Prepare passport, Meldebescheinigung and student or work confirmation',
        de: 'Reisepass, Meldebescheinigung und Studien- oder Arbeitsnachweis bereitlegen',
      },
    },
    {
      id: 'bank_chk_3',
      text: {
        en: 'Check monthly Kontoführungsgebühr and card acceptance rules before applying',
        de: 'Kontoführungsgebühr und Kartenakzeptanz vor dem Antrag vergleichen',
      },
    },
    {
      id: 'bank_chk_4',
      text: {
        en: 'Verify whether your landlord prefers Überweisung or Dauerauftrag for rent',
        de: 'Klären, ob die Miete per Überweisung oder Dauerauftrag gezahlt wird',
      },
    },
  ],
  resources: [
    {
      id: 'make-it-bank',
      name: 'Make it in Germany - Opening a bank account',
      url: 'https://www.make-it-in-germany.com/en/arriving-living/getting-started/open-bank-account',
      description: {
        en: 'Official government overview of bank accounts and eligibility in Germany.',
        de: 'Offizieller Leitfaden der Bundesregierung zur Kontoeröffnung.',
      },
      type: 'official_government',
      icon: 'globe',
    },
    {
      id: 'sparkasse',
      name: 'Sparkasse',
      url: 'https://www.sparkasse.de/',
      description: {
        en: 'Regional public savings bank network with local branches.',
        de: 'Regionale Sparkassen mit lokalem Filialnetz.',
      },
      type: 'commercial_provider',
      icon: 'landmark',
    },
    {
      id: 'vr-bank',
      name: 'Volksbanken Raiffeisenbanken',
      url: 'https://www.vr.de/',
      description: {
        en: 'Cooperative bank network with branches across Germany.',
        de: 'Genossenschaftsbanken mit Filialen vor Ort.',
      },
      type: 'commercial_provider',
      icon: 'landmark',
    },
    {
      id: 'n26',
      name: 'N26',
      url: 'https://n26.com/',
      description: {
        en: 'App-based direct bank offering digital account management.',
        de: 'Digitale Direktbank mit App-Verwaltung.',
      },
      type: 'commercial_provider',
      icon: 'landmark',
    },
    {
      id: 'commerzbank',
      name: 'Commerzbank',
      url: 'https://www.commerzbank.de/',
      description: {
        en: 'Nationwide commercial bank with branch and online accounts.',
        de: 'Überregionale Filial- und Onlinebank.',
      },
      type: 'commercial_provider',
      icon: 'landmark',
    },
    {
      id: 'verbraucherzentrale',
      name: 'Verbraucherzentrale',
      url: 'https://www.verbraucherzentrale.de/',
      description: {
        en: 'Independent German consumer protection organization with banking and contract info.',
        de: 'Unabhängiger Verbraucherschutz mit Infos zu Bankkonten und Verträgen.',
      },
      type: 'official_government',
      icon: 'shield',
    },
  ],
  practicalTips: [
    {
      en: 'Wait for your physical mail (card and PIN arrive in separate envelopes in Germany) before expecting full card access.',
      de: 'Karte und PIN kommen in Deutschland oft in getrennten Briefen. Prüfe deinen Briefkasten regelmäßig.',
    },
    {
      en: 'Keep track of SEPA direct debits (Lastschrift) and ensure sufficient account balance before monthly billing dates.',
      de: 'Behalte SEPA-Lastschriften im Blick und sorge vor Abbuchungsterminen für ausreichende Deckung.',
    },
  ],
  vocabulary: [
    {
      term: 'Girokonto',
      explanation: {
        en: 'Standard everyday checking account used for receiving salary, paying rent and daily transactions.',
        de: 'Alltägliches Bankkonto für Gehalt, Miete und Zahlungsverkehr.',
      },
    },
    {
      term: 'Überweisung',
      explanation: {
        en: 'Bank transfer sent from your IBAN to another recipient IBAN.',
        de: 'Geldtransfer von deiner IBAN an die IBAN eines Empfängers.',
      },
    },
    {
      term: 'Lastschrift',
      explanation: {
        en: 'Direct debit authorization allowing a merchant or utility to collect agreed bills automatically.',
        de: 'Einzugsermächtigung, mit der Anbieter vereinbarte Beträge abbuchen dürfen.',
      },
    },
    {
      term: 'Kontoführungsgebühr',
      explanation: {
        en: 'Monthly or periodic account maintenance fee charged by a bank.',
        de: 'Monatliche oder regelmäßige Gebühr für die Kontoführung.',
      },
    },
    {
      term: 'Bargeld',
      explanation: {
        en: 'Physical cash (euro banknotes and coins).',
        de: 'Physisches Geld in Euro-Scheinen und Münzen.',
      },
    },
  ],
  wormsLocalInfo: {
    title: {
      en: 'Banking locally in Worms',
      de: 'Banken vor Ort in Worms',
    },
    summary: {
      en: 'Central Worms around Obermarkt and Kämmererstraße has branches and ATMs of regional and nationwide banks alongside digital options.',
      de: 'In der Wormser Innenstadt rund um Obermarkt und Kämmererstraße befinden sich Filialen und Geldautomaten verschiedener Banken sowie digitale Alternativen.',
    },
    highlights: [
      {
        en: 'Check eligibility directly with each provider, especially regarding passport types and Meldebescheinigung.',
        de: 'Erkundige dich direkt beim jeweiligen Anbieter nach den Voraussetzungen für deinen Pass und Aufenthaltsstatus.',
      },
    ],
  },
  faqs: [
    {
      question: {
        en: 'Are German bank accounts always free for students?',
        de: 'Sind Bankkonten für Studierende in Deutschland immer kostenlos?',
      },
      answer: {
        en: 'Not always. Some banks waive fees up to a specific age or under certain conditions, while others charge monthly fees. Always read the official price list (Preis- und Leistungsverzeichnis).',
        de: 'Nicht automatisch. Manche Anbieter erlassen Gebühren bis zu einer Altersgrenze oder unter Bedingungen, andere erheben Gebühren. Prüfe stets das aktuelle Preis- und Leistungsverzeichnis.',
      },
    },
    {
      question: {
        en: 'What is a Basiskonto?',
        de: 'Was ist ein Basiskonto?',
      },
      answer: {
        en: 'Under EU and German law, legal residents in the EU who lack another payment account generally have the right to apply for a basic payment account (Basiskonto). Verbraucherzentrale explains how it works.',
        de: 'Wer sich rechtmäßig in der EU aufhält und noch kein Zahlungskonto hat, hat grundsätzlich Anspruch auf ein Basiskonto. Die Verbraucherzentrale informiert über Details.',
      },
    },
  ],
  recommendedProductIds: ['admin-organizer'],
};
