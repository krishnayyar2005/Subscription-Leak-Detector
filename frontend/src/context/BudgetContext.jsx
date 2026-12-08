import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { fetchBudget, updateBudget } from '../services/budgetService.js';
import { BudgetContext } from './contexts.js';

function readLocalBudget(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = parseFloat(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
}

function removeLocalBudget(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage errors (e.g., private browsing).
  }
}

// Provides the authenticated user's monthly budget (stored in USD on the backend) and async save action.
export function BudgetProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const userId = isAuthenticated && user?.id ? user.id : null;

  const [state, setState] = useState({
    userId: null,
    budget: null,
    loading: false,
  });

  const userIdRef = useRef(userId);
  useEffect(() => {
    userIdRef.current = userId;
  }, [userId]);

  useEffect(() => {
    if (!userId) return undefined;

    let cancelled = false;

    async function load() {
      const res = await fetchBudget();
      if (cancelled) return;

      if (!res.ok) {
        console.error('fetchBudget error:', res.message);
        setState({ userId, budget: null, loading: false });
        return;
      }

      // One-time migration from the legacy browser-only essara_budget_<userId> key.
      const localKey = 'essara_budget_' + userId;
      let finalBudget = res.budget;

      if (finalBudget !== null) {
        // Server already has a saved budget: server wins and stale local key is cleaned up.
        removeLocalBudget(localKey);
      } else {
        const localVal = readLocalBudget(localKey);
        if (localVal !== null) {
          const migrateRes = await updateBudget(localVal);
          if (cancelled) return;
          if (migrateRes.ok) {
            finalBudget = migrateRes.budget;
            removeLocalBudget(localKey);
          }
          // If migration fails, keep the local key so the next load can retry.
        }
      }

      setState({ userId, budget: finalBudget, loading: false });
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const budget = userId && state.userId === userId ? state.budget : null;
  const loading = userId ? state.userId !== userId || state.loading : false;

  const saveBudget = useCallback(
    async (valueUsd) => {
      try {
        const result = await updateBudget(valueUsd);
        if (result.ok && userId && userIdRef.current === userId) {
          setState({ userId, budget: result.budget, loading: false });
        }
        return result;
      } catch {
        return { ok: false, message: 'Failed to save budget' };
      }
    },
    [userId]
  );

  const value = useMemo(
    () => ({ budget, loading, saveBudget }),
    [budget, loading, saveBudget]
  );

  return <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>;
}
