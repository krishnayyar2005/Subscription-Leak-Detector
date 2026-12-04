import { useContext } from 'react';
import { CurrencyContext } from '../context/CurrencyContext.jsx';

// Convenience hook to access currency state and conversion helpers; guards against missing CurrencyProvider.
export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
}
