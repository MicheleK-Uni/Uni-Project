import { CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AcademicNoticeBanner } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';

export function OrderConfirmationPage() {
  const { uiState } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-4xl">
      <section className="flex flex-col items-center rounded-3xl border border-[#D0DDD9] bg-white p-8 text-center">
        <CheckCircle2 className="h-14 w-14 text-[#124C48]" aria-hidden="true" />
        <p className="mt-4 text-xs font-semibold text-[#39847B]">
          {lang === AppLanguage.EN ? 'Simulated Order Recorded' : 'Demo-Bestellung erfasst'}
        </p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-[#172B29]">
          {lang === AppLanguage.EN
            ? 'Thank you for testing the WelcomeMate checkout'
            : 'Danke für das Testen des WelcomeMate-Checkouts'}
        </h1>
        <p className="tabular-nums mt-2 text-base font-semibold text-[#124C48]">
          {`${lang === AppLanguage.EN ? 'Reference' : 'Referenz'}: ${uiState.lastSimulatedOrderRef ?? 'WM-SIM-DEMO'}`}
        </p>

        <div className="mt-5 w-full text-left">
          <AcademicNoticeBanner
            text={
              lang === AppLanguage.EN
                ? 'No payment was charged and no physical shipment was triggered. This confirmation is part of an independent academic prototype.'
                : 'Es wurde keine Zahlung ausgelöst und kein Versand gestartet. Diese Bestätigung gehört zu einem unabhängigen akademischen Prototyp.'
            }
          />
        </div>

        <button
          type="button"
          onClick={() => navigate('/', { replace: true })}
          className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
        >
          {getLocalizedText(UiCopy.navHome, lang)}
        </button>
      </section>
    </div>
  );
}
