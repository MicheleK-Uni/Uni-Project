export enum AppLanguage {
  EN = 'en',
  DE = 'de',
}

export interface LocalizedText {
  en: string;
  de: string;
}

export function getLocalizedText(text: LocalizedText, language: AppLanguage): string {
  return language === AppLanguage.DE ? text.de : text.en;
}

export enum PersonaId {
  STUDENTS = 'students',
  PROFESSIONALS = 'professionals',
  FAMILIES = 'families',
  RECENT_RESIDENTS = 'recent_residents',
}

export interface PersonaProfile {
  id: PersonaId;
  title: LocalizedText;
  subtitle: LocalizedText;
  focusTag: LocalizedText;
}

export interface GuideCategory {
  id: string;
  title: LocalizedText;
  shortSummary: LocalizedText;
  topicCountLabel: LocalizedText;
}

export interface StarterProduct {
  id: string;
  title: LocalizedText;
  categoryLabel: LocalizedText;
  priceEur: number;
  illustrativeSeller: LocalizedText;
  summary: LocalizedText;
  relatedGuideId: string;
  badge: LocalizedText;
}

export interface JourneyChecklistPreviewItem {
  id: string;
  title: LocalizedText;
  phaseLabel: LocalizedText;
  linkedGuideId: string;
}

export interface WelcomeMateUiState {
  language: AppLanguage;
  selectedPersona: PersonaId | null;
  basketQuantities: Record<string, number>;
  favoriteProductIds: string[];
  completedChecklistIds: string[];
  completedGuideChecklistIds: string[];
  lastSimulatedOrderRef: string | null;
}

export function formatEur(amount: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
