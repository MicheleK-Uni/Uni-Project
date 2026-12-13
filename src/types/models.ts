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

export type ProductKind =
  | 'physical_product'
  | 'product_bundle'
  | 'monthly_subscription'
  | 'external_service';

export type BillingFrequency = 'one_time' | 'monthly';

export interface ProductExternalProvider {
  name: string;
  url: string;
  ctaLabel: LocalizedText;
}

export interface StarterProduct {
  id: string;
  title: LocalizedText;
  categoryLabel: LocalizedText;
  priceEur: number;
  billingFrequency: BillingFrequency;
  productKind: ProductKind;
  paymentTypeLabel: LocalizedText;
  illustrativeSeller: LocalizedText;
  summary: LocalizedText;
  relatedGuideId: string;
  badge: LocalizedText;
  imageUrl?: string;
  includedItems?: LocalizedText[];
  targetAudience?: LocalizedText[];
  externalProviders?: ProductExternalProvider[];
  primaryExternalAction?: {
    url: string;
    label: LocalizedText;
  };
  disclaimer?: LocalizedText;
  isAddableToBasket: boolean;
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

export function getProductKindLabel(kind: ProductKind, language: AppLanguage): string {
  switch (kind) {
    case 'physical_product':
      return language === AppLanguage.EN ? 'Physical product' : 'Physisches Produkt';
    case 'product_bundle':
      return language === AppLanguage.EN ? 'Product bundle' : 'Produktpaket';
    case 'monthly_subscription':
      return language === AppLanguage.EN ? 'Monthly subscription' : 'Monatsabonnement';
    case 'external_service':
      return language === AppLanguage.EN ? 'External service' : 'Externer Dienst';
  }
}
