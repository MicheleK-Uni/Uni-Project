import { Heart, ShoppingCart } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProductIcon } from '../components/Icons';
import { TemporaryMilestoneCard } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, formatEur, getLocalizedText } from '../types/models';

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const { uiState, totalBasketItems, addToBasket, toggleFavorite } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();

  const product =
    WelcomeMateCatalog.starterProducts.find((p) => p.id === productId) ??
    WelcomeMateCatalog.starterProducts[0];

  const isFav = uiState.favoriteProductIds.includes(product.id);
  const qty = uiState.basketQuantities[product.id] ?? 0;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2EC] text-[#124C48]">
              <ProductIcon productId={product.id} className="h-6 w-6" />
            </span>
            <p className="text-xs font-semibold text-[#39847B]">
              {getLocalizedText(product.badge, lang)} · {getLocalizedText(product.categoryLabel, lang)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#124C48] transition-colors hover:bg-[#EEF2EC]"
            aria-label={isFav ? 'Remove favorite' : 'Favorite'}
            aria-pressed={isFav}
          >
            <Heart className={`h-5 w-5 ${isFav ? 'fill-[#124C48]' : ''}`} aria-hidden="true" />
          </button>
        </div>

        <h1 className="mt-4 font-display text-2xl font-semibold text-[#172B29] sm:text-3xl">
          {getLocalizedText(product.title, lang)}
        </h1>
        <p className="mt-1 text-sm text-[#475E5B]">
          {getLocalizedText(product.illustrativeSeller, lang)}
        </p>
        <p className="tabular-nums mt-4 font-display text-2xl font-bold text-[#124C48]">
          {formatEur(product.priceEur)}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#172B29] sm:text-base">
          {getLocalizedText(product.summary, lang)}
        </p>
      </section>

      <TemporaryMilestoneCard
        language={lang}
        title={
          lang === AppLanguage.EN
            ? 'Temporary Product Details Shell'
            : 'Vorläufige Produktdetail-Seite'
        }
        plannedDescription={
          lang === AppLanguage.EN
            ? 'Additional bundle contents, sizing options, and related arrival tips will be completed in a later milestone.'
            : 'Weitere Paketdetails, Größenvarianten und Ankunftstipps folgen in einem späteren Meilenstein.'
        }
        extraNotice={getLocalizedText(UiCopy.illustrativeProductNotice, lang)}
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => navigate(`/guide/${product.relatedGuideId}`)}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[#124C48] px-5 py-2.5 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
        >
          {getLocalizedText(UiCopy.navGuides, lang)}
        </button>
        <button
          type="button"
          onClick={() => addToBasket(product.id)}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          <span>
            {qty > 0
              ? `${getLocalizedText(UiCopy.addedToBasketCta, lang)} (${qty})`
              : getLocalizedText(UiCopy.addToBasketCta, lang)}
          </span>
        </button>
      </div>

      {totalBasketItems > 0 && (
        <button
          type="button"
          onClick={() => navigate('/basket')}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#124C48] px-5 py-2.5 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
        >
          {`${getLocalizedText(UiCopy.openBasketCta, lang)} (${totalBasketItems})`}
        </button>
      )}
    </div>
  );
}
