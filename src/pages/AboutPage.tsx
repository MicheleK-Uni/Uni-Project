import { useNavigate } from 'react-router-dom';
import { AcademicNoticeBanner, TemporaryMilestoneCard } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function AboutPage() {
  const { uiState } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <TemporaryMilestoneCard
        language={lang}
        title={
          lang === AppLanguage.EN
            ? 'About WelcomeMate Germany, FAQ & Support'
            : 'Über WelcomeMate Deutschland, FAQ & Support'
        }
        plannedDescription={
          lang === AppLanguage.EN
            ? "WelcomeMate Germany is an independent Master's E-Commerce academic prototype built around Worms as a pilot city. Expanded FAQ accordions and project documentation will be added in a later step."
            : 'WelcomeMate Deutschland ist ein unabhängiger Master-E-Commerce-Prototyp mit Worms als Pilotstadt. Ausführliche FAQ-Bereiche und Projekthinweise folgen in einem späteren Schritt.'
        }
        extraNotice={getLocalizedText(UiCopy.footerAcademicDetails, lang)}
      />

      <AcademicNoticeBanner text={getLocalizedText(UiCopy.externalServiceDisclaimer, lang)} />
      <AcademicNoticeBanner text={getLocalizedText(UiCopy.illustrativeProductNotice, lang)} />

      <p className="text-sm text-[#475E5B]">
        {lang === AppLanguage.EN
          ? 'No backend, no user accounts, and no sensitive personal data collection.'
          : 'Kein Backend, keine Benutzerkonten und keine Erhebung sensibler Daten.'}
      </p>

      <button
        type="button"
        onClick={() => navigate('/', { replace: true })}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
      >
        {getLocalizedText(UiCopy.navHome, lang)}
      </button>
    </div>
  );
}
