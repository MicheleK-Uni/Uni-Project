import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { WelcomeMateCatalog } from '../data/welcomeMateCatalog';
import { AppLanguage, PersonaId, type WelcomeMateUiState } from '../types/models';

const STORAGE_KEY = 'welcomemate_prefs_v1';
const DEMO_PHYSICAL_SHIPPING_EUR = 4.9;

const DEFAULT_STATE: WelcomeMateUiState = {
  language: AppLanguage.EN,
  selectedPersona: null,
  basketQuantities: {},
  favoriteProductIds: [],
  completedChecklistIds: [],
  completedGuideChecklistIds: [],
  lastSimulatedOrderRef: null,
};

function loadInitialState(): WelcomeMateUiState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<WelcomeMateUiState>;

    const language = parsed.language === AppLanguage.DE ? AppLanguage.DE : AppLanguage.EN;
    const validPersona = Object.values(PersonaId).includes(parsed.selectedPersona as PersonaId)
      ? (parsed.selectedPersona as PersonaId)
      : null;

    const basketQuantities: Record<string, number> = {};
    if (parsed.basketQuantities && typeof parsed.basketQuantities === 'object') {
      for (const [k, v] of Object.entries(parsed.basketQuantities)) {
        const product = WelcomeMateCatalog.starterProducts.find((p) => p.id === k);
        if (product && typeof v === 'number' && Number.isInteger(v) && v > 0) {
          basketQuantities[k] = v;
        }
      }
    }

    const favoriteProductIds = Array.isArray(parsed.favoriteProductIds)
      ? parsed.favoriteProductIds.filter((id): id is string => typeof id === 'string')
      : [];

    const completedChecklistIds = Array.isArray(parsed.completedChecklistIds)
      ? parsed.completedChecklistIds.filter((id): id is string => typeof id === 'string')
      : [];

    const completedGuideChecklistIds = Array.isArray(parsed.completedGuideChecklistIds)
      ? parsed.completedGuideChecklistIds.filter((id): id is string => typeof id === 'string')
      : [];

    const lastSimulatedOrderRef =
      typeof parsed.lastSimulatedOrderRef === 'string' ? parsed.lastSimulatedOrderRef : null;

    return {
      language,
      selectedPersona: validPersona,
      basketQuantities,
      favoriteProductIds,
      completedChecklistIds,
      completedGuideChecklistIds,
      lastSimulatedOrderRef,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface WelcomeMateContextValue {
  uiState: WelcomeMateUiState;
  totalBasketItems: number;
  oneTimeSubtotalEur: number;
  monthlySubtotalEur: number;
  hasPhysicalShippingItems: boolean;
  demoShippingEur: number;
  oneTimeTotalWithShippingEur: number;
  toastMessage: string | null;
  dismissToast: () => void;
  setLanguage: (language: AppLanguage) => void;
  selectPersona: (personaId: PersonaId) => void;
  addToBasket: (productId: string) => void;
  updateBasketQuantity: (productId: string, quantity: number) => void;
  toggleFavorite: (productId: string) => void;
  toggleChecklistTask: (taskId: string) => void;
  toggleGuideChecklistItem: (itemId: string) => void;
  placeSimulatedOrder: () => string;
}

const WelcomeMateContext = createContext<WelcomeMateContextValue | undefined>(undefined);

export function WelcomeMateProvider({ children }: { children: React.ReactNode }) {
  const [uiState, setUiState] = useState<WelcomeMateUiState>(loadInitialState);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(uiState));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [uiState]);

  useEffect(() => {
    document.documentElement.lang = uiState.language;
  }, [uiState.language]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalBasketItems = useMemo(
    () => Object.values(uiState.basketQuantities).reduce((sum, qty) => sum + qty, 0),
    [uiState.basketQuantities],
  );

  const basketTotals = useMemo(() => {
    let oneTimeSubtotalEur = 0;
    let monthlySubtotalEur = 0;
    let hasPhysicalShippingItems = false;

    for (const [productId, qty] of Object.entries(uiState.basketQuantities)) {
      if (qty <= 0) continue;
      const product = WelcomeMateCatalog.starterProducts.find((p) => p.id === productId);
      if (!product) continue;

      if (product.billingFrequency === 'monthly') {
        monthlySubtotalEur += product.priceEur * qty;
      } else {
        oneTimeSubtotalEur += product.priceEur * qty;
      }

      if (product.requiresShipping) {
        hasPhysicalShippingItems = true;
      }
    }

    const demoShippingEur = hasPhysicalShippingItems ? DEMO_PHYSICAL_SHIPPING_EUR : 0;
    const oneTimeTotalWithShippingEur = oneTimeSubtotalEur + demoShippingEur;

    return {
      oneTimeSubtotalEur,
      monthlySubtotalEur,
      hasPhysicalShippingItems,
      demoShippingEur,
      oneTimeTotalWithShippingEur,
    };
  }, [uiState.basketQuantities]);

  const setLanguage = useCallback((language: AppLanguage) => {
    setUiState((prev) => ({ ...prev, language }));
  }, []);

  const selectPersona = useCallback((personaId: PersonaId) => {
    setUiState((prev) => ({ ...prev, selectedPersona: personaId }));
  }, []);

  const addToBasket = useCallback((productId: string) => {
    const product = WelcomeMateCatalog.starterProducts.find((p) => p.id === productId);
    if (!product) return;

    setUiState((prev) => {
      const currentQty = prev.basketQuantities[productId] ?? 0;
      const msg =
        prev.language === AppLanguage.EN
          ? 'Added to basket'
          : 'In den Warenkorb gelegt';
      setToastMessage(msg);
      return {
        ...prev,
        basketQuantities: {
          ...prev.basketQuantities,
          [productId]: currentQty + 1,
        },
      };
    });
  }, []);

  const updateBasketQuantity = useCallback((productId: string, quantity: number) => {
    setUiState((prev) => {
      const nextBasket = { ...prev.basketQuantities };
      if (quantity <= 0) {
        delete nextBasket[productId];
      } else {
        nextBasket[productId] = quantity;
      }
      return {
        ...prev,
        basketQuantities: nextBasket,
      };
    });
  }, []);

  const toggleFavorite = useCallback((productId: string) => {
    setUiState((prev) => {
      const exists = prev.favoriteProductIds.includes(productId);
      const nextFavs = exists
        ? prev.favoriteProductIds.filter((id) => id !== productId)
        : [...prev.favoriteProductIds, productId];
      return {
        ...prev,
        favoriteProductIds: nextFavs,
      };
    });
  }, []);

  const toggleChecklistTask = useCallback((taskId: string) => {
    setUiState((prev) => {
      const exists = prev.completedChecklistIds.includes(taskId);
      const nextTasks = exists
        ? prev.completedChecklistIds.filter((id) => id !== taskId)
        : [...prev.completedChecklistIds, taskId];
      return {
        ...prev,
        completedChecklistIds: nextTasks,
      };
    });
  }, []);

  const toggleGuideChecklistItem = useCallback((itemId: string) => {
    setUiState((prev) => {
      const exists = prev.completedGuideChecklistIds.includes(itemId);
      const nextItems = exists
        ? prev.completedGuideChecklistIds.filter((id) => id !== itemId)
        : [...prev.completedGuideChecklistIds, itemId];
      return {
        ...prev,
        completedGuideChecklistIds: nextItems,
      };
    });
  }, []);

  const placeSimulatedOrder = useCallback(() => {
    const code = (Math.abs(Date.now()) % 90000) + 10000;
    const orderRef = `WM-${code}`;
    setUiState((prev) => ({
      ...prev,
      basketQuantities: {},
      lastSimulatedOrderRef: orderRef,
    }));
    return orderRef;
  }, []);

  const dismissToast = useCallback(() => setToastMessage(null), []);

  const value = useMemo<WelcomeMateContextValue>(
    () => ({
      uiState,
      totalBasketItems,
      oneTimeSubtotalEur: basketTotals.oneTimeSubtotalEur,
      monthlySubtotalEur: basketTotals.monthlySubtotalEur,
      hasPhysicalShippingItems: basketTotals.hasPhysicalShippingItems,
      demoShippingEur: basketTotals.demoShippingEur,
      oneTimeTotalWithShippingEur: basketTotals.oneTimeTotalWithShippingEur,
      toastMessage,
      dismissToast,
      setLanguage,
      selectPersona,
      addToBasket,
      updateBasketQuantity,
      toggleFavorite,
      toggleChecklistTask,
      toggleGuideChecklistItem,
      placeSimulatedOrder,
    }),
    [
      uiState,
      totalBasketItems,
      basketTotals,
      toastMessage,
      dismissToast,
      setLanguage,
      selectPersona,
      addToBasket,
      updateBasketQuantity,
      toggleFavorite,
      toggleChecklistTask,
      toggleGuideChecklistItem,
      placeSimulatedOrder,
    ],
  );

  return <WelcomeMateContext.Provider value={value}>{children}</WelcomeMateContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWelcomeMate(): WelcomeMateContextValue {
  const ctx = useContext(WelcomeMateContext);
  if (!ctx) {
    throw new Error('useWelcomeMate must be used within a WelcomeMateProvider');
  }
  return ctx;
}
