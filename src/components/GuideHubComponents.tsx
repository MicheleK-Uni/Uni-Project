import { useState } from 'react';
import {
  Bike,
  BookOpen,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileCheck2,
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
  Ticket,
  TrainFront,
  Utensils,
  Wifi,
  Zap,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ProductIcon } from './Icons';
import { ResilientImage } from './WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import {
  getResourceTypeLabel,
  type DeutschlandticketSection,
  type DoctolibHighlightSection,
  type EmergencyNumberEntry,
  type GoogleMapsSearchButton,
  type GuideChecklistItem,
  type GuideFaqItem,
  type GuideResource,
  type GuideVocabularyItem,
  type ResourceIconKey,
  type TransportNetworksSection,
} from '../types/guides';
import { AppLanguage, formatEur, getLocalizedText, getProductKindLabel, type LocalizedText } from '../types/models';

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

export function WohnungsgeberHighlightCard({
  highlight,
  language,
}: {
  highlight: {
    title: LocalizedText;
    body: LocalizedText;
    wormsLinkUrl: string;
    wormsLinkLabel: LocalizedText;
  };
  language: AppLanguage;
}) {
  return (
    <section className="rounded-3xl border border-[#39847B]/40 bg-[#EBF7D4] p-6 space-y-3">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#124C48] text-[#D7F0AC]">
          <FileCheck2 className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 space-y-2">
          <h2 className="font-display text-lg font-semibold text-[#172B29] sm:text-xl">
            {getLocalizedText(highlight.title, language)}
          </h2>
          <p className="text-sm leading-relaxed text-[#172B29]">
            {getLocalizedText(highlight.body, language)}
          </p>
          <div className="pt-1">
            <a
              href={highlight.wormsLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#124C48] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0e3c39]"
            >
              <span>{getLocalizedText(highlight.wormsLinkLabel, language)}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TransportNetworksCard({
  section,
  language,
}: {
  section: TransportNetworksSection;
  language: AppLanguage;
}) {
  return (
    <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-5">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-[#124C48]">
          <TrainFront className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[#172B29] sm:text-xl">
            {getLocalizedText(section.title, language)}
          </h2>
        </div>
        <p className="rounded-2xl bg-[#E7EFEA] px-4 py-3 text-sm font-medium text-[#124C48]">
          {getLocalizedText(section.wormsHighlight, language)}
        </p>
        <p className="text-sm leading-relaxed text-[#475E5B]">
          {getLocalizedText(section.interNetworkRule, language)}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {section.networks.map((net) => (
          <article
            key={net.code}
            className={`flex flex-col justify-between rounded-2xl border p-4 ${
              net.isLocalWorms ? 'border-[#124C48] bg-[#F7F8F4]' : 'border-[#D0DDD9] bg-white'
            }`}
          >
            <div>
              <p className="text-xs font-bold text-[#39847B]">
                {net.code}
                {net.isLocalWorms
                  ? language === AppLanguage.EN
                    ? ' · Local network for Worms'
                    : ' · Verbund für Worms'
                  : ''}
              </p>
              <h3 className="mt-1 font-display text-sm font-semibold text-[#172B29]">
                {net.fullName}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#475E5B]">
                {getLocalizedText(net.description, language)}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#EEF2EC]">
              <a
                href={net.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#124C48] px-3 py-1.5 text-xs font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA]"
              >
                <span>{language === AppLanguage.EN ? `Visit ${net.code}` : `${net.code} öffnen`}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="space-y-3 pt-2">
        <h3 className="font-display text-base font-semibold text-[#172B29] sm:text-lg">
          {getLocalizedText(section.ticketTypesTitle, language)}
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {section.ticketTypes.map((ticket) => (
            <div
              key={ticket.id}
              className="rounded-2xl border border-[#D0DDD9] bg-[#F7F8F4] p-4"
            >
              <h4 className="text-sm font-semibold text-[#124C48]">
                {getLocalizedText(ticket.title, language)}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475E5B]">
                {getLocalizedText(ticket.body, language)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DeutschlandticketCard({
  section,
  language,
}: {
  section: DeutschlandticketSection;
  language: AppLanguage;
}) {
  return (
    <section className="rounded-3xl bg-[#124C48] p-6 text-white sm:p-8 space-y-4">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#D7F0AC]">
          <Ticket className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 space-y-2">
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            {getLocalizedText(section.title, language)}
          </h2>
          <p className="text-sm leading-relaxed text-white/90 sm:text-base">
            {getLocalizedText(section.description, language)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-xs font-semibold text-[#D7F0AC]">
            {language === AppLanguage.EN ? 'Until December 31, 2026' : 'Bis 31. Dezember 2026'}
          </p>
          <p className="tabular-nums mt-1 font-display text-lg font-bold text-white">
            {getLocalizedText(section.priceCurrent, language)}
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-xs font-semibold text-[#D7F0AC]">
            {language === AppLanguage.EN ? 'From January 1, 2027' : 'Ab 1. Januar 2027'}
          </p>
          <p className="tabular-nums mt-1 font-display text-lg font-bold text-white">
            {getLocalizedText(section.priceFrom2027, language)}
          </p>
        </div>
      </div>

      <div className="space-y-2 text-xs leading-relaxed text-white/90 sm:text-sm">
        <p>{getLocalizedText(section.validitySummary, language)}</p>
        <p className="text-[#D7F0AC] font-medium">
          {getLocalizedText(section.restrictionSummary, language)}
        </p>
      </div>

      <div className="pt-1">
        <a
          href={section.purchaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#D7F0AC] px-5 py-2.5 text-sm font-bold text-[#172B29] transition-colors hover:bg-[#c8e892]"
        >
          <span>{getLocalizedText(section.ctaLabel, language)}</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function DoctolibHighlightCard({
  section,
  language,
}: {
  section: DoctolibHighlightSection;
  language: AppLanguage;
}) {
  return (
    <section className="rounded-3xl border border-[#39847B]/40 bg-[#E7EFEA] p-6 space-y-4">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#124C48] text-[#D7F0AC]">
          <CalendarCheck className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 space-y-2">
          <h2 className="font-display text-lg font-semibold text-[#172B29] sm:text-xl">
            {section.name}
          </h2>
          <p className="text-sm leading-relaxed text-[#172B29]">
            {getLocalizedText(section.description, language)}
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {section.searchTopics.map((item) => (
          <li key={item.en} className="flex items-center gap-2 text-xs font-medium text-[#172B29] sm:text-sm">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#124C48]" aria-hidden="true" />
            <span>{getLocalizedText(item, language)}</span>
          </li>
        ))}
      </ul>

      <p className="text-xs leading-relaxed text-[#475E5B] sm:text-sm">
        {getLocalizedText(section.filterDetails, language)}
      </p>

      <div>
        <a
          href={section.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39]"
        >
          <span>{getLocalizedText(section.ctaLabel, language)}</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function GuideResourceCard({
  resource,
  language,
}: {
  resource: GuideResource;
  language: AppLanguage;
}) {
  const typeLabel = getResourceTypeLabel(resource.type, language);
  const buttonText = resource.ctaLabel
    ? getLocalizedText(resource.ctaLabel, language)
    : language === AppLanguage.EN
      ? 'Visit website'
      : 'Website öffnen';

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
          className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-[#124C48] bg-white px-3 py-2 text-center text-xs font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48]"
        >
          <span>{buttonText}</span>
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
            ? 'External Google Maps Directions'
            : 'Externe Google-Maps-Routenplanung'}
        </p>
        <h2 className="mt-1 font-display text-lg font-semibold text-[#172B29] sm:text-xl">
          {language === AppLanguage.EN ? 'Worms Journey Planner' : 'Worms Routenplaner'}
        </h2>
        <p className="mt-1 text-sm text-[#475E5B]">
          {language === AppLanguage.EN
            ? 'Enter a starting point and destination in Worms, choose your travel mode and open external directions in Google Maps.'
            : 'Gib Start und Ziel in Worms ein, wähle die Fortbewegungsart und öffne die Route direkt in Google Maps.'}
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
            ? 'Important Emergency and Medical Numbers'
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
          ? 'Find Local Places in Worms'
          : 'Orte in Worms finden'}
      </h2>
      <p className="text-sm text-[#475E5B]">
        {language === AppLanguage.EN
          ? 'Open pre-filled Google Maps searches directly in a new tab.'
          : 'Öffne vorbereitete Google-Maps-Kartensuchen direkt in einem neuen Tab.'}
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
            ? 'Key terms you will see on forms, contracts and signs in Germany.'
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
              ? 'WelcomeMate Shop · Starter Packages and Services'
              : 'WelcomeMate Shop · Starter-Pakete und Services'}
          </p>
          <h2 className="mt-1 font-display text-lg font-semibold text-[#172B29] sm:text-xl">
            {language === AppLanguage.EN
              ? 'Relevant Items and Services for This Topic'
              : 'Passende Artikel und Services zu diesem Thema'}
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
          const externalAction =
            product.primaryExternalAction ??
            (product.externalProviders && product.externalProviders.length > 0
              ? {
                  url: product.externalProviders[0].url,
                  label: product.externalProviders[0].ctaLabel,
                }
              : null);

          return (
            <article
              key={product.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D0DDD9] bg-white"
            >
              <div>
                {product.imageUrl && (
                  <div className="h-36 w-full overflow-hidden border-b border-[#EEF2EC] bg-[#EEF2EC]">
                    <ResilientImage
                      src={product.imageUrl}
                      alt={getLocalizedText(product.title, language)}
                      className="h-full w-full object-cover"
                      fallbackTitle={getLocalizedText(product.title, language)}
                    />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-center gap-3">
                    {!product.imageUrl && (
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2EC] text-[#124C48]">
                        <ProductIcon productId={product.id} className="h-5 w-5" />
                      </span>
                    )}
                    <p className="text-xs font-semibold text-[#39847B]">
                      {getProductKindLabel(product.productKind, language)} ·{' '}
                      {getLocalizedText(product.paymentTypeLabel, language)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="mt-2.5 text-left text-sm font-semibold text-[#172B29] hover:text-[#124C48]"
                  >
                    {getLocalizedText(product.title, language)}
                  </button>
                  <p className="mt-1 text-xs text-[#475E5B]">
                    {getLocalizedText(product.summary, language)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EEF2EC] px-4 py-3">
                <span className="tabular-nums text-sm font-bold text-[#124C48]">
                  {formatEur(product.priceEur)}
                  {product.billingFrequency === 'monthly'
                    ? language === AppLanguage.EN
                      ? ' / mo'
                      : ' / Monat'
                    : ''}
                </span>
                {product.isAddableToBasket ? (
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
                ) : (
                  externalAction && (
                    <a
                      href={externalAction.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#124C48] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0e3c39]"
                    >
                      <span>{getLocalizedText(externalAction.label, language)}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
