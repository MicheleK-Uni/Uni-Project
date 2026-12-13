import { useNavigate } from 'react-router-dom';
import { InfoNoticeBanner, SectionIntroCard } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, formatEur, getLocalizedText } from '../types/models';

export function CheckoutPage() {
  const { totalBasketItems, basketSubtotalEur, uiState, placeSimulatedOrder } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  const handleConfirm = () => {
    placeSimulatedOrder();
    navigate('/order-confirmation', { replace: true });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <SectionIntroCard
        title={lang === AppLanguage.EN ? 'Checkout Summary' : 'Checkout-Übersicht'}
        description={
          lang === AppLanguage.EN
            ? 'Review your selected starter items below. No personal addresses, payment cards or billing details are collected here.'
            : 'Prüfe unten deine ausgewählten Starter-Artikel. Es werden keine persönlichen Adressen, Zahlungskarten oder Abrechnungsdaten erfasst.'
        }
      />

      <InfoNoticeBanner
        text={
          lang === AppLanguage.EN
            ? 'No real payment or real order takes place during this checkout step. This view demonstrates the order confirmation flow only.'
            : 'In diesem Schritt findet keine echte Zahlung und keine echte Bestellung statt. Die Ansicht dient ausschließlich zur Vorschau des Bestellablaufs.'
        }
      />

      <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-2">
        <p className="tabular-nums text-base font-medium text-[#172B29]">
          {lang === AppLanguage.EN
            ? `Items in basket: ${totalBasketItems}`
            : `Artikel im Warenkorb: ${totalBasketItems}`}
        </p>
        <p className="tabular-nums font-display text-2xl font-bold text-[#124C48]">
          {`${lang === AppLanguage.EN ? 'Estimated Total' : 'Geschätzter Gesamtbetrag'}: ${formatEur(basketSubtotalEur)}`}
        </p>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => navigate('/basket')}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[#124C48] px-5 py-2.5 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
        >
          {getLocalizedText(UiCopy.backLabel, lang)}
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
        >
          {lang === AppLanguage.EN ? 'Confirm Order Preview' : 'Bestellvorschau abschließen'}
        </button>
      </div>
    </div>
  );
}
