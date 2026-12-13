import type { GuideCategoryDetail } from '../../types/guides';

export const documentsGuide: GuideCategoryDetail = {
  id: 'documents',
  introduction: {
    en: 'Handling German paperwork step by step becomes much easier once you know which office handles which task. Exact document requirements depend on your nationality, residence status and personal circumstances, so always check official city or federal portals before appointments. WelcomeMate never requests or collects your personal documents.',
    de: 'Deutsche Behördengänge werden deutlich übersichtlicher, wenn klar ist, welches Amt wofür zuständig ist. Die genauen Anforderungen hängen von Staatsangehörigkeit, Aufenthaltsstatus und individueller Situation ab. Prüfe daher stets die offiziellen Stadt- und Bundesportale. WelcomeMate fragt niemals persönliche Dokumente ab.',
  },
  wohnungsgeberHighlight: {
    title: {
      en: 'Required for Anmeldung: Wohnungsgeberbestätigung',
      de: 'Pflicht für die Anmeldung: Wohnungsgeberbestätigung',
    },
    body: {
      en: 'When moving into a rented property in Germany, you need to obtain a Wohnungsgeberbestätigung (housing provider confirmation) from your landlord or housing provider. This document is required for registering your address (Anmeldung) at the local Bürgerbüro. A rental agreement alone is generally not sufficient.',
      de: 'Beim Einzug in eine Mietwohnung oder ein Zimmer in Deutschland benötigst du vom Vermieter oder Wohnungsgeber eine Wohnungsgeberbestätigung. Dieses Dokument ist für die Wohnsitzanmeldung (Anmeldung) beim örtlichen Bürgerbüro erforderlich. Ein Mietvertrag allein reicht in der Regel nicht aus.',
    },
    wormsLinkUrl: 'https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=261',
    wormsLinkLabel: {
      en: 'Official City of Worms registration details',
      de: 'Offizielle Infos der Stadt Worms zur Anmeldung',
    },
  },
  topics: [
    {
      id: 'anmeldung',
      title: {
        en: 'Address registration (Anmeldung)',
        de: 'Wohnsitzanmeldung (Anmeldung)',
      },
      body: {
        en: 'In Germany, residents moving into an apartment or dorm must register their address at the local municipal citizens office (Bürgerbüro) shortly after moving in. You must present your passport or national ID together with the Wohnungsgeberbestätigung signed by your landlord or housing provider. A rental agreement alone does not replace the Wohnungsgeberbestätigung.',
        de: 'Nach dem Einzug in eine Wohnung oder ein Wohnheim muss der Wohnsitz zeitnah beim örtlichen Bürgerbüro angemeldet werden. Dafür werden Reisepass oder Personalausweis sowie die vom Vermieter oder Wohnungsgeber unterschriebene Wohnungsgeberbestätigung benötigt. Der Mietvertrag ersetzt die Wohnungsgeberbestätigung nicht.',
      },
    },
    {
      id: 'three-documents-compared',
      title: {
        en: 'Mietvertrag vs. Wohnungsgeberbestätigung vs. Meldebescheinigung',
        de: 'Unterschied: Mietvertrag, Wohnungsgeberbestätigung und Meldebescheinigung',
      },
      body: {
        en: 'These three housing and registration documents serve distinct roles. First, the Mietvertrag is your private rental contract stating rent, deposit and house rules. Second, the Wohnungsgeberbestätigung is a dedicated confirmation signed by your landlord or housing provider proving that you actually moved in, which you must hand in at the Bürgerbüro. Third, the Meldebescheinigung is the official registration certificate issued to you by the Bürgerbüro after completing your Anmeldung.',
        de: 'Diese drei Dokumente erfüllen unterschiedliche Zwecke: Der Mietvertrag regelt das private Mietverhältnis zu Miete und Kaution. Die Wohnungsgeberbestätigung ist die gesonderte Einzugsbestätigung des Vermieters für das Bürgerbüro und wird durch den Mietvertrag nicht ersetzt. Die Meldebescheinigung ist schließlich die amtliche Bestätigung, die du nach erfolgter Anmeldung vom Bürgerbüro erhältst.',
      },
    },
    {
      id: 'residence-permits',
      title: {
        en: 'Residence permits, where applicable',
        de: 'Aufenthaltstitel, sofern erforderlich',
      },
      body: {
        en: 'Depending on citizenship and purpose of stay such as study, employment or family reunification, non-EU/EEA nationals generally apply for or extend a residence permit (Aufenthaltstitel) at the local Immigration Office (Ausländerbehörde) before an entry visa expires. EU and EEA citizens generally enjoy freedom of movement and register at the Bürgerbüro.',
        de: 'Je nach Staatsangehörigkeit und Aufenthaltszweck wie Studium, Arbeit oder Familie beantragen Drittstaatsangehörige bei der zuständigen Ausländerbehörde einen Aufenthaltstitel, bevor das Einreisevisum abläuft. EU- und EWR-Bürger melden sich regulär beim Bürgerbüro an.',
      },
    },
    {
      id: 'tax-id',
      title: {
        en: 'Tax identification number (Steuer-ID)',
        de: 'Steuerliche Identifikationsnummer (Steuer-ID)',
      },
      body: {
        en: 'After your first address registration in Germany, the Federal Central Tax Office (Bundeszentralamt für Steuern) automatically generates your 11-digit Steuer-ID and mails it to your registered German address. Make sure your surname is clearly visible on your mailbox so the letter can be delivered.',
        de: 'Nach der ersten Anmeldung in Deutschland versendet das Bundeszentralamt für Steuern automatisch deine 11-stellige Steuer-ID per Post an deine Meldeadresse. Achte darauf, dass dein Nachname gut sichtbar am Briefkasten steht.',
      },
    },
    {
      id: 'preparing-appointments',
      title: {
        en: 'Preparing for administrative appointments',
        de: 'Behördentermine richtig vorbereiten',
      },
      body: {
        en: 'Municipal offices in Germany usually require booking an appointment online in advance. Bring original documents, keep neatly sorted copies in a folder, arrive a few minutes early and check whether certified translations or an interpreter are helpful.',
        de: 'Für Bürgerbüro und Ausländerbehörde ist meist vorab ein Online-Termin erforderlich. Nimm Originale sowie geordnete Kopien in einer Mappe mit, sei rechtzeitig vor Ort und prüfe, ob beglaubigte Übersetzungen oder ein Dolmetscher nötig sind.',
      },
    },
    {
      id: 'typical-documents',
      title: {
        en: 'Typical documents that may be requested',
        de: 'Typische Unterlagen bei Terminen',
      },
      body: {
        en: 'Depending on your situation, offices may request a valid passport or national ID, visa if applicable, Wohnungsgeberbestätigung, Meldebescheinigung, university enrollment certificate (Immatrikulationsbescheinigung) or employment contract, proof of health insurance and biometric passport photos for residence permit applications.',
        de: 'Je nach Anliegen werden Reisepass oder Personalausweis, Visum, Wohnungsgeberbestätigung, Meldebescheinigung, Immatrikulations- oder Arbeitsnachweis, Krankenversicherungsnachweis sowie biometrische Passfotos für den Aufenthaltstitel benötigt.',
      },
    },
    {
      id: 'anmeldung-vs-permit',
      title: {
        en: 'Difference between Anmeldung and residence permits',
        de: 'Unterschied zwischen Anmeldung und Aufenthaltstitel',
      },
      body: {
        en: 'Anmeldung simply records where you live in a German municipality at the Bürgerbüro and applies to everyone living in Germany, including German citizens. A residence permit (Aufenthaltstitel) is an immigration status document handled by the Ausländerbehörde for nationals who require permission to stay long-term.',
        de: 'Die Anmeldung erfasst lediglich deine Wohnadresse beim Bürgerbüro und gilt für alle Einwohner, auch deutsche Staatsangehörige. Der Aufenthaltstitel regelt das Aufenthaltsrecht bei der Ausländerbehörde für Personen, die eine Aufenthaltserlaubnis benötigen.',
      },
    },
  ],
  steps: [
    {
      title: { en: 'Obtain your Wohnungsgeberbestätigung on move-in', de: 'Wohnungsgeberbestätigung beim Einzug einholen' },
      description: {
        en: 'Request the signed Wohnungsgeberbestätigung from your landlord or housing provider. A rental agreement alone does not replace this document.',
        de: 'Fordere vom Vermieter oder Wohnungsgeber die unterschriebene Wohnungsgeberbestätigung an. Der Mietvertrag ersetzt sie nicht.',
      },
    },
    {
      title: { en: 'Label your mailbox clearly', de: 'Namen am Briefkasten anbringen' },
      description: {
        en: 'Official letters such as your Steuer-ID and bank PIN letters are only delivered if your name is visible on the mailbox.',
        de: 'Behördliche Briefe wie die Steuer-ID werden nur zugestellt, wenn dein Name am Briefkasten steht.',
      },
    },
    {
      title: { en: 'Book a Bürgerbüro appointment in Worms', de: 'Termin beim Bürgerbüro Worms buchen' },
      description: {
        en: 'Bring your passport and signed Wohnungsgeberbestätigung to complete your Anmeldung and receive your Meldebescheinigung.',
        de: 'Mit Reisepass und unterschriebener Wohnungsgeberbestätigung meldest du deinen Wohnsitz an und erhältst die Meldebescheinigung.',
      },
    },
    {
      title: { en: 'Keep your Meldebescheinigung and Steuer-ID safe', de: 'Meldebescheinigung und Steuer-ID sichern' },
      description: {
        en: 'Store both official documents together in a folder, as banks, employers and authorities frequently request them.',
        de: 'Bewahre beide Dokumente griffbereit auf, da sie für Bank, Arbeitgeber und Behörden benötigt werden.',
      },
    },
    {
      title: { en: 'Check Ausländerbehörde steps if applicable', de: 'Bei Bedarf Ausländerbehörde kontaktieren' },
      description: {
        en: 'If you require a residence permit, review the City of Worms Ausländerbehörde online services early.',
        de: 'Falls ein Aufenthaltstitel erforderlich ist, nutze frühzeitig die Online-Dienste der Wormser Ausländerbehörde.',
      },
    },
  ],
  checklistTitle: {
    en: 'Interactive Document & Address Registration Checklist',
    de: 'Interaktive Checkliste: Dokumente und Anmeldung',
  },
  checklist: [
    {
      id: 'docs_chk_wgb',
      text: {
        en: 'Obtain signed Wohnungsgeberbestätigung from your landlord or housing provider (required for Anmeldung; rental agreement alone is not sufficient)',
        de: 'Unterschriebene Wohnungsgeberbestätigung vom Vermieter oder Wohnungsgeber einholen (Pflicht für die Anmeldung; Mietvertrag allein reicht nicht aus)',
      },
    },
    {
      id: 'docs_chk_1',
      text: {
        en: 'Check passport validity and keep copies stored separately from originals',
        de: 'Gültigkeit des Reisepasses prüfen und Kopien getrennt aufbewahren',
      },
    },
    {
      id: 'docs_chk_2',
      text: {
        en: 'Verify your surname is labeled on your Worms mailbox and doorbell',
        de: 'Prüfen, ob dein Nachname an Briefkasten und Klingel in Worms steht',
      },
    },
    {
      id: 'docs_chk_3',
      text: {
        en: 'Book Bürgerbüro Worms appointment for Anmeldung and collect your Meldebescheinigung',
        de: 'Termin beim Bürgerbüro Worms für die Anmeldung buchen und Meldebescheinigung mitnehmen',
      },
    },
    {
      id: 'docs_chk_4',
      text: {
        en: 'File your Meldebescheinigung and wait for your Steuer-ID letter by post',
        de: 'Meldebescheinigung abheften und auf den Brief mit der Steuer-ID warten',
      },
    },
    {
      id: 'docs_chk_5',
      text: {
        en: 'Check whether an Ausländerbehörde appointment or certified translation is needed for your status',
        de: 'Prüfen, ob für deinen Status ein Termin bei der Ausländerbehörde oder eine Übersetzung nötig ist',
      },
    },
  ],
  resources: [
    {
      id: 'worms-anmeldung',
      name: 'Address registration in Worms',
      url: 'https://www.worms.de/neu-de/buergerservice/dienstleistung.php?id=261',
      description: {
        en: 'Official Worms municipal service information for registering your residence (Anmeldung) and Wohnungsgeberbestätigung requirements.',
        de: 'Offizielle Dienstleistungsseite der Stadt Worms zur Wohnsitzanmeldung und Wohnungsgeberbestätigung.',
      },
      type: 'official_government',
      icon: 'landmark',
    },
    {
      id: 'worms-auslaenderbehoerde',
      name: 'Worms Immigration Office',
      url: 'https://www.worms.de/neu-de/buergerservice/online-dienste-auslaenderbehoerde.php',
      description: {
        en: 'Online services and contact information for the Worms Ausländerbehörde.',
        de: 'Online-Dienste und Informationen der Ausländerbehörde Worms.',
      },
      type: 'official_government',
      icon: 'landmark',
    },
    {
      id: 'city-of-worms',
      name: 'City of Worms',
      url: 'https://www.worms.de/',
      description: {
        en: 'Official municipal portal for Worms administration and city services.',
        de: 'Offizielles Stadtportal für Verwaltung und Bürgerservice in Worms.',
      },
      type: 'official_government',
      icon: 'landmark',
    },
    {
      id: 'verwaltung-bund',
      name: 'Federal Administration Portal',
      url: 'https://verwaltung.bund.de/',
      description: {
        en: 'Central German federal directory for public administration procedures.',
        de: 'Zentrales Verwaltungsportal des Bundes für Behördenleistungen.',
      },
      type: 'official_government',
      icon: 'shield',
    },
    {
      id: 'bzst',
      name: 'Federal Central Tax Office',
      url: 'https://www.bzst.de/',
      description: {
        en: 'Official information on the German Tax Identification Number (Steuer-ID).',
        de: 'Offizielle Infos zur steuerlichen Identifikationsnummer (Steuer-ID).',
      },
      type: 'official_government',
      icon: 'landmark',
    },
    {
      id: 'bamf',
      name: 'Federal Office for Migration and Refugees',
      url: 'https://www.bamf.de/',
      description: {
        en: 'Federal information on migration, integration courses and residence topics.',
        de: 'Informationen zu Migration, Integrationskursen und Aufenthalt.',
      },
      type: 'official_government',
      icon: 'shield',
    },
    {
      id: 'make-it-in-germany',
      name: 'Make it in Germany',
      url: 'https://www.make-it-in-germany.com/en/',
      description: {
        en: 'Official German government portal for international professionals and newcomers.',
        de: 'Offizielles Portal der Bundesregierung für internationale Fachkräfte.',
      },
      type: 'official_government',
      icon: 'globe',
    },
    {
      id: 'justiz-uebersetzer',
      name: 'Official Translator and Interpreter Directory',
      url: 'https://www.justiz-uebersetzer.de/Recherche/',
      description: {
        en: 'Official German directory to find certified translators and interpreters.',
        de: 'Offizielles deutsches Verzeichnis beeidigter Übersetzer und Dolmetscher.',
      },
      type: 'official_government',
      icon: 'book',
    },
  ],
  practicalTips: [
    {
      en: 'Keep all paper originals including your Meldebescheinigung, Wohnungsgeberbestätigung copy, Steuer-ID letter, rental lease and passport copies in one dedicated A4 binder.',
      de: 'Bewahre alle Originale wie Meldebescheinigung, Steuer-ID-Brief und Mietvertrag geordnet in einem A4-Ordner auf.',
    },
    {
      en: 'If you move to a new apartment within Worms, obtain a new Wohnungsgeberbestätigung and update your address registration (Ummeldung).',
      de: 'Auch bei einem Umzug innerhalb von Worms brauchst du eine neue Wohnungsgeberbestätigung für die Ummeldung beim Bürgerbüro.',
    },
  ],
  vocabulary: [
    {
      term: 'Anmeldung',
      explanation: {
        en: 'Mandatory municipal registration of your residential address at the local Bürgerbüro.',
        de: 'Pflichtanmeldung deines Wohnsitzes beim örtlichen Bürgerbüro.',
      },
    },
    {
      term: 'Mietvertrag',
      explanation: {
        en: 'Private rental agreement between tenant and landlord. It does not replace the Wohnungsgeberbestätigung.',
        de: 'Privater Mietvertrag zwischen Mietenden und Vermietenden. Er ersetzt nicht die Wohnungsgeberbestätigung.',
      },
    },
    {
      term: 'Wohnungsgeberbestätigung',
      explanation: {
        en: 'Written landlord or housing provider confirmation proving you moved into the address, required for Anmeldung.',
        de: 'Schriftliche Einzugsbestätigung des Vermieters oder Wohnungsgebers, zwingend erforderlich für die Anmeldung.',
      },
    },
    {
      term: 'Meldebescheinigung',
      explanation: {
        en: 'Official registration certificate issued by the Bürgerbüro after your Anmeldung is completed.',
        de: 'Amtliche Meldebestätigung, die du nach erfolgter Anmeldung vom Bürgerbüro erhältst.',
      },
    },
    {
      term: 'Aufenthaltstitel',
      explanation: {
        en: 'Residence permit granting legal permission to live, study or work in Germany for a specific purpose.',
        de: 'Aufenthaltserlaubnis für den rechtmäßigen Aufenthalt in Deutschland.',
      },
    },
    {
      term: 'Steuer-ID',
      explanation: {
        en: 'Permanent 11-digit personal Tax Identification Number issued automatically after first registration.',
        de: 'Dauerhafte 11-stellige Steuer-Identifikationsnummer nach der Erstanmeldung.',
      },
    },
    {
      term: 'Bürgerbüro',
      explanation: {
        en: 'Municipal citizens office handling address registrations, deregistrations and local certificates.',
        de: 'Städtisches Amt für Wohnsitzanmeldung, Abmeldung und Meldebescheinigungen.',
      },
    },
    {
      term: 'Ausländerbehörde',
      explanation: {
        en: 'Local immigration authority responsible for residence permits and visa extensions.',
        de: 'Ausländerbehörde für Aufenthaltstitel und aufenthaltsrechtliche Fragen.',
      },
    },
  ],
  wormsLocalInfo: {
    title: {
      en: 'Administrative offices in Worms',
      de: 'Behördenwege in Worms',
    },
    summary: {
      en: 'In Worms, the Bürgerbüro and Ausländerbehörde publish service descriptions and online appointment workflows on worms.de.',
      de: 'In Worms stellen Bürgerbüro und Ausländerbehörde Leistungsbeschreibungen und Online-Terminbuchungen auf worms.de bereit.',
    },
    highlights: [
      {
        en: 'Check the Worms registration service page before visiting, as appointments and a signed Wohnungsgeberbestätigung are required.',
        de: 'Prüfe vorab die Wormser Dienstleistungsseite, da Termin und unterschriebene Wohnungsgeberbestätigung nötig sind.',
      },
      {
        en: 'Keep your passport and housing provider confirmation together when attending any registration counter.',
        de: 'Nimm Reisepass und Wohnungsgeberbestätigung vollständig zu deinem Anmeldetermin mit.',
      },
    ],
  },
  faqs: [
    {
      question: {
        en: 'How do I register my address in Worms?',
        de: 'Wie melde ich meinen Wohnsitz in Worms an?',
      },
      answer: {
        en: 'First move into your accommodation and obtain a signed Wohnungsgeberbestätigung from your landlord or housing provider. Then book an appointment at the City of Worms Bürgerbüro and bring your passport or ID together with the Wohnungsgeberbestätigung. Afterward, you receive your Meldebescheinigung.',
        de: 'Ziehe zunächst in deine Unterkunft ein und hole eine unterschriebene Wohnungsgeberbestätigung vom Vermieter oder Wohnungsgeber ein. Buche dann einen Termin beim Bürgerbüro Worms und bringe Reisepass oder Ausweis sowie die Wohnungsgeberbestätigung mit.',
      },
    },
    {
      question: {
        en: 'Is my rental agreement enough for Anmeldung at the Bürgerbüro?',
        de: 'Reicht der Mietvertrag allein für die Anmeldung beim Bürgerbüro aus?',
      },
      answer: {
        en: 'No. A rental agreement (Mietvertrag) alone is generally not sufficient. You need the separate Wohnungsgeberbestätigung signed by your landlord or housing provider.',
        de: 'Nein. Ein Mietvertrag allein reicht in der Regel nicht aus. Du benötigst die gesonderte Wohnungsgeberbestätigung deines Vermieters oder Wohnungsgebers.',
      },
    },
    {
      question: {
        en: 'How can I find a translator?',
        de: 'Wie finde ich einen Übersetzer oder Dolmetscher?',
      },
      answer: {
        en: 'You can search the official German translator and interpreter directory at justiz-uebersetzer.de/Recherche/ for sworn translators and interpreters by language and region.',
        de: 'Im offiziellen deutschen Justiz-Übersetzerverzeichnis unter justiz-uebersetzer.de/Recherche/ kannst du nach Sprache und Region gezielt nach beeidigten Übersetzern und Dolmetschern suchen.',
      },
    },
    {
      question: {
        en: 'What happens if I lose my Meldebescheinigung?',
        de: 'Was tun, wenn die Meldebescheinigung verloren geht?',
      },
      answer: {
        en: 'You can request a replacement copy from the Bürgerbüro in Worms via their official municipal service portal.',
        de: 'Eine Ersatzbescheinigung kann über den Bürgerservice der Stadt Worms neu beantragt werden.',
      },
    },
  ],
  recommendedProductIds: ['translation-interpreting-service', 'admin-organizer'],
};
