import { Heart, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ProductIcon } from '../components/Icons';
import { ResilientImage, TemporaryMilestoneCard } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, formatEur, getLocalizedText } from '../types/models';

export function ShopPage() {
  const { uiState, totalBasketItems, addToBasket, toggleFavorite } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="overflow-hidden rounded-3xl border border-[#D0DDD9] bg-white">
        <ResilientImage
          src="/images/img_starter_pack.jpg"
          alt="Illustrative German starter kit"
          className="h-48 w-full object-cover sm:h-56"
          fallbackTitle="WelcomeMate Starter Shop"
        />
      </div>

      <TemporaryMilestoneCard
        language={lang}
        title={
          lang === AppLanguage.EN
            ? 'Starter Shop Overview (Temporary Prototype)'
            : 'Starter-Shop Übersicht (Vorläufiger Prototyp)'
        }
        plannedDescription={
          lang === AppLanguage.EN
            ? 'Browse illustrative arrival starter items below. Full category filters, bundles, and detailed specifications will be expanded in later milestones.'
            : 'Entdecke hier illustrative Starter-Artikel für die Ankunft. Filter, Pakete und Detailangaben werden in späteren Meilensteinen ergänzt.'
        }
        extraNotice={getLocalizedText(UiCopy.illustrativeProductNotice, lang)}
      />

      <div className="space-y-4">
        {WelcomeMateCatalog.starterProducts.map((product) => {
          const isFav = uiState.favoriteProductIds.includes(product.id);
          const qty = uiState.basketQuantities[product.id] ?? 0;

          return (
            <article
              key={product.id}
              className="flex flex-col gap-4 rounded-3xl border border-[#D0DDD9] bg-white p-5 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => navigate(`/product/${product.id}`)}
                className="flex flex-1 items-start gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48]"
              >
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2EC] text-[#124C48]">
                  <ProductIcon productId={product.id} className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-xs font-semibold text-[#39847B]">
                    {getLocalizedText(product.badge, lang)} · {getLocalizedText(product.categoryLabel, lang)}
                  </p>
                  <h3 className="text-base font-semibold text-[#172B29] hover:text-[#124C48]">
                    {getLocalizedText(product.title, lang)}
                  </h3>
                  <p className="text-xs text-[#475E5B]">
                    {getLocalizedText(product.illustrativeSeller, lang)}
                  </p>
                  <p className="tabular-nums pt-1 text-base font-bold text-[#124C48]">
                    {formatEur(product.priceEur)}
                  </p>
                </div>
              </button>

              <div className="flex items-center justify-end gap-2 sm:flex-col sm:items-end">
                <button
                  type="button"
                  onClick={() => toggleFavorite(product.id)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#124C48] transition-colors hover:bg-[#EEF2EC]"
                  aria-label={isFav ? 'Remove favorite' : 'Favorite'}
                  aria-pressed={isFav}
                >
                  <Heart className={`h-5 w-5 ${isFav ? 'fill-[#124C48]' : ''}`} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => addToBasket(product.id)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#124C48] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
                >
                  <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {qty > 0 ? `+1 (${qty})` : getLocalizedText(UiCopy.addToBasketCta, lang)}
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {totalBasketItems > 0 && (
        <button
          type="button"
          onClick={() => navigate('/basket')}
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
        >
          {`${getLocalizedText(UiCopy.openBasketCta, lang)} (${totalBasketItems})`}
        </button>
      )}
    </div>
  );
}
