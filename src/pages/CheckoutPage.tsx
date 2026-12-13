import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { InfoNoticeBanner, ResilientImage, SectionIntroCard } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, formatEur, getLocalizedText } from '../types/models';

export function CheckoutPage() {
  const {
    totalBasketItems,
    oneTimeSubtotalEur,
    monthlySubtotalEur,
    hasPhysicalShippingItems,
    demoShippingEur,
    oneTimeTotalWithShippingEur,
    uiState,
    placeSimulatedOrder,
  } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTermsError, setShowTermsError] = useState(false);

  const itemsInBasket = Object.entries(uiState.basketQuantities)
    .map(([id, qty]) => {
      const product = WelcomeMateCatalog.starterProducts.find((p) => p.id === id);
      return product && qty > 0 ? { product, qty } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const handleConfirm = () => {
    if (!termsAccepted) {
      setShowTermsError(true);
      return;
    }
    placeSimulatedOrder();
    navigate('/order-confirmation', { replace: true });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <SectionIntroCard
        title={lang === AppLanguage.EN ? 'Checkout Summary' : 'Checkout-Übersicht'}
        description={
          lang === AppLanguage.EN
            ? 'Review your selected starter items, services and monthly subscriptions below. No personal addresses, payment cards or billing details are collected here.'
            : 'Prüfe unten deine ausgewählten Starter-Artikel, Services und Monatsabonnements. Es werden keine persönlichen Adressen, Zahlungskarten oder Abrechnungsdaten erfasst.'
        }
      />

      <InfoNoticeBanner
        text={
          lang === AppLanguage.EN
            ? 'No real payment, shipping order or subscription contract takes place during this checkout step. This view demonstrates the order confirmation flow only.'
            : 'In diesem Schritt findet keine echte Zahlung, keine Lieferung und kein verbindlicher Abovertrag statt. Die Ansicht dient ausschließlich zur Vorschau des Bestellablaufs.'
        }
      />

      {itemsInBasket.length > 0 && (
        <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#172B29]">
            {lang === AppLanguage.EN
              ? `Selected Items (${totalBasketItems})`
              : `Ausgewählte Artikel (${totalBasketItems})`}
          </h2>
          <ul className="divide-y divide-[#EEF2EC]">
            {itemsInBasket.map(({ product, qty }) => {
              const isMonthly = product.billingFrequency === 'monthly';
              const suffix = isMonthly ? (lang === AppLanguage.EN ? '/month' : '/Monat') : '';
              return (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-4 py-3 text-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="aspect-[4/3] w-16 shrink-0 overflow-hidden rounded-xl border border-[#D0DDD9] bg-[#EEF2EC] sm:w-20">
                      <ResilientImage
                        src={product.imageUrl}
                        alt={getLocalizedText(product.imageAlt, lang)}
                        className="h-full w-full object-cover"
                        fallbackTitle={getLocalizedText(product.title, lang)}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[#172B29]">
                        {getLocalizedText(product.title, lang)} × {qty}
                      </p>
                      <p className="text-xs text-[#475E5B]">
                        {isMonthly
                          ? lang === AppLanguage.EN
                            ? 'Recurring monthly subscription'
                            : 'Monatsabonnement'
                          : lang === AppLanguage.EN
                            ? 'One-time purchase'
                            : 'Einmalig'}
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums shrink-0 font-semibold text-[#124C48]">
                    {formatEur(product.priceEur * qty)}
                    {suffix}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-3">
        <div className="flex items-center justify-between gap-4 text-sm">
          <span className="text-[#475E5B]">
            {lang === AppLanguage.EN ? 'One-time costs' : 'Einmalkosten'}
          </span>
          <span className="tabular-nums font-semibold text-[#172B29]">
            {formatEur(oneTimeSubtotalEur)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4 text-sm">
          <span className="text-[#475E5B]">
            {lang === AppLanguage.EN
              ? hasPhysicalShippingItems
                ? 'Applicable demo shipping costs (physical items)'
                : 'Applicable demo shipping costs (no shipping on services or subscriptions)'
              : hasPhysicalShippingItems
                ? 'Anfallende Demo-Versandkosten (physische Artikel)'
                : 'Anfallende Demo-Versandkosten (kein Versand für Services und Abos)'}
          </span>
          <span className="tabular-nums font-semibold text-[#172B29]">
            {formatEur(demoShippingEur)}
          </span>
        </div>

        {(oneTimeSubtotalEur > 0 || demoShippingEur > 0) && (
          <div className="flex items-center justify-between gap-4 border-t border-[#EEF2EC] pt-3">
            <span className="font-semibold text-[#172B29]">
              {lang === AppLanguage.EN ? 'Total one-time amount' : 'Gesamtbetrag einmalig'}
            </span>
            <span className="tabular-nums font-display text-2xl font-bold text-[#124C48]">
              {formatEur(oneTimeTotalWithShippingEur)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-4 border-t border-[#EEF2EC] pt-3">
          <span className="font-semibold text-[#172B29]">
            {lang === AppLanguage.EN ? 'Recurring monthly costs' : 'Monatlich wiederkehrende Kosten'}
          </span>
          <span className="tabular-nums font-display text-2xl font-bold text-[#124C48]">
            {formatEur(monthlySubtotalEur)}
            {lang === AppLanguage.EN ? '/month' : '/Monat'}
          </span>
        </div>
      </section>

      {/* Terms & Conditions Confirmation Section */}
      <section
        className={`rounded-2xl border p-4 transition-colors ${
          showTermsError
            ? 'border-[#B3261E] bg-[#FCEEEE]'
            : 'border-[#D0DDD9] bg-white'
        }`}
      >
        <div className="flex items-start gap-3">
          <input
            id="checkout-terms-checkbox"
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => {
              setTermsAccepted(e.target.checked);
              if (e.target.checked) {
                setShowTermsError(false);
              }
            }}
            aria-invalid={showTermsError}
            aria-describedby={showTermsError ? 'checkout-terms-error' : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-[#124C48] accent-[#124C48]"
          />
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#172B29]">
            <label htmlFor="checkout-terms-checkbox" className="cursor-pointer font-medium">
              {lang === AppLanguage.EN
                ? 'I have read the Terms & Conditions.'
                : 'Ich habe die Allgemeinen Geschäftsbedingungen gelesen.'}
            </label>
            <Link
              to="/terms"
              className="font-semibold text-[#124C48] underline underline-offset-4 hover:text-[#0e3c39]"
            >
              {lang === AppLanguage.EN ? 'Terms & Conditions' : 'Allgemeine Geschäftsbedingungen (AGB)'}
            </Link>
          </div>
        </div>

        {showTermsError && (
          <div
            id="checkout-terms-error"
            role="alert"
            className="mt-2.5 flex items-start gap-2 text-xs font-medium text-[#B3261E] sm:text-sm"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {lang === AppLanguage.EN
                ? 'Please confirm that you have read the Terms & Conditions before completing the checkout preview.'
                : 'Bitte bestätige vor dem Abschließen der Bestellvorschau, dass du die Allgemeinen Geschäftsbedingungen gelesen hast.'}
            </span>
          </div>
        )}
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
