import { createContext, useCallback, useMemo, useState } from 'react';
import {
  CURRENCIES,
  CURRENCY_RATES,
  CURRENCY_SYMBOLS,
  formatMoney as formatMoneyUtil,
} from '../utils/currency.js';

export const CurrencyContext = createContext(null);

const CURRENCY_STORAGE_KEY = 'essara_currency';

function loadInitialCurrency() {
  try {
    const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
    return CURRENCIES.includes(saved) ? saved : 'USD';
  } catch {
    return 'USD';
  }
}

// Manages the user's display currency and base-USD conversion helpers across all app pages.
export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState(loadInitialCurrency);

  const setCurrency = useCallback((code) => {
    if (!CURRENCIES.includes(code)) return;
    setCurrencyState(code);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, code);
    } catch {
      // Ignore storage errors (e.g., private browsing).
    }
  }, []);

  const rate = CURRENCY_RATES[currency];
  const symbol = CURRENCY_SYMBOLS[currency];

  const formatMoney = useCallback(
    (amountUsd) => formatMoneyUtil(amountUsd, currency),
    [currency]
  );

  // Convert user-entered display currency back into base USD before sending to the backend.
  const toBase = useCallback((amountEntered) => amountEntered / rate, [rate]);

  // Convert base USD from the backend into the active display currency.
  const fromBase = useCallback((amountUsd) => amountUsd * rate, [rate]);

  // Memoize context value so consumers only re-render when the selected currency changes.
  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      rate,
      symbol,
      formatMoney,
      toBase,
      fromBase,
    }),
    [currency, setCurrency, rate, symbol, formatMoney, toBase, fromBase]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}
