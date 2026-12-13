import { FileText } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { SectionIntroCard } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { LegalConfig, TermsConditionsContent } from '../data/legal';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function TermsPage() {
  const { uiState } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SectionIntroCard
        eyebrow={getLocalizedText(LegalConfig.brandName, lang)}
        title={getLocalizedText(TermsConditionsContent.pageTitle, lang)}
        description={getLocalizedText(TermsConditionsContent.pageSubtitle, lang)}
      />

      <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-5 sm:p-8">
        <div className="flex items-center gap-2.5 border-b border-[#EEF2EC] pb-4 text-[#124C48]">
          <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[#172B29]">
            {getLocalizedText(TermsConditionsContent.pageTitle, lang)}
          </h2>
        </div>

        <ol className="space-y-5">
          {TermsConditionsContent.clauses.map((clause, idx) => (
            <li
              key={clause.number}
              className={idx > 0 ? 'border-t border-[#EEF2EC] pt-5 space-y-2' : 'space-y-2'}
            >
              <h3 className="font-display text-base font-semibold text-[#172B29]">
                {clause.number}. {getLocalizedText(clause.title, lang)}
              </h3>
              <div className="space-y-1.5">
                {clause.paragraphs.map((paragraph) => (
                  <p key={paragraph.en} className="text-sm leading-relaxed text-[#475E5B]">
                    {getLocalizedText(paragraph, lang)}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          to="/legal-notice"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[#124C48] bg-white px-5 py-2.5 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
        >
          {lang === AppLanguage.EN ? 'Open Legal Notice' : 'Impressum öffnen'}
        </Link>
        <button
          type="button"
          onClick={() => navigate('/', { replace: true })}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
        >
          {getLocalizedText(UiCopy.navHome, lang)}
        </button>
      </div>
    </div>
  );
}
