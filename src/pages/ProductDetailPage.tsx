import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Heart,
  ShoppingCart,
  Users,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProductIcon } from '../components/Icons';
import { InfoNoticeBanner, ResilientImage } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, formatEur, getLocalizedText, getProductKindLabel } from '../types/models';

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
    <div className="mx-auto max-w-4xl space-y-6">
      <button
        type="button"
        onClick={() => navigate('/shop')}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#D0DDD9] bg-white px-4 py-2 text-xs font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{lang === AppLanguage.EN ? 'Return to Shop' : 'Zurück zum Shop'}</span>
      </button>

      <section className="overflow-hidden rounded-3xl border border-[#D0DDD9] bg-white">
        {product.imageUrl && (
          <div className="h-60 w-full overflow-hidden border-b border-[#EEF2EC] bg-[#EEF2EC] sm:h-72">
            <ResilientImage
              src={product.imageUrl}
              alt={getLocalizedText(product.title, lang)}
              className="h-full w-full object-cover"
              fallbackTitle={getLocalizedText(product.title, lang)}
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              {!product.imageUrl && (
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2EC] text-[#124C48]">
                  <ProductIcon productId={product.id} className="h-6 w-6" />
                </span>
              )}
              <p className="text-xs font-semibold text-[#39847B]">
                {getProductKindLabel(product.productKind, lang)} ·{' '}
                {getLocalizedText(product.categoryLabel, lang)}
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

          <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
            <p className="tabular-nums font-display text-2xl font-bold text-[#124C48]">
              {formatEur(product.priceEur)}
              {product.billingFrequency === 'monthly'
                ? lang === AppLanguage.EN
                  ? ' / month'
                  : ' / Monat'
                : ''}
            </p>
            <span className="text-xs font-semibold text-[#39847B]">
              · {getLocalizedText(product.paymentTypeLabel, lang)}
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#172B29] sm:text-base">
            {getLocalizedText(product.summary, lang)}
          </p>
        </div>
      </section>

      {product.includedItems && product.includedItems.length > 0 && (
        <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#172B29]">
            {lang === AppLanguage.EN ? 'Included Items and Coverage' : 'Enthaltene Leistungen und Bestandteile'}
          </h2>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {product.includedItems.map((item) => (
              <li
                key={item.en}
                className="flex items-start gap-2.5 rounded-2xl border border-[#EEF2EC] bg-[#F7F8F4] p-3 text-sm text-[#172B29]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#124C48]" aria-hidden="true" />
                <span>{getLocalizedText(item, lang)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {product.targetAudience && product.targetAudience.length > 0 && (
        <section className="rounded-3xl border border-[#D0DDD9] bg-[#E7EFEA] p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#124C48]">
            <Users className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold">
              {lang === AppLanguage.EN ? 'Ideal For' : 'Geeignet für'}
            </h2>
          </div>
          <ul className="flex flex-wrap gap-2">
            {product.targetAudience.map((audience) => (
              <li
                key={audience.en}
                className="rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#172B29]"
              >
                {getLocalizedText(audience, lang)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {product.externalProviders && product.externalProviders.length > 0 && (
        <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#172B29]">
            {lang === AppLanguage.EN
              ? 'Official External Providers and Directories'
              : 'Externe Anbieter und offizielle Verzeichnisse'}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {product.externalProviders.map((provider) => (
              <a
                key={provider.name}
                href={provider.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#124C48] bg-[#F7F8F4] px-4 py-3 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA]"
              >
                <span>
                  {provider.name} · {getLocalizedText(provider.ctaLabel, lang)}
                </span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      )}

      {product.disclaimer && (
        <InfoNoticeBanner text={getLocalizedText(product.disclaimer, lang)} />
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => navigate(`/guide/${product.relatedGuideId}`)}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[#124C48] px-5 py-2.5 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
        >
          {lang === AppLanguage.EN ? 'Open Related Guide' : 'Zugehörigen Ratgeber öffnen'}
        </button>

        {product.isAddableToBasket ? (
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
        ) : (
          product.primaryExternalAction && (
            <a
              href={product.primaryExternalAction.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
            >
              <span>{getLocalizedText(product.primaryExternalAction.label, lang)}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )
        )}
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
