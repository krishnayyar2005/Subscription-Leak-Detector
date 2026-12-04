import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth.js';

// Reads and persists the user's monthly budget cap (stored in USD under essara_budget_<userId>).
function readStoredBudget(userId) {
  if (!userId) return null;
  try {
    const raw = localStorage.getItem('essara_budget_' + userId);
    if (!raw) return null;
    const parsed = parseFloat(raw);
    return Number.isNaN(parsed) ? null : parsed;
  } catch {
    return null;
  }
}

export function useBudget() {
  const { user } = useAuth();
  const userId = user ? user.id : null;

  const [budget, setBudget] = useState(() => readStoredBudget(userId));

  // Sync if the logged-in user changes.
  useEffect(() => {
    setBudget(readStoredBudget(userId));
  }, [userId]);

  const saveBudget = useCallback(
    (valueUsd) => {
      setBudget(valueUsd);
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
