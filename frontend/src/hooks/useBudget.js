import { useContext } from 'react';
import { BudgetContext } from '../context/contexts.js';

// Convenience hook to access the user's monthly budget (USD) and save action; guards against missing BudgetProvider.
export function useBudget() {
  const ctx = useContext(BudgetContext);
  if (!ctx) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return ctx;
}
