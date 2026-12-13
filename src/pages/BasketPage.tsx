import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AcademicNoticeBanner } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, formatEur, getLocalizedText } from '../types/models';

export function BasketPage() {
  const { uiState, basketSubtotalEur, updateBasketQuantity } = useWelcomeMate();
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
      <AcademicNoticeBanner text={getLocalizedText(UiCopy.illustrativeProductNotice, lang)} />

      {itemsInBasket.length === 0 ? (
        <section className="rounded-3xl border border-[#D0DDD9] bg-white p-8 text-center">
          <h1 className="font-display text-xl font-semibold text-[#172B29]">
            {lang === AppLanguage.EN
              ? 'Your prototype basket is empty'
              : 'Dein Warenkorb ist noch leer'}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#475E5B]">
            {lang === AppLanguage.EN
              ? 'Add illustrative starter items from the homepage or shop to test local basket persistence.'
              : 'Füge illustrative Starter-Artikel hinzu, um die lokale Warenkorb-Speicherung zu testen.'}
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
            {itemsInBasket.map(({ product, qty }) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#D0DDD9] bg-white p-4"
              >
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold text-[#172B29] sm:text-base">
                    {getLocalizedText(product.title, lang)}
                  </h2>
                  <p className="tabular-nums mt-0.5 text-xs font-medium text-[#124C48]">
                    {formatEur(product.priceEur)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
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
            ))}
          </div>

          <section className="rounded-3xl border border-[#D0DDD9] bg-[#E7EFEA] p-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-base font-semibold text-[#172B29]">
                {lang === AppLanguage.EN ? 'Illustrative Subtotal' : 'Illustrativer Zwischenstand'}
              </span>
              <span className="tabular-nums font-display text-2xl font-bold text-[#124C48]">
                {formatEur(basketSubtotalEur)}
              </span>
            </div>
            <div className="my-4 border-t border-[#D0DDD9]" />
            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === AppLanguage.EN
                  ? 'Proceed to Simulated Checkout'
                  : 'Zum simulierten Checkout'}
              </span>
            </button>
          </section>
        </>
      )}
    </div>
  );
}
