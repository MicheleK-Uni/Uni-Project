import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Heart,
  MapPin,
  Search,
  ShoppingCart,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GuideCategoryIcon, PersonaIcon, ProductIcon } from '../components/Icons';
import { ResilientImage, SiteFooter } from '../components/WelcomeMateComponents';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, formatEur, getLocalizedText, getProductKindLabel } from '../types/models';

export function HomePage() {
  const { uiState, selectPersona, addToBasket, toggleFavorite } = useWelcomeMate();
  const lang = uiState.language;
  const navigate = useNavigate();
  const [guideSearch, setGuideSearch] = useState('');

  const handleGuideSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = guideSearch.trim();
    navigate(trimmed ? `/guides?q=${encodeURIComponent(trimmed)}` : '/guides');
  };

  const completedCount = uiState.completedChecklistIds.length;
  const totalTasks = WelcomeMateCatalog.journeyPreviewTasks.length;
  const progressPercent = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Hero Welcome Card */}
      <section className="overflow-hidden rounded-3xl border border-[#D0DDD9] bg-white">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="relative min-h-[220px] lg:col-span-5 lg:min-h-[320px]">
            <ResilientImage
              src="/images/img_hero_worms.jpg"
              alt="Newcomers arriving in Worms, Germany"
              className="h-full w-full object-cover lg:absolute lg:inset-0"
              fallbackTitle="WelcomeMate Germany · Worms"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-semibold text-[#39847B]">
              {getLocalizedText(UiCopy.citySubtitle, lang)}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#124C48] sm:text-4xl">
              {getLocalizedText(UiCopy.brandTitle, lang)}
            </h1>
            <p className="mt-2 font-display text-lg font-semibold text-[#172B29] sm:text-xl">
              {getLocalizedText(UiCopy.tagline, lang)}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475E5B] sm:text-base">
              {lang === AppLanguage.EN
                ? 'Your unified newcomer guide and arrival marketplace for students, professionals and families moving to Worms, Germany.'
                : 'Dein zentraler Orientierungs-Hub und Starter-Marktplatz für Studierende, Fachkräfte und Familien in Worms, Deutschland.'}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate('/guides')}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48] whitespace-nowrap"
              >
                {getLocalizedText(UiCopy.heroExploreGuidesCta, lang)}
              </button>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border-[1.5px] border-[#124C48] bg-white px-5 py-2.5 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48] whitespace-nowrap"
              >
                {getLocalizedText(UiCopy.heroShopStarterCta, lang)}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Who WelcomeMate Serves */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#172B29] sm:text-2xl">
            {getLocalizedText(UiCopy.sectionWhoWeServeTitle, lang)}
          </h2>
          <p className="mt-1 text-sm text-[#475E5B]">
            {getLocalizedText(UiCopy.sectionWhoWeServeSubtitle, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WelcomeMateCatalog.personas.map((persona) => {
            const isSelected = uiState.selectedPersona === persona.id;
            return (
              <button
                key={persona.id}
                type="button"
                onClick={() => selectPersona(persona.id)}
                aria-pressed={isSelected}
                className={`flex flex-col items-start rounded-2xl p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48] ${
                  isSelected
                    ? 'border-2 border-[#124C48] bg-[#D7F0AC]'
                    : 'border border-[#D0DDD9] bg-white hover:border-[#39847B]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${
                      isSelected ? 'bg-[#124C48] text-white' : 'bg-[#EEF2EC] text-[#124C48]'
                    }`}
                  >
                    <PersonaIcon personaId={persona.id} className="h-5 w-5" />
                  </span>
                  {isSelected && (
                    <CheckCircle2
                      className="h-5 w-5 text-[#124C48]"
                      aria-label={getLocalizedText(UiCopy.profileSelectedBadge, lang)}
                    />
                  )}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-[#172B29]">
                  {getLocalizedText(persona.title, lang)}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475E5B]">
                  {getLocalizedText(persona.subtitle, lang)}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Newcomer Guide Categories */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#172B29] sm:text-2xl">
              {getLocalizedText(UiCopy.sectionGuideCategoriesTitle, lang)}
            </h2>
            <p className="mt-1 text-sm text-[#475E5B]">
              {getLocalizedText(UiCopy.sectionGuideCategoriesSubtitle, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/guides')}
            className="inline-flex min-h-[40px] items-center rounded-lg px-3 py-1.5 text-sm font-semibold text-[#124C48] hover:bg-[#E7EFEA] whitespace-nowrap shrink-0"
          >
            {getLocalizedText(UiCopy.viewAllGuides, lang)}
          </button>
        </div>

        <form onSubmit={handleGuideSearchSubmit} className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="home-guide-search" className="sr-only">
            {lang === AppLanguage.EN
              ? 'Search newcomer guides, topics and resources'
              : 'Ratgeber, Themen und Ressourcen durchsuchen'}
          </label>
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475E5B]"
              aria-hidden="true"
            />
            <input
              id="home-guide-search"
              type="search"
              value={guideSearch}
              onChange={(e) => setGuideSearch(e.target.value)}
              placeholder={
                lang === AppLanguage.EN
                  ? 'Search Worms guides, topics or portals (e.g. Anmeldung, WG, VRN, Doctolib)...'
                  : 'Suche nach Worms-Ratgebern, Themen oder Portalen (z. B. Anmeldung, WG, VRN, Doctolib)...'
              }
              className="w-full rounded-xl border border-[#D0DDD9] bg-white py-2.5 pl-10 pr-4 text-sm text-[#172B29] placeholder:text-[#475E5B]/80 focus:border-[#124C48] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#124C48] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap shrink-0"
          >
            {lang === AppLanguage.EN ? 'Search Guides' : 'Ratgeber suchen'}
          </button>
        </form>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WelcomeMateCatalog.guideCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => navigate(`/guide/${category.id}`)}
              className="flex flex-col items-start rounded-2xl border border-[#D0DDD9] bg-white p-4 text-left transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#39847B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7EFEA] text-[#124C48]">
                <GuideCategoryIcon categoryId={category.id} className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-[#172B29]">
                {getLocalizedText(category.title, lang)}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#475E5B]">
                {getLocalizedText(category.shortSummary, lang)}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* City Worms Spotlight */}
      <section className="overflow-hidden rounded-3xl border border-[#D0DDD9] bg-[#E7EFEA]">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="relative min-h-[200px] lg:col-span-5">
            <ResilientImage
              src="/images/img_worms_city.jpg"
              alt="Worms Rhine riverfront illustration"
              className="h-full w-full object-cover lg:absolute lg:inset-0"
              fallbackTitle="Worms, Germany"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-[#124C48]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold sm:text-xl">
                {getLocalizedText(UiCopy.sectionWormsSpotlightTitle, lang)}
              </h2>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#172B29] sm:text-base">
              {getLocalizedText(UiCopy.sectionWormsSpotlightBody, lang)}
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => navigate('/worms')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#124C48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e3c39] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48] whitespace-nowrap"
              >
                <span>{getLocalizedText(UiCopy.exploreWormsCta, lang)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Starter Essentials & Packages */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#172B29] sm:text-2xl">
              {getLocalizedText(UiCopy.sectionFeaturedShopTitle, lang)}
            </h2>
            <p className="mt-1 text-sm text-[#475E5B]">
              {getLocalizedText(UiCopy.sectionFeaturedShopSubtitle, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="inline-flex min-h-[40px] items-center rounded-lg px-3 py-1.5 text-sm font-semibold text-[#124C48] hover:bg-[#E7EFEA] whitespace-nowrap shrink-0"
          >
            {getLocalizedText(UiCopy.viewShopCta, lang)}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WelcomeMateCatalog.starterProducts.map((product) => {
            const isFavorite = uiState.favoriteProductIds.includes(product.id);
            const inBasketQty = uiState.basketQuantities[product.id] ?? 0;
            const externalAction =
              product.primaryExternalAction ??
              (product.externalProviders && product.externalProviders.length > 0
                ? {
                    url: product.externalProviders[0].url,
                    label: product.externalProviders[0].ctaLabel,
                  }
                : null);

            return (
              <article
                key={product.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D0DDD9] bg-white transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#39847B]"
              >
                <div>
                  {product.imageUrl ? (
                    <div className="relative h-36 w-full overflow-hidden border-b border-[#EEF2EC] bg-[#EEF2EC]">
                      <ResilientImage
                        src={product.imageUrl}
                        alt={getLocalizedText(product.title, lang)}
                        className="h-full w-full object-cover"
                        fallbackTitle={getLocalizedText(product.title, lang)}
                      />
                      <button
                        type="button"
                        onClick={() => toggleFavorite(product.id)}
                        className="absolute right-2.5 top-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#475E5B] shadow-sm transition-colors hover:bg-white"
                        aria-label={isFavorite ? 'Remove favorite' : 'Favorite'}
                        aria-pressed={isFavorite}
                      >
                        <Heart
                          className={`h-4 w-4 ${isFavorite ? 'fill-[#124C48] text-[#124C48]' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between px-4 pt-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2EC] text-[#124C48]">
                        <ProductIcon productId={product.id} className="h-5 w-5" />
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(product.id)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#475E5B] transition-colors hover:bg-[#EEF2EC]"
                        aria-label={isFavorite ? 'Remove favorite' : 'Favorite'}
                        aria-pressed={isFavorite}
                      >
                        <Heart
                          className={`h-5 w-5 ${isFavorite ? 'fill-[#124C48] text-[#124C48]' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}

                  <div className="p-4">
                    <p className="text-xs font-semibold text-[#39847B]">
                      {getProductKindLabel(product.productKind, lang)} ·{' '}
                      {getLocalizedText(product.categoryLabel, lang)}
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="mt-1.5 text-left text-sm font-semibold leading-snug text-[#172B29] hover:text-[#124C48]"
                    >
                      {getLocalizedText(product.title, lang)}
                    </button>

                    <p className="mt-1 truncate text-xs text-[#475E5B]">
                      {getLocalizedText(product.paymentTypeLabel, lang)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[#EEF2EC] px-4 py-3">
                  <span className="tabular-nums text-sm font-bold text-[#124C48]">
                    {formatEur(product.priceEur)}
                    {product.billingFrequency === 'monthly'
                      ? lang === AppLanguage.EN
                        ? ' / mo'
                        : ' / Monat'
                      : ''}
                  </span>
                  {product.isAddableToBasket ? (
                    <button
                      type="button"
                      onClick={() => addToBasket(product.id)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#124C48] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0e3c39] whitespace-nowrap"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {inBasketQty > 0
                          ? `${getLocalizedText(UiCopy.addedToBasketCta, lang)} (${inBasketQty})`
                          : getLocalizedText(UiCopy.addToBasketCta, lang)}
                      </span>
                    </button>
                  ) : (
                    externalAction && (
                      <a
                        href={externalAction.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#124C48] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0e3c39]"
                      >
                        <span>{getLocalizedText(externalAction.label, lang)}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    )
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* My Arrival Journey Teaser */}
      <section className="rounded-3xl border border-[#D0DDD9] bg-white p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-[#172B29] sm:text-xl">
            {getLocalizedText(UiCopy.sectionJourneyTeaserTitle, lang)}
          </h2>
          <span className="tabular-nums text-sm font-semibold text-[#124C48]">
            {completedCount} / {totalTasks}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-[#475E5B]">
          {getLocalizedText(UiCopy.sectionJourneyTeaserBody, lang)}
        </p>
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#EEF2EC]">
          <div
            className="h-full rounded-full bg-[#124C48] transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
            role="progressbar"
            aria-valuenow={completedCount}
            aria-valuemin={0}
            aria-valuemax={totalTasks}
          />
        </div>
        <div className="mt-4">
          <button
            type="button"
            onClick={() => navigate('/journey')}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#124C48] px-4 py-2 text-sm font-semibold text-[#124C48] transition-colors hover:bg-[#E7EFEA] whitespace-nowrap"
          >
            {getLocalizedText(UiCopy.openJourneyCta, lang)}
          </button>
        </div>
      </section>

      {/* Site Footer */}
      <SiteFooter
        language={lang}
        onAboutClick={() => navigate('/about')}
        onBasketClick={() => navigate('/basket')}
      />
    </div>
  );
}
