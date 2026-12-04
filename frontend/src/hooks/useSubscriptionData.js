import { useCallback, useEffect, useState } from 'react';
import {
  EMPTY_ANALYSIS,
  fetchAnalysis,
  fetchSubscriptions,
} from '../services/subscriptionService.js';

// Loads subscriptions and backend analysis in parallel; reused across dashboard and feature pages.
export function useSubscriptionData() {
  const [subs, setSubs] = useState([]);
  const [analysis, setAnalysis] = useState(EMPTY_ANALYSIS);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async (isCancelled = () => false) => {
    setLoading(true);
    const [nextSubs, nextAnalysis] = await Promise.all([
      fetchSubscriptions(),
      fetchAnalysis(),
    ]);
    if (isCancelled()) return;
    setSubs(nextSubs);
    setAnalysis(nextAnalysis);
    setLoading(false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadData(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, [loadData]);

  const reload = useCallback(() => loadData(), [loadData]);

  return { subs, analysis, loading, reload };
}
