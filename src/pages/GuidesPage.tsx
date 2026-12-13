import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search, X } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { GuideCategoryIcon } from '../components/Icons';
import { AcademicNoticeBanner } from '../components/WelcomeMateComponents';
import { getResourceTypeLabel } from '../types/guides';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { guideDetailsById } from '../data/guides';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function GuidesPage() {
  const { uiState } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');

  const normalizedQuery = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return null;

    const categoryMatches = WelcomeMateCatalog.guideCategories.filter((cat) => {
      const detail = guideDetailsById[cat.id];
      const haystacks = [
        cat.title.en,
        cat.title.de,
        cat.shortSummary.en,
        cat.shortSummary.de,
        detail?.introduction.en ?? '',
        detail?.introduction.de ?? '',
        ...(detail?.topics.flatMap((t) => [t.title.en, t.title.de, t.body.en, t.body.de]) ?? []),
        ...(detail?.vocabulary.flatMap((v) => [v.term, v.explanation.en, v.explanation.de]) ?? []),
        ...(detail?.resources.flatMap((r) => [r.name, r.description.en, r.description.de]) ?? []),
      ];
      return haystacks.some((h) => h.toLowerCase().includes(normalizedQuery));
    });

    const topicMatches = WelcomeMateCatalog.guideCategories.flatMap((cat) => {
      const detail = guideDetailsById[cat.id];
      if (!detail) return [];
      return detail.topics
        .filter((t) =>
          [t.title.en, t.title.de, t.body.en, t.body.de].some((s) =>
            s.toLowerCase().includes(normalizedQuery),
          ),
        )
        .map((t) => ({ category: cat, topic: t }));
    });

    const resourceMatches = WelcomeMateCatalog.guideCategories.flatMap((cat) => {
      const detail = guideDetailsById[cat.id];
      if (!detail) return [];
      return detail.resources
        .filter((r) =>
          [r.name, r.description.en, r.description.de].some((s) =>
            s.toLowerCase().includes(normalizedQuery),
          ),
        )
        .map((r) => ({ category: cat, resource: r }));
    });

    const vocabMatches = WelcomeMateCatalog.guideCategories.flatMap((cat) => {
      const detail = guideDetailsById[cat.id];
      if (!detail) return [];
      return detail.vocabulary
        .filter((v) =>
          [v.term, v.explanation.en, v.explanation.de].some((s) =>
            s.toLowerCase().includes(normalizedQuery),
          ),
        )
        .map((v) => ({ category: cat, vocab: v }));
    });

    return { categoryMatches, topicMatches, resourceMatches, vocabMatches };
  }, [normalizedQuery]);

  const categoriesToDisplay = searchResults
    ? searchResults.categoryMatches
    : WelcomeMateCatalog.guideCategories;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold text-[#39847B]">
          {getLocalizedText(UiCopy.prototypeBadge, lang)}
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-[#172B29] sm:text-3xl">
          {lang === AppLanguage.EN
            ? 'Worms Newcomer Information Hub'
            : 'Worms Newcomer-Informationshub'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475E5B] sm:text-base">
          {lang === AppLanguage.EN
            ? 'Explore all eight interactive newcomer guides tailored to arriving, studying, working, and living in Worms, Germany. Each guide includes step-by-step instructions, interactive checklists saved on your device, German vocabulary, and verified external portals.'
            : 'Entdecke alle acht interaktiven Ratgeber für Ankunft, Studium, Arbeit und Alltag in Worms. Jeder Bereich enthält Schritt-für-Schritt-Anleitungen, lokal gespeicherte Checklisten, deutsche Fachbegriffe und externe Portale.'}
        </p>

        {/* Search across categories, topics, vocabulary & resources */}
        <div className="mt-5">
          <label htmlFor="guide-hub-search" className="sr-only">
            {lang === AppLanguage.EN
              ? 'Search guide categories, topics, and resources'
              : 'Ratgeber, Themen und Ressourcen durchsuchen'}
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475E5B]"
              aria-hidden="true"
            />
            <input
              id="guide-hub-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === AppLanguage.EN
                  ? 'Search categories, topics, German terms, or websites (e.g. Anmeldung, WG, Pfand, Sparkasse)...'
                  : 'Suche nach Kategorien, Themen, Begriffen oder Websites (z. B. Anmeldung, WG, Pfand, VRN)...'
              }
              className="w-full rounded-2xl border border-[#D0DDD9] bg-[#F7F8F4] py-3 pl-10 pr-10 text-sm text-[#172B29] placeholder:text-[#475E5B]/80 focus:border-[#124C48] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#475E5B] hover:bg-[#E7EFEA]"
                aria-label={lang === AppLanguage.EN ? 'Clear search' : 'Suche leeren'}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      <AcademicNoticeBanner text={getLocalizedText(UiCopy.externalServiceDisclaimer, lang)} />

      {/* Category Cards Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-[#172B29] sm:text-xl">
            {normalizedQuery
              ? lang === AppLanguage.EN
                ? `Matching Categories (${categoriesToDisplay.length})`
                : `Passende Kategorien (${categoriesToDisplay.length})`
              : getLocalizedText(UiCopy.sectionGuideCategoriesTitle, lang)}
          </h2>
        </div>

        {categoriesToDisplay.length === 0 ? (
          <div className="rounded-2xl border border-[#D0DDD9] bg-white p-6 text-center">
            <p className="text-sm font-semibold text-[#172B29]">
              {lang === AppLanguage.EN
                ? 'No guide categories matched your search.'
                : 'Keine Ratgeber-Kategorie passt zu deiner Suche.'}
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 inline-flex min-h-[40px] items-center rounded-xl border border-[#124C48] px-4 py-1.5 text-xs font-semibold text-[#124C48] hover:bg-[#E7EFEA]"
            >
              {lang === AppLanguage.EN ? 'Show all 8 categories' : 'Alle 8 Kategorien anzeigen'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {categoriesToDisplay.map((category) => {
              const detail = guideDetailsById[category.id];
              const completedCount = detail
                ? detail.checklist.filter((item) =>
                    uiState.completedGuideChecklistIds.includes(item.id),
                  ).length
                : 0;
              const totalChecklist = detail?.checklist.length ?? 0;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => navigate(`/guide/${category.id}`)}
                  className="flex items-start gap-4 rounded-3xl border border-[#D0DDD9] bg-white p-5 text-left transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#39847B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48]"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
                    <GuideCategoryIcon categoryId={category.id} className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="tabular-nums text-xs font-semibold text-[#39847B]">
                      {detail
                        ? `${detail.topics.length} ${lang === AppLanguage.EN ? 'Topics' : 'Themen'} · ${detail.resources.length} ${lang === AppLanguage.EN ? 'Resources' : 'Ressourcen'} · ${completedCount}/${totalChecklist} ${lang === AppLanguage.EN ? 'Checklist' : 'Checkliste'}`
                        : getLocalizedText(category.topicCountLabel, lang)}
                    </p>
                    <h3 className="text-base font-semibold text-[#172B29]">
                      {getLocalizedText(category.title, lang)}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475E5B]">
                      {getLocalizedText(category.shortSummary, lang)}
                    </p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#39847B]" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Direct Topic, Vocabulary & Resource Search Matches */}
      {searchResults && (
        <div className="space-y-6">
          {searchResults.topicMatches.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold text-[#172B29]">
                {lang === AppLanguage.EN
                  ? `Matching Guide Topics (${searchResults.topicMatches.length})`
                  : `Passende Themen (${searchResults.topicMatches.length})`}
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {searchResults.topicMatches.map(({ category, topic }) => (
                  <button
                    key={`${category.id}-${topic.id}`}
                    type="button"
                    onClick={() => navigate(`/guide/${category.id}`)}
                    className="rounded-2xl border border-[#D0DDD9] bg-white p-4 text-left transition-colors hover:border-[#39847B]"
                  >
                    <p className="text-xs font-semibold text-[#39847B]">
                      {getLocalizedText(category.title, lang)}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-[#172B29]">
                      {getLocalizedText(topic.title, lang)}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#475E5B]">
                      {getLocalizedText(topic.body, lang)}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {searchResults.resourceMatches.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold text-[#172B29]">
                {lang === AppLanguage.EN
                  ? `Matching External Resources (${searchResults.resourceMatches.length})`
                  : `Passende externe Ressourcen (${searchResults.resourceMatches.length})`}
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {searchResults.resourceMatches.map(({ category, resource }) => (
                  <div
                    key={`${category.id}-${resource.id}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#D0DDD9] bg-white p-4"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#39847B]">
                        {getLocalizedText(category.title, lang)} ·{' '}
                        {getResourceTypeLabel(resource.type, lang)}
                      </p>
                      <h3 className="mt-0.5 text-sm font-semibold text-[#172B29]">{resource.name}</h3>
                      <p className="mt-0.5 text-xs text-[#475E5B]">
                        {getLocalizedText(resource.description, lang)}
                      </p>
                    </div>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-[#124C48] px-3 py-1.5 text-xs font-semibold text-[#124C48] hover:bg-[#E7EFEA] whitespace-nowrap"
                    >
                      <span>{lang === AppLanguage.EN ? 'Visit' : 'Öffnen'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </section>
          )}

          {searchResults.vocabMatches.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold text-[#172B29]">
                {lang === AppLanguage.EN
                  ? `Matching German Vocabulary (${searchResults.vocabMatches.length})`
                  : `Passende deutsche Begriffe (${searchResults.vocabMatches.length})`}
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {searchResults.vocabMatches.map(({ category, vocab }) => (
                  <button
                    key={`${category.id}-${vocab.term}`}
                    type="button"
                    onClick={() => navigate(`/guide/${category.id}`)}
                    className="rounded-2xl border border-[#D0DDD9] bg-white p-4 text-left transition-colors hover:border-[#39847B]"
                  >
                    <p className="text-xs font-semibold text-[#39847B]">
                      {getLocalizedText(category.title, lang)}
                    </p>
                    <h3 className="mt-1 font-display text-sm font-bold text-[#124C48]">
                      {vocab.term}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#475E5B]">
                      {getLocalizedText(vocab.explanation, lang)}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
