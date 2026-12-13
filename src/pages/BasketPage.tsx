import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ResilientImage } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, formatEur, getLocalizedText, getProductKindLabel } from '../types/models';

export function BasketPage() {
  const {
    uiState,
    oneTimeSubtotalEur,
    monthlySubtotalEur,
    hasPhysicalShippingItems,
    demoShippingEur,
    oneTimeTotalWithShippingEur,
    updateBasketQuantity,
  } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  const itemsInBasket = Object.entries(uiState.basketQuantities)
    .map(([id, qty]) => {
      const product = WelcomeMateCatalog.starterProducts.find((p) => p.id === id);
      return product && qty > 0 ? { product, qty } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {itemsInBasket.length === 0 ? (
        <section className="rounded-3xl border border-[#D0DDD9] bg-white p-8 text-center">
          <h1 className="font-display text-xl font-semibold text-[#172B29]">
            {lang === AppLanguage.EN ? 'Your shopping basket is empty' : 'Dein Warenkorb ist noch leer'}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#475E5B]">
            {lang === AppLanguage.EN
              ? 'Add starter products, services or monthly subscriptions from the shop to view separate one-time and recurring totals.'
              : 'Füge Starter-Artikel, Services oder Monatsabonnements aus dem Shop hinzu, um getrennte Einmal- und Monatskosten anzuzeigen.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#124C48] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
          >
            {getLocalizedText(UiCopy.viewShopCta, lang)}
          </button>
        </section>
      ) : (
        <>
          <div className="space-y-3">
            {itemsInBasket.map(({ product, qty }) => {
              const lineTotal = product.priceEur * qty;
              const isMonthly = product.billingFrequency === 'monthly';
              const suffix = isMonthly ? (lang === AppLanguage.EN ? '/month' : '/Monat') : '';

              return (
                <div
                  key={product.id}
                  className="flex flex-col gap-3 rounded-2xl border border-[#D0DDD9] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-xl border border-[#D0DDD9] bg-[#EEF2EC] sm:w-24"
                      aria-label={getLocalizedText(product.title, lang)}
                    >
                      <ResilientImage
                        src={product.imageUrl}
                        alt={getLocalizedText(product.imageAlt, lang)}
                        className="h-full w-full object-cover"
                        fallbackTitle={getLocalizedText(product.title, lang)}
                      />
                    </button>

                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-xs font-semibold text-[#39847B]">
                        {getProductKindLabel(product.productKind, lang)} ·{' '}
                        {isMonthly
                          ? lang === AppLanguage.EN
                            ? 'Recurring monthly'
                            : 'Monatlich wiederkehrend'
                          : lang === AppLanguage.EN
                            ? 'One-time'
                            : 'Einmalig'}
                        {!product.requiresShipping &&
                          (lang === AppLanguage.EN ? ' · No shipping' : ' · Kein Versand')}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate(`/product/${product.id}`)}
                        className="text-left text-sm font-semibold text-[#172B29] hover:text-[#124C48] sm:text-base"
                      >
                        {getLocalizedText(product.title, lang)}
                      </button>
                      <p className="tabular-nums text-xs font-medium text-[#124C48]">
                        {formatEur(product.priceEur)}
                        {suffix}
                        {qty > 1 && ` × ${qty} = ${formatEur(lineTotal)}${suffix}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 self-end shrink-0 sm:self-center">
                    <button
                      type="button"
                      onClick={() => updateBasketQuantity(product.id, qty - 1)}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D0DDD9] text-[#172B29] transition-colors hover:bg-[#EEF2EC]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="tabular-nums min-w-[2rem] text-center text-sm font-semibold text-[#172B29]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateBasketQuantity(product.id, qty + 1)}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D0DDD9] text-[#172B29] transition-colors hover:bg-[#EEF2EC]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <section className="rounded-3xl border border-[#D0DDD9] bg-[#E7EFEA] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#172B29]">
              {lang === AppLanguage.EN ? 'Cost Breakdown' : 'Kostenübersicht'}
            </h2>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#172B29]">
                  {lang === AppLanguage.EN ? 'One-time costs' : 'Einmalkosten'}
                </span>
                <span className="tabular-nums font-semibold text-[#172B29]">
                  {formatEur(oneTimeSubtotalEur)}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[#172B29]">
                    {lang === AppLanguage.EN
                      ? 'Applicable demo shipping costs'
                      : 'Anfallende Demo-Versandkosten'}
                  </span>
                  <p className="text-xs text-[#475E5B]">
                    {hasPhysicalShippingItems
                      ? lang === AppLanguage.EN
                        ? 'Applies to physical products and bundles only. Services and subscriptions incur no shipping charges.'
                        : 'Gilt nur für physische Produkte und Pakete. Services und Abos sind versandkostenfrei.'
                      : lang === AppLanguage.EN
                        ? 'No shipping charges apply to services or monthly subscriptions.'
                        : 'Für Services und Monatsabonnements fallen keine Versandkosten an.'}
                  </p>
                </div>
                <span className="tabular-nums shrink-0 font-semibold text-[#172B29]">
                  {formatEur(demoShippingEur)}
                </span>
              </div>

              {(oneTimeSubtotalEur > 0 || demoShippingEur > 0) && (
                <div className="flex items-center justify-between gap-4 border-t border-[#D0DDD9] pt-2.5">
                  <span className="font-semibold text-[#172B29]">
                    {lang === AppLanguage.EN
                      ? 'Total one-time amount'
                      : 'Gesamtbetrag einmalig'}
                  </span>
                  <span className="tabular-nums font-display text-xl font-bold text-[#124C48]">
                    {formatEur(oneTimeTotalWithShippingEur)}
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between gap-4 border-t border-[#D0DDD9] pt-2.5">
                <div>
                  <span className="font-semibold text-[#172B29]">
                    {lang === AppLanguage.EN
                      ? 'Recurring monthly costs'
                      : 'Monatlich wiederkehrende Kosten'}
                  </span>
                  <p className="text-xs text-[#475E5B]">
                    {lang === AppLanguage.EN
                      ? 'Listed separately from one-time purchases.'
                      : 'Getrennt von Einmalkäufen ausgewiesen.'}
                  </p>
                </div>
                <span className="tabular-nums shrink-0 font-display text-xl font-bold text-[#124C48]">
                  {formatEur(monthlySubtotalEur)}
                  {lang === AppLanguage.EN ? '/month' : '/Monat'}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === AppLanguage.EN ? 'Proceed to Checkout' : 'Weiter zum Checkout'}
                </span>
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
