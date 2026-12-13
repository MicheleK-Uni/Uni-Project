import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckSquare,
  HelpCircle,
  Home,
  MapPin,
  ShoppingBag,
  ShoppingCart,
  X,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useWelcomeMate } from '../context/WelcomeMateContext';
import { UiCopy } from '../data/stringsCatalog';
import { AppLanguage, getLocalizedText } from '../types/models';
import { ResilientImage, SiteFooter } from './WelcomeMateComponents';

const TOP_LEVEL_PATHS = ['/', '/guides', '/worms', '/shop', '/journey'];

export function Layout({ children }: { children: React.ReactNode }) {
  const { uiState, totalBasketItems, setLanguage, toastMessage, dismissToast } = useWelcomeMate();
  const lang = uiState.language;
  const location = useLocation();
  const navigate = useNavigate();

  const isTopLevel = TOP_LEVEL_PATHS.includes(location.pathname);

  const pageTitle = (() => {
    const p = location.pathname;
    if (p === '/') return null;
    if (p === '/guides' || p.startsWith('/guide/')) return getLocalizedText(UiCopy.navGuides, lang);
    if (p === '/worms') return getLocalizedText(UiCopy.navWorms, lang);
    if (p === '/journey') return getLocalizedText(UiCopy.navJourney, lang);
    if (p === '/shop' || p.startsWith('/product/')) return getLocalizedText(UiCopy.navShop, lang);
    if (p === '/basket') return getLocalizedText(UiCopy.navBasket, lang);
    if (p === '/checkout') return lang === AppLanguage.EN ? 'Checkout Summary' : 'Checkout-Übersicht';
    if (p === '/order-confirmation') return lang === AppLanguage.EN ? 'Order Confirmation' : 'Bestellbestätigung';
    if (p === '/about') return getLocalizedText(UiCopy.navAbout, lang);
    if (p === '/legal-notice') return lang === AppLanguage.EN ? 'Legal Notice' : 'Impressum';
    if (p === '/terms') return lang === AppLanguage.EN ? 'Terms & Conditions' : 'AGB';
    return null;
  })();

  const navItems = [
    { path: '/', label: getLocalizedText(UiCopy.navHome, lang), icon: Home },
    { path: '/guides', label: getLocalizedText(UiCopy.navGuides, lang), icon: BookOpen },
    { path: '/worms', label: getLocalizedText(UiCopy.navWorms, lang), icon: MapPin },
    { path: '/shop', label: getLocalizedText(UiCopy.navShop, lang), icon: ShoppingBag },
    { path: '/journey', label: getLocalizedText(UiCopy.navJourney, lang), icon: CheckSquare },
  ];

  const isNavActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/guides') return location.pathname === '/guides' || location.pathname.startsWith('/guide/');
    if (path === '/shop') return location.pathname === '/shop' || location.pathname.startsWith('/product/');
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-[#F7F8F4] text-[#172B29] flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#D0DDD9] bg-[#F7F8F4]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Brand or Back Navigation */}
          <div className="flex items-center gap-3 shrink-0">
            {!isTopLevel ? (
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#124C48] transition-colors hover:bg-[#E7EFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48]"
                aria-label={getLocalizedText(UiCopy.backLabel, lang)}
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : (
              <Link to="/" className="shrink-0">
                <ResilientImage
                  src={`${import.meta.env.BASE_URL}images/ic_welcomemate_logo.jpg`}
                  alt="WelcomeMate Germany logo"
                  className="h-9 w-9 rounded-xl object-cover border border-[#D0DDD9]"
                  fallbackTitle="WM"
                  loading="eager"
                />
              </Link>
            )}
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-[#172B29] whitespace-nowrap shrink-0"
            >
              {pageTitle ?? getLocalizedText(UiCopy.brandTitle, lang)}
            </Link>
          </div>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = isNavActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 ${
                    active
                      ? 'border-[#124C48] text-[#124C48] font-semibold'
                      : 'border-transparent text-[#475E5B] hover:text-[#172B29]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language Switch, Support/FAQ & Basket */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              className="inline-flex items-center rounded-full border border-[#D0DDD9] bg-[#EEF2EC] p-0.5"
              role="group"
              aria-label="Language switch"
            >
              {([AppLanguage.EN, AppLanguage.DE] as const).map((option) => {
                const selected = lang === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setLanguage(option)}
                    className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#124C48] text-white'
                        : 'text-[#475E5B] hover:text-[#172B29]'
                    }`}
                  >
                    {option.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <Link
              to="/about"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#124C48] transition-colors hover:bg-[#E7EFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48] shrink-0"
              aria-label={getLocalizedText(UiCopy.navAbout, lang)}
              title={getLocalizedText(UiCopy.navAbout, lang)}
            >
              <HelpCircle className="h-5 w-5" aria-hidden="true" />
            </Link>

            <Link
              to="/basket"
              className="relative inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#124C48] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0e3c39] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124C48] whitespace-nowrap shrink-0"
              aria-label={getLocalizedText(UiCopy.navBasket, lang)}
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{lang === AppLanguage.EN ? 'Basket' : 'Warenkorb'}</span>
              {totalBasketItems > 0 && (
                <span className="tabular-nums rounded-full bg-[#D7F0AC] px-1.5 py-0.5 text-[11px] font-bold text-[#172B29]">
                  {totalBasketItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>

      {/* Global Site Footer */}
      <div className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6 md:pb-10">
        <SiteFooter
          language={lang}
          onAboutClick={() => navigate('/about')}
          onBasketClick={() => navigate('/basket')}
        />
      </div>

      {/* Mobile Bottom Navigation */}
      {isTopLevel && (
        <nav
          className="fixed bottom-0 inset-x-0 z-40 border-t border-[#D0DDD9] bg-white md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="grid grid-cols-5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isNavActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 py-1.5 text-[11px] font-medium transition-colors ${
                    active ? 'text-[#124C48] font-semibold' : 'text-[#475E5B]'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="max-w-full truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      {/* Toast / Snackbar Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 z-50 flex items-center gap-3 rounded-2xl border border-[#124C48]/20 bg-[#172B29] px-4 py-3 text-sm font-medium text-white shadow-lg md:bottom-6"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={dismissToast}
            className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
