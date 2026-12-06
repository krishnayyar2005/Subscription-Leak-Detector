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

  useEffect(() => {
    let cancelled = false;

    async function init() {
      const [nextSubs, nextAnalysis] = await Promise.all([
        fetchSubscriptions(),
        fetchAnalysis(),
      ]);
      if (cancelled) return;
      setSubs(nextSubs);
      setAnalysis(nextAnalysis);
      setLoading(false);
    }

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  const reload = useCallback(async () => {
    const [nextSubs, nextAnalysis] = await Promise.all([
      fetchSubscriptions(),
      fetchAnalysis(),
    ]);
    setSubs(nextSubs);
    setAnalysis(nextAnalysis);
    setLoading(false);
  }, []);

  return { subs, analysis, loading, reload };
}
