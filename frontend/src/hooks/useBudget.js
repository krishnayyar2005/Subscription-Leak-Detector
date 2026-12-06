import { useCallback, useState } from 'react';
import { useAuth } from './useAuth.js';

// Reads and persists the user's monthly budget cap (stored in USD under essara_budget_<userId>).
function readStoredBudget(userId) {
  if (!userId) return null;
  try {
    const raw = localStorage.getItem('essara_budget_' + userId);
    if (!raw) return null;
    const parsed = parseFloat(raw);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function useBudget() {
  const { user } = useAuth();
  const userId = user ? user.id : null;

  // Store userId alongside the cached value so switching accounts reads the new user's budget without an effect.
  const [budgetState, setBudgetState] = useState(() => ({
    userId,
    value: readStoredBudget(userId),
  }));

  const budget =
    budgetState.userId === userId ? budgetState.value : readStoredBudget(userId);

  const saveBudget = useCallback(
    (valueUsd) => {
      setBudgetState({ userId, value: valueUsd });
      if (!userId) return;
      try {
        localStorage.setItem('essara_budget_' + userId, valueUsd.toString());
      } catch {
        // Ignore storage errors (e.g., private browsing).
      }
    },
    [userId]
  );

  return { budget, saveBudget };
}
