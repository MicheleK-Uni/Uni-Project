import { ArrowLeft, CheckCircle2, Lightbulb, MapPin } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  DeutschlandticketCard,
  DoctolibHighlightCard,
  GuideChecklistSection,
  GuideEmergencySection,
  GuideFaqSection,
  GuideMapsSearchSection,
  GuideRecommendedProducts,
  GuideResourceCard,
  GuideVocabularySection,
  TransportNetworksCard,
  WohnungsgeberHighlightCard,
  WormsJourneyPlanner,
} from '../components/GuideHubComponents';
import { GuideCategoryIcon } from '../components/Icons';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { guideDetailsById } from '../data/guides';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function GuideDetailPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { uiState } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  const category =
    WelcomeMateCatalog.guideCategories.find((c) => c.id === categoryId) ??
    WelcomeMateCatalog.guideCategories[0];

  const detail = guideDetailsById[category.id] ?? guideDetailsById.housing;

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Top Return Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate('/guides')}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#D0DDD9] bg-white px-4 py-2 text-xs font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>
            {lang === AppLanguage.EN ? 'Return to Guide Overview' : 'Zurück zur Ratgeber-Übersicht'}
          </span>
        </button>

        <p className="text-xs font-semibold text-[#39847B]">
          {getLocalizedText(UiCopy.citySubtitle, lang)}
        </p>
      </div>

      {/* Category Hero Header */}
      <section className="rounded-3xl bg-[#124C48] p-6 text-white sm:p-8">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#D7F0AC]">
            <GuideCategoryIcon categoryId={category.id} className="h-6 w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#D7F0AC]">
              {lang === AppLanguage.EN ? 'Newcomer Guide · Worms, Germany' : 'Newcomer-Ratgeber · Worms'}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              {getLocalizedText(category.title, lang)}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/90 sm:text-base">
              {getLocalizedText(detail.introduction, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Wohnungsgeberbestätigung Highlight (Housing & Documents) */}
      {detail.wohnungsgeberHighlight && (
        <WohnungsgeberHighlightCard highlight={detail.wohnungsgeberHighlight} language={lang} />
      )}

      {/* Doctolib Highlight (Health) */}
      {detail.doctolibHighlight && (
        <DoctolibHighlightCard section={detail.doctolibHighlight} language={lang} />
      )}

      {/* Emergency Numbers (Health Category) */}
      {detail.emergencyNumbers && detail.emergencyNumbers.length > 0 && (
        <GuideEmergencySection numbers={detail.emergencyNumbers} language={lang} />
      )}

      {/* Transport Networks & Ticket Types (Transport Category) */}
      {detail.transportNetworksSection && (
        <TransportNetworksCard section={detail.transportNetworksSection} language={lang} />
      )}

      {/* Deutschlandticket Highlight (Transport Category) */}
      {detail.deutschlandticketSection && (
        <DeutschlandticketCard section={detail.deutschlandticketSection} language={lang} />
      )}

      {/* Worms Journey Planner (Transport Category) */}
      {detail.hasJourneyPlanner && <WormsJourneyPlanner language={lang} />}

      {/* Key Topics Explained */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#172B29] sm:text-2xl">
          {lang === AppLanguage.EN ? 'Essential Topics Explained' : 'Wichtige Themen im Detail'}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {detail.topics.map((topic) => (
            <article
              key={topic.id}
              className="rounded-2xl border border-[#D0DDD9] bg-white p-5"
            >
              <h3 className="font-display text-base font-semibold text-[#124C48] sm:text-lg">
                {getLocalizedText(topic.title, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475E5B]">
                {getLocalizedText(topic.body, lang)}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Step-by-Step Instructions */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#172B29] sm:text-2xl">
          {lang === AppLanguage.EN ? 'Step-by-Step Guide' : 'Schritt-für-Schritt-Anleitung'}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {detail.steps.map((step, index) => (
            <div
              key={step.title.en}
              className="rounded-2xl border border-[#D0DDD9] bg-white p-5"
            >
              <p className="tabular-nums text-xs font-bold text-[#39847B]">
                {String(index + 1).padStart(2, '0')}.
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-[#172B29]">
                {getLocalizedText(step.title, lang)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475E5B]">
                {getLocalizedText(step.description, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Checklist */}
      <GuideChecklistSection
        title={getLocalizedText(detail.checklistTitle, lang)}
        items={detail.checklist}
        language={lang}
      />

      {/* Clickable External Resource Cards */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#172B29] sm:text-2xl">
            {lang === AppLanguage.EN
              ? 'Useful Websites and Official Portals'
              : 'Nützliche Websites und offizielle Portale'}
          </h2>
          <p className="mt-1 text-sm text-[#475E5B]">
            {lang === AppLanguage.EN
              ? 'Resources are labeled as official government sources, university services, local Worms services or commercial providers. All links open in a new tab.'
              : 'Alle Quellen sind klar nach Behörden, Hochschulservices, lokalen Diensten und kommerziellen Anbietern unterschieden und öffnen in einem neuen Tab.'}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {detail.resources.map((resource) => (
            <GuideResourceCard key={resource.id} resource={resource} language={lang} />
          ))}
        </div>
      </section>

      {/* Google Maps Local Search Buttons (if configured for category) */}
      {detail.mapsSearches && detail.mapsSearches.length > 0 && (
        <GuideMapsSearchSection searches={detail.mapsSearches} language={lang} />
      )}

      {/* Worms Local Context + Practical Tips */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-3xl border border-[#D0DDD9] bg-[#E7EFEA] p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#124C48]">
            <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold sm:text-xl">
              {getLocalizedText(detail.wormsLocalInfo.title, lang)}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#172B29]">
            {getLocalizedText(detail.wormsLocalInfo.summary, lang)}
          </p>
          <ul className="space-y-2 pt-1">
            {detail.wormsLocalInfo.highlights.map((item) => (
              <li key={item.en} className="flex items-start gap-2 text-xs leading-relaxed text-[#172B29] sm:text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#124C48]" aria-hidden="true" />
                <span>{getLocalizedText(item, lang)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#124C48]">
            <Lightbulb className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold sm:text-xl">
              {lang === AppLanguage.EN
                ? 'Practical Tips for International Newcomers'
                : 'Praxistipps für internationale Neuankömmlinge'}
            </h2>
          </div>
          <ul className="space-y-2.5 pt-1">
            {detail.practicalTips.map((tip) => (
              <li key={tip.en} className="flex items-start gap-2 text-xs leading-relaxed text-[#475E5B] sm:text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#39847B]" aria-hidden="true" />
                <span>{getLocalizedText(tip, lang)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* German Vocabulary Explained */}
      <GuideVocabularySection vocabulary={detail.vocabulary} language={lang} />

      {/* Relevant Starter Products & Services from WelcomeMate Shop */}
      <GuideRecommendedProducts productIds={detail.recommendedProductIds} language={lang} />

      {/* Category-Specific FAQs */}
      <GuideFaqSection faqs={detail.faqs} language={lang} />

      {/* Bottom Navigation Actions */}
      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button
          type="button"
          onClick={() => navigate('/guides')}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#124C48] bg-white px-5 py-2.5 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>
            {lang === AppLanguage.EN ? 'Return to Guide Overview' : 'Zurück zur Ratgeber-Übersicht'}
          </span>
        </button>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
        >
          {getLocalizedText(UiCopy.heroShopStarterCta, lang)}
        </button>
      </div>
    </div>
  );
}
