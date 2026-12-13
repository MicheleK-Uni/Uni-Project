import { useState } from 'react';
import {
  Bike,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  ExternalLink,
  Footprints,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  MapPin,
  PhoneCall,
  Recycle,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Store,
  TrainFront,
  Utensils,
  Wifi,
  Zap,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ProductIcon } from './Icons';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import {
  getResourceTypeLabel,
  type EmergencyNumberEntry,
  type GoogleMapsSearchButton,
  type GuideChecklistItem,
  type GuideFaqItem,
  type GuideResource,
  type GuideVocabularyItem,
  type ResourceIconKey,
} from '../types/guides';
import { AppLanguage, formatEur, getLocalizedText } from '../types/models';

function ResourceIcon({ icon, className = 'h-5 w-5' }: { icon: ResourceIconKey; className?: string }) {
  switch (icon) {
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'train':
      return <TrainFront className={className} aria-hidden="true" />;
    case 'map':
      return <MapPin className={className} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'wifi':
      return <Wifi className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'shopping':
      return <Store className={className} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'recycle':
      return <Recycle className={className} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={className} aria-hidden="true" />;
    case 'globe':
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}

export function GuideResourceCard({
  resource,
  language,
}: {
  resource: GuideResource;
  language: AppLanguage;
}) {
  const typeLabel = getResourceTypeLabel(resource.type, language);

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#D0DDD9] bg-white p-4 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#39847B]">
      <div>
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
            <ResourceIcon icon={resource.icon} className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#39847B]">{typeLabel}</p>
            <h3 className="mt-0.5 text-sm font-semibold text-[#172B29] sm:text-base">
              {resource.name}
            </h3>
          </div>
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-[#475E5B] sm:text-sm">
          {getLocalizedText(resource.description, language)}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#EEF2EC]">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-[#124C48] bg-white px-4 py-2 text-xs font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48] whitespace-nowrap"
        >
          <span>{language === AppLanguage.EN ? 'Visit website' : 'Website öffnen'}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function GuideChecklistSection({
  title,
  items,
  language,
}: {
  title: string;
  items: GuideChecklistItem[];
  language: AppLanguage;
}) {
  const { uiState, toggleGuideChecklistItem } = useWelcomeMate();
  const completedCount = items.filter((item) =>
    uiState.completedGuideChecklistIds.includes(item.id),
  ).length;
  const percent = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-[#172B29] sm:text-xl">{title}</h2>
        <span className="tabular-nums text-sm font-semibold text-[#124C48]">
          {completedCount} / {items.length}{' '}
          {language === AppLanguage.EN ? 'completed' : 'erledigt'}
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEF2EC]">
        <div
          className="h-full rounded-full bg-[#124C48] transition-all duration-200"
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={completedCount}
          aria-valuemin={0}
          aria-valuemax={items.length}
        />
      </div>

      <div className="space-y-2.5">
        {items.map((item) => {
          const checked = uiState.completedGuideChecklistIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleGuideChecklistItem(item.id)}
              role="checkbox"
              aria-checked={checked}
              className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48] ${
                checked
                  ? 'border-[#39847B] bg-[#EEF2EC]'
                  : 'border-[#D0DDD9] bg-[#F7F8F4] hover:border-[#39847B]'
              }`}
            >
              <span
                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  checked
                    ? 'border-[#124C48] bg-[#124C48] text-white'
                    : 'border-[#475E5B] bg-white'
                }`}
              >
                {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
              <span
                className={`text-sm leading-relaxed ${
                  checked ? 'text-[#475E5B] line-through' : 'text-[#172B29]'
                }`}
              >
                {getLocalizedText(item.text, language)}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

const QUICK_DESTINATIONS = [
  { label: { en: 'Worms Hauptbahnhof', de: 'Worms Hauptbahnhof' }, value: 'Worms Hauptbahnhof, Worms, Germany' },
  { label: { en: 'Hochschule Worms', de: 'Hochschule Worms' }, value: 'Hochschule Worms, Erenburgerstraße 19, Worms' },
  { label: { en: 'Worms city center', de: 'Wormser Innenstadt' }, value: 'Obermarkt, Worms, Germany' },
  { label: { en: 'University library', de: 'Hochschulbibliothek' }, value: 'Hochschulbibliothek Worms, Erenburgerstraße 19, Worms' },
  { label: { en: 'University canteen', de: 'Mensa Worms' }, value: 'Mensa Hochschule Worms, Erenburgerstraße, Worms' },
];

export function WormsJourneyPlanner({ language }: { language: AppLanguage }) {
  const [origin, setOrigin] = useState('Worms Hauptbahnhof, Worms, Germany');
  const [destination, setDestination] = useState('Hochschule Worms, Erenburgerstraße 19, Worms');
  const [travelMode, setTravelMode] = useState<'walking' | 'bicycling' | 'transit'>('transit');

  const trimmedOrigin = origin.trim() || 'Worms, Germany';
  const trimmedDestination = destination.trim() || 'Hochschule Worms, Worms, Germany';

  const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    trimmedOrigin,
  )}&destination=${encodeURIComponent(trimmedDestination)}&travelmode=${travelMode}`;

  const modes: { id: 'walking' | 'bicycling' | 'transit'; label: string; icon: typeof Footprints }[] = [
    {
      id: 'walking',
      label: language === AppLanguage.EN ? 'Walking' : 'Zu Fuß',
      icon: Footprints,
    },
    {
      id: 'bicycling',
      label: language === AppLanguage.EN ? 'Cycling' : 'Fahrrad',
      icon: Bike,
    },
    {
      id: 'transit',
      label: language === AppLanguage.EN ? 'Public transport' : 'ÖPNV',
      icon: TrainFront,
    },
  ];

  return (
    <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-5">
      <div>
        <p className="text-xs font-semibold text-[#39847B]">
          {language === AppLanguage.EN
            ? 'External Google Maps Directions · No API Key Required'
            : 'Externer Google-Maps-Routenplaner · Ohne API-Key'}
        </p>
        <h2 className="mt-1 font-display text-lg font-semibold text-[#172B29] sm:text-xl">
          {language === AppLanguage.EN ? 'Worms Journey Planner' : 'Worms Routenplaner'}
        </h2>
        <p className="mt-1 text-sm text-[#475E5B]">
          {language === AppLanguage.EN
            ? 'Enter a starting point and destination in Worms, choose your travel mode, and open external directions in Google Maps. No travel times or ticket prices are simulated.'
            : 'Gib Start und Ziel in Worms ein, wähle die Fortbewegungsart und öffne die Route extern in Google Maps. Es werden keine Fahrzeiten oder Preise erfunden.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="planner-origin" className="block text-xs font-semibold text-[#172B29]">
            {language === AppLanguage.EN ? 'Starting location' : 'Startpunkt'}
          </label>
          <input
            id="planner-origin"
            type="text"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            placeholder={language === AppLanguage.EN ? 'e.g. Worms Hauptbahnhof' : 'z. B. Worms Hauptbahnhof'}
            className="mt-1.5 w-full rounded-xl border border-[#D0DDD9] bg-[#F7F8F4] px-3.5 py-2.5 text-sm text-[#172B29] focus:border-[#124C48] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="planner-destination" className="block text-xs font-semibold text-[#172B29]">
            {language === AppLanguage.EN ? 'Destination' : 'Ziel'}
          </label>
          <input
            id="planner-destination"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder={language === AppLanguage.EN ? 'e.g. Hochschule Worms' : 'z. B. Hochschule Worms'}
            className="mt-1.5 w-full rounded-xl border border-[#D0DDD9] bg-[#F7F8F4] px-3.5 py-2.5 text-sm text-[#172B29] focus:border-[#124C48] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#475E5B]">
          {language === AppLanguage.EN ? 'Quick destinations in Worms' : 'Schnellziele in Worms'}
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_DESTINATIONS.map((dest) => {
            const active = destination === dest.value;
            return (
              <button
                key={dest.value}
                type="button"
                onClick={() => setDestination(dest.value)}
                className={`inline-flex min-h-[36px] items-center rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#124C48] text-white'
                    : 'border border-[#D0DDD9] bg-[#F7F8F4] text-[#172B29] hover:border-[#39847B] hover:bg-[#E7EFEA]'
                }`}
              >
                {getLocalizedText(dest.label, language)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#475E5B]">
          {language === AppLanguage.EN ? 'Travel mode' : 'Fortbewegungsart'}
        </p>
        <div className="grid grid-cols-3 gap-2">
          {modes.map((mode) => {
            const Icon = mode.icon;
            const active = travelMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setTravelMode(mode.id)}
                aria-pressed={active}
                className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'border-2 border-[#124C48] bg-[#D7F0AC] text-[#172B29]'
                    : 'border border-[#D0DDD9] bg-white text-[#475E5B] hover:border-[#39847B] hover:text-[#172B29]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48] whitespace-nowrap"
      >
        <span>
          {language === AppLanguage.EN
            ? 'Open Directions in Google Maps'
            : 'Route in Google Maps öffnen'}
        </span>
        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>
    </section>
  );
}

export function GuideEmergencySection({
  numbers,
  language,
}: {
  numbers: EmergencyNumberEntry[];
  language: AppLanguage;
}) {
  return (
    <section className="rounded-3xl border border-[#D0DDD9] bg-[#FCEEEE] p-6 space-y-4">
      <div className="flex items-center gap-2.5 text-[#B3261E]">
        <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
        <h2 className="font-display text-lg font-semibold sm:text-xl">
          {language === AppLanguage.EN
            ? 'Important Emergency & Medical Numbers'
            : 'Wichtige Notruf- und Bereitschaftsnummern'}
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {numbers.map((entry) => (
          <div key={entry.number} className="rounded-2xl border border-[#B3261E]/25 bg-white p-4">
            <p className="tabular-nums font-display text-2xl font-bold text-[#B3261E]">
              {entry.number}
            </p>
            <h3 className="mt-1 text-sm font-semibold text-[#172B29]">
              {getLocalizedText(entry.label, language)}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475E5B]">
              {getLocalizedText(entry.description, language)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GuideMapsSearchSection({
  searches,
  language,
}: {
  searches: GoogleMapsSearchButton[];
  language: AppLanguage;
}) {
  return (
    <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-3">
      <h2 className="font-display text-lg font-semibold text-[#172B29] sm:text-xl">
        {language === AppLanguage.EN
          ? 'Find Local Places in Worms (External Google Maps Search)'
          : 'Orte in Worms finden (Externe Google-Maps-Suche)'}
      </h2>
      <p className="text-sm text-[#475E5B]">
        {language === AppLanguage.EN
          ? 'Open pre-filled map searches directly in a new tab without any API key or invented ratings.'
          : 'Öffne vorbereitete Kartensuchen direkt in einem neuen Tab – ohne API-Key oder erfundene Bewertungen.'}
      </p>
      <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-3">
        {searches.map((item) => {
          const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.query)}`;
          return (
            <a
              key={item.id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-[#124C48] bg-[#F7F8F4] px-4 py-2.5 text-xs font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48]"
            >
              <span className="flex items-center gap-2 min-w-0">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{getLocalizedText(item.label, language)}</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </section>
  );
}

export function GuideVocabularySection({
  vocabulary,
  language,
}: {
  vocabulary: GuideVocabularyItem[];
  language: AppLanguage;
}) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="font-display text-lg font-semibold text-[#172B29] sm:text-xl">
          {language === AppLanguage.EN
            ? 'Important German Vocabulary'
            : 'Wichtige deutsche Begriffe erklärt'}
        </h2>
        <p className="mt-1 text-sm text-[#475E5B]">
          {language === AppLanguage.EN
            ? 'Key terms you will see on forms, contracts, and signs in Germany.'
            : 'Zentrale Begriffe für Formulare, Verträge und Schilder im Alltag.'}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {vocabulary.map((item) => (
          <div
            key={item.term}
            className="rounded-2xl border border-[#D0DDD9] bg-white p-4"
          >
            <h3 className="font-display text-base font-bold text-[#124C48]">{item.term}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475E5B] sm:text-sm">
              {getLocalizedText(item.explanation, language)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GuideFaqSection({
  faqs,
  language,
}: {
  faqs: GuideFaqItem[];
  language: AppLanguage;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="space-y-3">
      <h2 className="font-display text-lg font-semibold text-[#172B29] sm:text-xl">
        {language === AppLanguage.EN ? 'Frequently Asked Questions' : 'Häufige Fragen (FAQ)'}
      </h2>
      <div className="space-y-2.5">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.question.en} className="rounded-2xl border border-[#D0DDD9] bg-white">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-semibold text-[#172B29] sm:text-base"
              >
                <span>{getLocalizedText(faq.question, language)}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#124C48] transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#EEF2EC] px-4 py-3 text-xs leading-relaxed text-[#475E5B] sm:text-sm">
                  {getLocalizedText(faq.answer, language)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function GuideRecommendedProducts({
  productIds,
  language,
}: {
  productIds: string[];
  language: AppLanguage;
}) {
  const { uiState, addToBasket } = useWelcomeMate();
  const navigate = useNavigate();

  const products = WelcomeMateCatalog.starterProducts.filter((p) => productIds.includes(p.id));
  if (products.length === 0) return null;

  return (
    <section className="rounded-3xl border border-[#D0DDD9] bg-[#E7EFEA] p-6 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-[#39847B]">
            {language === AppLanguage.EN
              ? 'Illustrative Starter Shop · No Real Transactions'
              : 'Illustrativer Starter-Shop · Keine echten Käufe'}
          </p>
          <h2 className="mt-1 font-display text-lg font-semibold text-[#172B29] sm:text-xl">
            {language === AppLanguage.EN
              ? 'Relevant Starter Items from WelcomeMate Shop'
              : 'Passende Starter-Artikel aus dem WelcomeMate-Shop'}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#124C48] hover:underline whitespace-nowrap"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{getLocalizedText(UiCopy.viewShopCta, language)}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const qty = uiState.basketQuantities[product.id] ?? 0;
          return (
            <article
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-[#D0DDD9] bg-white p-4"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2EC] text-[#124C48]">
                    <ProductIcon productId={product.id} className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold text-[#39847B]">
                    {getLocalizedText(product.badge, language)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="mt-3 text-left text-sm font-semibold text-[#172B29] hover:text-[#124C48]"
                >
                  {getLocalizedText(product.title, language)}
                </button>
                <p className="mt-1 text-xs text-[#475E5B]">
                  {getLocalizedText(product.summary, language)}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-[#EEF2EC]">
                <span className="tabular-nums text-sm font-bold text-[#124C48]">
                  {formatEur(product.priceEur)}
                </span>
                <button
                  type="button"
                  onClick={() => addToBasket(product.id)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#124C48] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
                >
                  <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {qty > 0
                      ? `${getLocalizedText(UiCopy.addedToBasketCta, language)} (${qty})`
                      : getLocalizedText(UiCopy.addToBasketCta, language)}
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
