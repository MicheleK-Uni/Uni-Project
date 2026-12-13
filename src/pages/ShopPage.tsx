import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Heart,
  ShoppingCart,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ProductIcon } from '../components/Icons';
import { ResilientImage, SectionIntroCard } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import {
  AppLanguage,
  formatEur,
  getLocalizedText,
  getProductKindLabel,
  type ProductKind,
} from '../types/models';

type ShopFilter = 'all' | 'basket' | 'external';

export function ShopPage() {
  const { uiState, totalBasketItems, addToBasket, toggleFavorite } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();
  const [filter, setFilter] = useState<ShopFilter>('all');

  const filteredProducts = useMemo(() => {
    if (filter === 'basket') {
      return WelcomeMateCatalog.starterProducts.filter((p) => p.isAddableToBasket);
    }
    if (filter === 'external') {
      return WelcomeMateCatalog.starterProducts.filter(
        (p) => !p.isAddableToBasket || (p.externalProviders && p.externalProviders.length > 0),
      );
    }
    return WelcomeMateCatalog.starterProducts;
  }, [filter]);

  const filterButtons: { id: ShopFilter; label: string }[] = [
    {
      id: 'all',
      label:
        lang === AppLanguage.EN
          ? `All items (${WelcomeMateCatalog.starterProducts.length})`
          : `Alle Angebote (${WelcomeMateCatalog.starterProducts.length})`,
    },
    {
      id: 'basket',
      label:
        lang === AppLanguage.EN
          ? 'Starter essentials and bundles'
          : 'Starter-Artikel und Pakete',
    },
    {
      id: 'external',
      label:
        lang === AppLanguage.EN
          ? 'Provider plans and external services'
          : 'Anbietertarife und externe Services',
    },
  ];

  const getProductKindNote = (kind: ProductKind) => getProductKindLabel(kind, lang);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="overflow-hidden rounded-3xl border border-[#D0DDD9] bg-white">
        <ResilientImage
          src="/images/img_starter_pack.jpg"
          alt="WelcomeMate starter essentials for settling in Germany"
          className="h-48 w-full object-cover sm:h-56"
          fallbackTitle="WelcomeMate Starter Shop"
        />
      </div>

      <SectionIntroCard
        eyebrow={getLocalizedText(UiCopy.citySubtitle, lang)}
        title={lang === AppLanguage.EN ? 'Starter Shop and Services' : 'Starter-Shop und Services'}
        description={
          lang === AppLanguage.EN
            ? 'Browse physical starter essentials, furniture orientation, monthly connectivity options, translation directories and the Deutschlandticket. WelcomeMate starter items can be added to your demonstration basket, while external subscriptions and services link directly to official providers.'
            : 'Entdecke physische Starter-Artikel, Möbel-Orientierung, monatliche Konnektivitätsoptionen, Übersetzungsverzeichnisse und das Deutschlandticket. WelcomeMate-Artikel lassen sich in den Demo-Warenkorb legen, während externe Abos und Dienste direkt zu den jeweiligen Anbietern verlinken.'
        }
      />

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter shop items">
        {filterButtons.map((btn) => {
          const active = filter === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              aria-pressed={active}
              className={`inline-flex min-h-[40px] items-center rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#124C48] text-white'
                  : 'border border-[#D0DDD9] bg-white text-[#172B29] hover:border-[#39847B] hover:bg-[#E7EFEA]'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-5">
        {filteredProducts.map((product) => {
          const isFav = uiState.favoriteProductIds.includes(product.id);
          const qty = uiState.basketQuantities[product.id] ?? 0;

          return (
            <article
              key={product.id}
              className="overflow-hidden rounded-3xl border border-[#D0DDD9] bg-white transition-colors hover:border-[#39847B]"
            >
              <div className="flex flex-col md:flex-row">
                {product.imageUrl ? (
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="relative h-48 w-full shrink-0 overflow-hidden bg-[#EEF2EC] md:h-auto md:w-64"
                  >
                    <ResilientImage
                      src={product.imageUrl}
                      alt={getLocalizedText(product.title, lang)}
                      className="h-full w-full object-cover"
                      fallbackTitle={getLocalizedText(product.title, lang)}
                    />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="flex h-32 w-full shrink-0 items-center justify-center bg-[#EEF2EC] text-[#124C48] md:h-auto md:w-44"
                    aria-label={getLocalizedText(product.title, lang)}
                  >
                    <ProductIcon productId={product.id} className="h-10 w-10" />
                  </button>
                )}

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-xs font-semibold text-[#39847B]">
                        {getProductKindNote(product.productKind)} ·{' '}
                        {getLocalizedText(product.categoryLabel, lang)}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(product.id)}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#124C48] transition-colors hover:bg-[#EEF2EC]"
                        aria-label={isFav ? 'Remove favorite' : 'Favorite'}
                        aria-pressed={isFav}
                      >
                        <Heart className={`h-4 w-4 ${isFav ? 'fill-[#124C48]' : ''}`} aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="mt-1 text-left font-display text-lg font-semibold text-[#172B29] hover:text-[#124C48]"
                    >
                      {getLocalizedText(product.title, lang)}
                    </button>

                    <div className="mt-2 flex flex-wrap items-baseline gap-2">
                      <span className="tabular-nums font-display text-xl font-bold text-[#124C48]">
                        {formatEur(product.priceEur)}
                        {product.billingFrequency === 'monthly'
                          ? lang === AppLanguage.EN
                            ? ' / month'
                            : ' / Monat'
                          : ''}
                      </span>
                      <span className="text-xs font-medium text-[#475E5B]">
                        · {getLocalizedText(product.paymentTypeLabel, lang)}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#475E5B]">
                      {getLocalizedText(product.summary, lang)}
                    </p>

                    {product.includedItems && product.includedItems.length > 0 && (
                      <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {product.includedItems.map((item) => (
                          <li
                            key={item.en}
                            className="flex items-center gap-1.5 text-xs text-[#172B29]"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-[#39847B]"
                              aria-hidden="true"
                            />
                            <span>{getLocalizedText(item, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {product.targetAudience && product.targetAudience.length > 0 && (
                      <p className="mt-2.5 text-xs text-[#475E5B]">
                        <span className="font-semibold text-[#172B29]">
                          {lang === AppLanguage.EN ? 'Suitable for: ' : 'Geeignet für: '}
                        </span>
                        {product.targetAudience.map((t) => getLocalizedText(t, lang)).join(', ')}
                      </p>
                    )}

                    {product.disclaimer && (
                      <p className="mt-2.5 rounded-xl bg-[#F7F8F4] px-3 py-2 text-xs leading-relaxed text-[#475E5B]">
                        {getLocalizedText(product.disclaimer, lang)}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#EEF2EC] pt-4">
                    {product.isAddableToBasket && (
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
                    )}

                    {product.externalProviders?.map((provider, idx) => (
                      <a
                        key={provider.name}
                        href={provider.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          !product.isAddableToBasket && idx === 0
                            ? 'bg-[#124C48] text-white hover:bg-[#0e3c39]'
                            : 'border border-[#124C48] bg-white text-[#124C48] hover:bg-[#E7EFEA]'
                        }`}
                      >
                        <span>
                          {getLocalizedText(provider.ctaLabel, lang)} ({provider.name})
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ))}

                    <button
                      type="button"
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="inline-flex min-h-[42px] items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-[#124C48] hover:bg-[#E7EFEA] whitespace-nowrap"
                    >
                      <span>{lang === AppLanguage.EN ? 'Details' : 'Details'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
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
