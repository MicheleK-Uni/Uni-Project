import { Building2, ExternalLink, GraduationCap, Mail, MapPin, Scale, UserCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { SectionIntroCard } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { LegalConfig, LegalNoticeContent } from '../data/legal';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function LegalNoticePage() {
  const { uiState } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  const locationLines = LegalConfig.projectLocation[lang];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SectionIntroCard
        eyebrow={getLocalizedText(LegalConfig.brandName, lang)}
        title={getLocalizedText(LegalNoticeContent.pageTitle, lang)}
        description={getLocalizedText(LegalNoticeContent.pageSubtitle, lang)}
      />

      {/* Brand Summary & Project Information */}
      <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-4">
        <div className="border-b border-[#EEF2EC] pb-4">
          <h2 className="font-display text-xl font-semibold text-[#124C48]">
            {getLocalizedText(LegalConfig.brandName, lang)}
          </h2>
          <p className="mt-1 text-sm font-medium text-[#172B29]">
            {getLocalizedText(LegalConfig.tagline, lang)}
          </p>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-display text-base font-semibold text-[#172B29]">
            {lang === AppLanguage.EN ? 'Project information' : 'Projektinformationen'}
          </h3>
          {LegalNoticeContent.projectInformationParagraphs.map((paragraph) => (
            <p key={paragraph.en} className="text-sm leading-relaxed text-[#475E5B]">
              {getLocalizedText(paragraph, lang)}
            </p>
          ))}
        </div>
      </section>

      {/* Operator, Address, Contact & Academic Institution Grid */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
              <UserCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[#39847B]">
                {lang === AppLanguage.EN
                  ? 'Responsible website operator'
                  : 'Verantwortliche Person (Betreiber)'}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#172B29]">
                {getLocalizedText(LegalConfig.responsibleOperatorName, lang)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-[#EEF2EC] pt-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[#39847B]">
                {lang === AppLanguage.EN ? 'Address' : 'Anschrift'}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#172B29]">
                {getLocalizedText(LegalConfig.responsibleOperatorAddress, lang)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-[#EEF2EC] pt-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[#39847B]">
                {lang === AppLanguage.EN ? 'Contact' : 'Kontakt'}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#172B29]">
                {getLocalizedText(LegalConfig.contactEmail, lang)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[#39847B]">
                {lang === AppLanguage.EN ? 'Project location' : 'Projektstandort'}
              </h2>
              <div className="mt-1 text-sm font-semibold text-[#172B29]">
                {locationLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-[#EEF2EC] pt-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[#39847B]">
                {lang === AppLanguage.EN ? 'Academic institution' : 'Hochschule'}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#172B29]">
                {LegalConfig.academicInstitution.name}
              </p>
              <p className="text-sm text-[#475E5B]">
                {getLocalizedText(LegalConfig.academicInstitution.subtitle, lang)}
              </p>
              <a
                href={LegalConfig.academicInstitution.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#124C48] hover:underline"
              >
                <span>{LegalConfig.academicInstitution.url}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-[#EEF2EC] pt-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[#39847B]">
                {lang === AppLanguage.EN ? 'Academic context' : 'Akademischer Kontext'}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#172B29]">
                {getLocalizedText(LegalConfig.academicContext, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Independence, Commercial Activity, External Links & Copyright */}
      <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-5">
        {LegalNoticeContent.disclosureSections.map((section, idx) => (
          <div
            key={section.id}
            className={idx > 0 ? 'border-t border-[#EEF2EC] pt-4 space-y-1.5' : 'space-y-1.5'}
          >
            <h2 className="font-display text-base font-semibold text-[#172B29]">
              {getLocalizedText(section.heading, lang)}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.en} className="text-sm leading-relaxed text-[#475E5B]">
                {getLocalizedText(paragraph, lang)}
              </p>
            ))}
          </div>
        ))}
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          to="/terms"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[#124C48] bg-white px-5 py-2.5 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
        >
          {lang === AppLanguage.EN
            ? 'Read Terms & Conditions'
            : 'Allgemeine Geschäftsbedingungen (AGB) lesen'}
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
