import { useNavigate } from 'react-router-dom';
import { ResilientImage, TemporaryMilestoneCard } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function ExploreWormsPage() {
  const { uiState } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <section className="overflow-hidden rounded-3xl border border-[#D0DDD9] bg-white">
        <div className="h-52 w-full sm:h-64">
          <ResilientImage
            src="/images/img_worms_city.jpg"
            alt="Pilot City Worms illustration"
            className="h-full w-full object-cover"
            fallbackTitle="Pilot City: Worms, Germany"
          />
        </div>
        <div className="p-6">
          <p className="text-xs font-semibold text-[#39847B]">
            {getLocalizedText(UiCopy.prototypeBadge, lang)}
          </p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-[#172B29] sm:text-3xl">
            {getLocalizedText(UiCopy.sectionWormsSpotlightTitle, lang)}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#475E5B] sm:text-base">
            {getLocalizedText(UiCopy.sectionWormsSpotlightBody, lang)}
          </p>
        </div>
      </section>

      <TemporaryMilestoneCard
        language={lang}
        title={
          lang === AppLanguage.EN
            ? 'Explore Worms (Temporary Prototype Page)'
            : 'Worms entdecken (Vorläufige Prototyp-Seite)'
        }
        plannedDescription={
          lang === AppLanguage.EN
            ? 'Planned modules for this page include neighborhood orientation, campus context, and clearly labeled external links to official city portals. No invented business hours, partnerships, or reviews are displayed.'
            : 'Geplante Module umfassen Stadtteil-Orientierung, Campus-Kontext und klar markierte externe Links zu offiziellen Stadtportalen. Es werden keine erfundenen Öffnungszeiten, Partnerschaften oder Bewertungen angezeigt.'
        }
        extraNotice={getLocalizedText(UiCopy.externalServiceDisclaimer, lang)}
      />

      <button
        type="button"
        onClick={() => navigate('/guides')}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#124C48] px-5 py-2.5 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
      >
        {getLocalizedText(UiCopy.viewAllGuides, lang)}
      </button>
    </div>
  );
}
