import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  HelpCircle,
  Mail,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { getCentralFaqSections } from '../data/faqs';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function AboutPage() {
  const { uiState } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  const faqSections = useMemo(() => getCentralFaqSections(), []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const section of faqSections) {
      initial[section.id] = section.id === 'housing';
    }
    return initial;
  });
  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleSections = useMemo(() => {
    return faqSections
      .filter((section) => selectedCategoryId === 'all' || section.id === selectedCategoryId)
      .map((section) => {
        if (!normalizedQuery) return section;
        const matchingFaqs = section.faqs.filter((faq) =>
          [faq.question.en, faq.question.de, faq.answer.en, faq.answer.de].some((text) =>
            text.toLowerCase().includes(normalizedQuery),
          ),
        );
        return {
          ...section,
          faqs: matchingFaqs,
        };
      })
      .filter((section) => section.faqs.length > 0);
  }, [faqSections, normalizedQuery, selectedCategoryId]);

  const toggleCategoryAccordion = (id: string) => {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleQuestionAccordion = (key: string) => {
    setOpenQuestions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Support Hero Header */}
      <section className="rounded-3xl bg-[#124C48] p-6 text-white sm:p-8">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#D7F0AC]">
            <HelpCircle className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#D7F0AC]">
              {getLocalizedText(UiCopy.citySubtitle, lang)}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              {lang === AppLanguage.EN ? 'How can we help you?' : 'Wie können wir dir helfen?'}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              {lang === AppLanguage.EN
                ? 'Find answers to your questions or explore our support options.'
                : 'Finde Antworten auf deine Fragen oder entdecke unsere Support-Möglichkeiten.'}
            </p>
          </div>
        </div>
      </section>

      {/* Central FAQ Hub */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#172B29] sm:text-2xl">
            {lang === AppLanguage.EN ? 'Frequently Asked Questions' : 'Häufig gestellte Fragen (FAQ)'}
          </h2>
          <p className="mt-1 text-sm text-[#475E5B]">
            {lang === AppLanguage.EN
              ? 'Search questions across all eight newcomer guides and the shop, or filter by category.'
              : 'Durchsuche Fragen aus allen acht Newcomer-Ratgebern und dem Shop oder filtere nach Kategorie.'}
          </p>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475E5B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === AppLanguage.EN
                ? 'Search FAQs (e.g. Wohnungsgeberbestätigung, VRN, Deutschlandticket, Doctolib, furniture)...'
                : 'FAQs durchsuchen (z. B. Wohnungsgeberbestätigung, VRN, Deutschlandticket, Doctolib, Möbel)...'
            }
            className="w-full rounded-2xl border border-[#D0DDD9] bg-white py-3 pl-10 pr-10 text-sm text-[#172B29] placeholder:text-[#475E5B]/80 focus:border-[#124C48] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#475E5B] hover:bg-[#E7EFEA]"
              aria-label={lang === AppLanguage.EN ? 'Clear FAQ search' : 'FAQ-Suche leeren'}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter FAQ by category">
          <button
            type="button"
            onClick={() => setSelectedCategoryId('all')}
            aria-pressed={selectedCategoryId === 'all'}
            className={`inline-flex min-h-[38px] items-center rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              selectedCategoryId === 'all'
                ? 'bg-[#124C48] text-white'
                : 'border border-[#D0DDD9] bg-white text-[#172B29] hover:border-[#39847B] hover:bg-[#E7EFEA]'
            }`}
          >
            {lang === AppLanguage.EN ? 'All Categories (9)' : 'Alle Kategorien (9)'}
          </button>
          {faqSections.map((section) => {
            const active = selectedCategoryId === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setSelectedCategoryId(section.id)}
                aria-pressed={active}
                className={`inline-flex min-h-[38px] items-center rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#124C48] text-white'
                    : 'border border-[#D0DDD9] bg-white text-[#172B29] hover:border-[#39847B] hover:bg-[#E7EFEA]'
                }`}
              >
                {getLocalizedText(section.title, lang)}
              </button>
            );
          })}
        </div>

        {/* 9 Expandable Category Accordions */}
        {visibleSections.length === 0 ? (
          <div className="rounded-2xl border border-[#D0DDD9] bg-white p-6 text-center space-y-3">
            <p className="text-sm font-semibold text-[#172B29]">
              {lang === AppLanguage.EN
                ? 'No FAQ items matched your search.'
                : 'Keine FAQ-Einträge passen zu deiner Suche.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategoryId('all');
              }}
              className="inline-flex min-h-[40px] items-center rounded-xl border border-[#124C48] px-4 py-1.5 text-xs font-semibold text-[#124C48] hover:bg-[#E7EFEA]"
            >
              {lang === AppLanguage.EN ? 'Reset filters' : 'Filter zurücksetzen'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {visibleSections.map((section, sectionIdx) => {
              const isSectionOpen =
                Boolean(normalizedQuery) ||
                selectedCategoryId !== 'all' ||
                Boolean(openCategories[section.id]);

              return (
                <section
                  key={section.id}
                  className="overflow-hidden rounded-3xl border border-[#D0DDD9] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => toggleCategoryAccordion(section.id)}
                    aria-expanded={isSectionOpen}
                    className="flex w-full items-center justify-between gap-4 bg-[#F7F8F4] px-5 py-4 text-left transition-colors hover:bg-[#E7EFEA]"
                  >
                    <div>
                      <p className="tabular-nums text-xs font-semibold text-[#39847B]">
                        {String(sectionIdx + 1).padStart(2, '0')} · {section.faqs.length}{' '}
                        {lang === AppLanguage.EN
                          ? section.faqs.length === 1
                            ? 'Question'
                            : 'Questions'
                          : section.faqs.length === 1
                            ? 'Frage'
                            : 'Fragen'}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-semibold text-[#172B29] sm:text-lg">
                        {getLocalizedText(section.title, lang)}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#124C48] transition-transform duration-150 ${
                        isSectionOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isSectionOpen && (
                    <div className="space-y-3 border-t border-[#D0DDD9] p-5">
                      <div className="space-y-2.5">
                        {section.faqs.map((faq) => {
                          const qKey = `${section.id}::${faq.question.en}`;
                          const isQuestionOpen =
                            Boolean(normalizedQuery) || Boolean(openQuestions[qKey]);

                          return (
                            <div
                              key={qKey}
                              className="rounded-2xl border border-[#D0DDD9] bg-[#F7F8F4]"
                            >
                              <button
                                type="button"
                                onClick={() => toggleQuestionAccordion(qKey)}
                                aria-expanded={isQuestionOpen}
                                className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-semibold text-[#172B29]"
                              >
                                <span>{getLocalizedText(faq.question, lang)}</span>
                                <ChevronDown
                                  className={`h-4 w-4 shrink-0 text-[#124C48] transition-transform duration-150 ${
                                    isQuestionOpen ? 'rotate-180' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                              {isQuestionOpen && (
                                <div className="border-t border-[#D0DDD9]/70 bg-white px-4 py-3 text-xs leading-relaxed text-[#475E5B] sm:text-sm rounded-b-2xl">
                                  {getLocalizedText(faq.answer, lang)}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Guide & Official Resource Links for Section */}
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EEF2EC]">
                        {section.guideId ? (
                          <button
                            type="button"
                            onClick={() => navigate(`/guide/${section.guideId}`)}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#124C48] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0e3c39]"
                          >
                            <span>
                              {lang === AppLanguage.EN ? 'Open full guide' : 'Zum Ratgeber'}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => navigate('/shop')}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#124C48] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0e3c39]"
                          >
                            <span>{getLocalizedText(UiCopy.viewShopCta, lang)}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </button>
                        )}

                        {section.officialLinks.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#124C48] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA]"
                          >
                            <span>{getLocalizedText(link.label, lang)}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </section>

      {/* Customer Support Contact Details */}
      <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#172B29]">
              WelcomeMate Support
            </h2>
            <p className="mt-1 text-sm text-[#475E5B]">
              {lang === AppLanguage.EN
                ? 'Find answers to your questions or explore our support options.'
                : 'Finde Antworten auf deine Fragen oder entdecke unsere Support-Möglichkeiten.'}
            </p>
          </div>
          <span className="text-xs font-semibold text-[#39847B]">
            {lang === AppLanguage.EN ? 'Example contact details' : 'Beispielhafte Kontaktdaten'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl border border-[#D0DDD9] bg-[#F7F8F4] p-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#475E5B]">
                {lang === AppLanguage.EN ? 'Email' : 'E-Mail'}
              </p>
              <p className="text-sm font-semibold text-[#172B29]">support@welcomemate.example</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#D0DDD9] bg-[#F7F8F4] p-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#475E5B]">
                {lang === AppLanguage.EN ? 'Phone' : 'Telefon'}
              </p>
              <p className="tabular-nums text-sm font-semibold text-[#172B29]">+49 69 90009 123</p>
            </div>
          </div>
        </div>
      </section>

      {/* Discreet Project Disclosure */}
      <section className="rounded-3xl border border-[#D0DDD9] bg-[#E7EFEA] p-6 space-y-2">
        <h2 className="font-display text-base font-semibold text-[#172B29]">
          {lang === AppLanguage.EN ? 'About WelcomeMate Germany' : 'Über WelcomeMate Deutschland'}
        </h2>
        <p className="text-xs leading-relaxed text-[#475E5B] sm:text-sm">
          {lang === AppLanguage.EN
            ? 'WelcomeMate Germany is an independent academic project designed around Worms as a pilot city. It provides newcomer orientation, locally saved checklists and links to external official and commercial portals. No user accounts or sensitive personal data are collected.'
            : 'WelcomeMate Deutschland ist ein unabhängiges akademisches Projekt mit Worms als Pilotstadt. Es bietet Orientierung für Neuankömmlinge, lokal gespeicherte Checklisten sowie Links zu externen Behörden- und Anbieterportalen. Es werden keine Benutzerkonten oder sensiblen Daten erhoben.'}
        </p>
      </section>

      <button
        type="button"
        onClick={() => navigate('/', { replace: true })}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#124C48] bg-white px-5 py-2.5 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
      >
        {getLocalizedText(UiCopy.navHome, lang)}
      </button>
    </div>
  );
}
