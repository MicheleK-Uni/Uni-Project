import { useState } from 'react';
import { GraduationCap, ImageOff, Info } from 'lucide-react';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function AcademicNoticeBanner({ text, className = '' }: { text: string; className?: string }) {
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

export function TemporaryMilestoneCard({
  language,
  title,
  plannedDescription,
  extraNotice,
}: {
  language: AppLanguage;
  title: string;
  plannedDescription: string;
  extraNotice?: string;
}) {
  return (
    <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6">
      <p className="text-xs font-semibold text-[#39847B]">
        {getLocalizedText(UiCopy.tempPhaseBadge, language)}
      </p>
      <h2 className="mt-2 font-display text-xl font-semibold text-[#172B29] sm:text-2xl">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#475E5B] sm:text-base">{plannedDescription}</p>
      {extraNotice && (
        <div className="mt-4">
          <AcademicNoticeBanner text={extraNotice} />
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
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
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
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function AcademicFooter({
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
      <div className="flex items-center gap-2.5">
        <GraduationCap className="h-5 w-5 shrink-0 text-[#D7F0AC]" aria-hidden="true" />
        <h2 className="font-display text-lg font-semibold text-white">
          {getLocalizedText(UiCopy.footerAcademicHeader, language)}
        </h2>
      </div>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/90">
        {getLocalizedText(UiCopy.footerAcademicDetails, language)}
      </p>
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
