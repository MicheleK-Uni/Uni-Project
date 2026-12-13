import { AppLanguage, type LocalizedText } from './models';

export type ResourceType =
  | 'official_government'
  | 'university_service'
  | 'commercial_provider'
  | 'local_service';

export function getResourceTypeLabel(type: ResourceType, language: AppLanguage): string {
  switch (type) {
    case 'official_government':
      return language === AppLanguage.EN
        ? 'Official government source'
        : 'Offizielle Behörden- oder Bundesquelle';
    case 'university_service':
      return language === AppLanguage.EN ? 'University service' : 'Hochschulservice';
    case 'local_service':
      return language === AppLanguage.EN ? 'Local service · Worms' : 'Lokaler Dienst · Worms';
    case 'commercial_provider':
      return language === AppLanguage.EN ? 'Commercial provider' : 'Kommerzieller Anbieter';
  }
}

export type ResourceIconKey =
  | 'building'
  | 'landmark'
  | 'graduation'
  | 'train'
  | 'map'
  | 'heart'
  | 'wifi'
  | 'zap'
  | 'shopping'
  | 'briefcase'
  | 'book'
  | 'shield'
  | 'globe'
  | 'recycle'
  | 'utensils';

export interface GuideResource {
  id: string;
  name: string;
  url: string;
  description: LocalizedText;
  type: ResourceType;
  icon: ResourceIconKey;
  ctaLabel?: LocalizedText;
}

export interface GuideTopicExplanation {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
}

export interface GuideStep {
  title: LocalizedText;
  description: LocalizedText;
}

export interface GuideChecklistItem {
  id: string;
  text: LocalizedText;
}

export interface GuideVocabularyItem {
  term: string;
  explanation: LocalizedText;
}

export interface GuideFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface GoogleMapsSearchButton {
  id: string;
  label: LocalizedText;
  query: string;
}

export interface EmergencyNumberEntry {
  number: string;
  label: LocalizedText;
  description: LocalizedText;
}

export interface TransportNetworkEntry {
  code: string;
  fullName: string;
  url: string;
  description: LocalizedText;
  isLocalWorms?: boolean;
}

export interface TransportNetworksSection {
  title: LocalizedText;
  wormsHighlight: LocalizedText;
  interNetworkRule: LocalizedText;
  networks: TransportNetworkEntry[];
  ticketTypesTitle: LocalizedText;
  ticketTypes: GuideTopicExplanation[];
}

export interface DeutschlandticketSection {
  title: LocalizedText;
  description: LocalizedText;
  validitySummary: LocalizedText;
  restrictionSummary: LocalizedText;
  priceCurrent: LocalizedText;
  priceFrom2027: LocalizedText;
  purchaseUrl: string;
  ctaLabel: LocalizedText;
}

export interface DoctolibHighlightSection {
  name: string;
  url: string;
  description: LocalizedText;
  ctaLabel: LocalizedText;
  searchTopics: LocalizedText[];
  filterDetails: LocalizedText;
}

export interface GuideCategoryDetail {
  id: string;
  introduction: LocalizedText;
  wohnungsgeberHighlight?: {
    title: LocalizedText;
    body: LocalizedText;
    wormsLinkUrl: string;
    wormsLinkLabel: LocalizedText;
  };
  transportNetworksSection?: TransportNetworksSection;
  deutschlandticketSection?: DeutschlandticketSection;
  doctolibHighlight?: DoctolibHighlightSection;
  topics: GuideTopicExplanation[];
  steps: GuideStep[];
  checklistTitle: LocalizedText;
  checklist: GuideChecklistItem[];
  resources: GuideResource[];
  practicalTips: LocalizedText[];
  vocabulary: GuideVocabularyItem[];
  wormsLocalInfo: {
    title: LocalizedText;
    summary: LocalizedText;
    highlights: LocalizedText[];
  };
  mapsSearches?: GoogleMapsSearchButton[];
  hasJourneyPlanner?: boolean;
  emergencyNumbers?: EmergencyNumberEntry[];
  faqs: GuideFaqItem[];
  recommendedProductIds: string[];
}
