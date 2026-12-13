import { useState } from 'react';
import { GraduationCap, ImageOff, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function InfoNoticeBanner({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border border-[#D0DDD9] bg-[#EBF7D4] px-4 py-3.5 text-[#172B29] ${className}`}
      role="note"
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#124C48]" aria-hidden="true" />
      <p className="text-xs leading-relaxed text-[#172B29] sm:text-sm">{text}</p>
    </div>
  );
}

export function SectionIntroCard({
  eyebrow,
  title,
  description,
  extraNotice,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  extraNotice?: string;
}) {
  return (
    <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6">
      {eyebrow && <p className="text-xs font-semibold text-[#39847B]">{eyebrow}</p>}
      <h1 className="mt-1 font-display text-2xl font-semibold text-[#172B29] sm:text-3xl">{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-[#475E5B] sm:text-base">{description}</p>
      {extraNotice && (
        <div className="mt-4">
          <InfoNoticeBanner text={extraNotice} />
        </div>
      )}
    </section>
  );
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#E7EFEA] to-[#EEF2EC] px-4 text-center text-[#475E5B] ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-7 w-7 text-[#39847B]" aria-hidden="true" />
        <span className="text-xs font-medium">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function SiteFooter({
  language,
  onAboutClick,
  onBasketClick,
}: {
  language: AppLanguage;
  onAboutClick: () => void;
  onBasketClick: () => void;
}) {
  return (
    <footer className="rounded-3xl bg-[#124C48] p-6 text-white sm:p-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="md:col-span-8">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 shrink-0 text-[#D7F0AC]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-white">
              {getLocalizedText(UiCopy.footerHeader, language)}
            </h2>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/90">
            {getLocalizedText(UiCopy.footerDetails, language)}
          </p>
        </div>

        <div className="md:col-span-4 md:border-l md:border-white/15 md:pl-6">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-[#D7F0AC]">
            {language === AppLanguage.EN ? 'Legal' : 'Rechtliches'}
          </h3>
          <ul className="mt-2.5 space-y-2 text-sm">
            <li>
              <Link
                to="/legal-notice"
                className="inline-flex items-center text-white/90 underline-offset-4 transition-colors hover:text-[#D7F0AC] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7F0AC]"
              >
                {language === AppLanguage.EN ? 'Legal Notice' : 'Impressum'}
              </Link>
            </li>
            <li>
              <Link
                to="/terms"
                className="inline-flex items-center text-white/90 underline-offset-4 transition-colors hover:text-[#D7F0AC] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7F0AC]"
              >
                {language === AppLanguage.EN
                  ? 'Terms & Conditions'
                  : 'Allgemeine Geschäftsbedingungen (AGB)'}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="my-5 border-t border-white/20" />
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onAboutClick}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[#D7F0AC] px-4 py-2 text-sm font-semibold text-[#D7F0AC] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7F0AC] whitespace-nowrap"
        >
          {getLocalizedText(UiCopy.aboutSupportCta, language)}
        </button>
        <button
          type="button"
          onClick={onBasketClick}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-white/40 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
        >
          {getLocalizedText(UiCopy.openBasketCta, language)}
        </button>
      </div>
    </footer>
  );
}
