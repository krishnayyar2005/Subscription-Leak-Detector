import { useCallback, useEffect, useRef, useState } from 'react';
import {
  EMPTY_ANALYSIS,
  loadAnalysis,
  loadSubscriptions,
} from '../services/subscriptionService.js';

// Loads subscriptions and backend analysis in parallel with loading/error state, silent reload, and retry.
export function useSubscriptionData() {
  const [subs, setSubs] = useState([]);
  const [analysis, setAnalysis] = useState(EMPTY_ANALYSIS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    let cancelled = false;

    async function init() {
      const [subsRes, analysisRes] = await Promise.all([
        loadSubscriptions(),
        loadAnalysis(),
      ]);
      if (cancelled) return;

      setSubs(subsRes.data);
      setAnalysis(analysisRes.data);

      if (!subsRes.ok) {
        setError(subsRes.message);
      } else if (!analysisRes.ok) {
        setError(analysisRes.message);
      } else {
        setError('');
      }
      setLoading(false);
    }

    init();
    return () => {
      cancelled = true;
      isMountedRef.current = false;
    };
  }, []);

  // Silent refetch used after add/delete mutations so tables do not flicker back to a loading strip.
  const reload = useCallback(async () => {
    const [subsRes, analysisRes] = await Promise.all([
      loadSubscriptions(),
      loadAnalysis(),
    ]);
    if (!isMountedRef.current) return;

    if (subsRes.ok) setSubs(subsRes.data);
    if (analysisRes.ok) setAnalysis(analysisRes.data);

    if (!subsRes.ok) {
      setError(subsRes.message);
    } else if (!analysisRes.ok) {
      setError(analysisRes.message);
    } else {
      setError('');
    }
  }, []);

  // Explicit user retry: shows the loading strip again and clears any previous error.
  const retry = useCallback(async () => {
    setError('');
    setLoading(true);

    const [subsRes, analysisRes] = await Promise.all([
      loadSubscriptions(),
      loadAnalysis(),
    ]);
    if (!isMountedRef.current) return;

    setSubs(subsRes.data);
    setAnalysis(analysisRes.data);

    if (!subsRes.ok) {
      setError(subsRes.message);
    } else if (!analysisRes.ok) {
      setError(analysisRes.message);
    } else {
      setError('');
    }
    setLoading(false);
  }, []);

  return { subs, analysis, loading, error, reload, retry };
}
