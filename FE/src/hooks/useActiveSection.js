import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const CLICK_LOCK_MS = 1000;

// Tracks which section ID is currently active based on viewport position, with click lock for smooth scrolling.
export function useActiveSection(ids, { offset = 72 } = {}) {
  const idsKey = ids.join('|');
  const sectionIds = useMemo(() => (idsKey ? idsKey.split('|') : []), [idsKey]);
  const fallbackId = sectionIds[0] || 'overview';
  const [activeId, setActiveId] = useState(fallbackId);

  const lockUntilRef = useRef(0);
  const unlockTimerRef = useRef(null);
  const rafIdRef = useRef(null);

  const computeActiveId = useCallback(() => {
    let bestId = null;
    let bestTop = -Infinity;

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;

      const top = el.getBoundingClientRect().top;
      if (top <= offset && top > bestTop) {
        bestTop = top;
        bestId = id;
      }
    }

    return bestId || sectionIds[0] || 'overview';
  }, [sectionIds, offset]);

  const updateFromScroll = useCallback(() => {
    if (Date.now() < lockUntilRef.current) return;
    setActiveId(computeActiveId());
  }, [computeActiveId]);

  useEffect(() => {
    const scheduleUpdate = () => {
      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        updateFromScroll();
      });
    };

    // Sync initial state after mount (e.g. if loaded at a scrolled position).
    scheduleUpdate();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
        unlockTimerRef.current = null;
      }
    };
  }, [computeActiveId, updateFromScroll, idsKey]);

  // Immediately highlight clicked link and pause scroll-spy briefly while smooth scrolling passes intermediate sections.
  const setActiveFromClick = useCallback(
    (id) => {
      setActiveId(id);
      lockUntilRef.current = Date.now() + CLICK_LOCK_MS;

      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }
      unlockTimerRef.current = window.setTimeout(() => {
        unlockTimerRef.current = null;
        lockUntilRef.current = 0;
        setActiveId(computeActiveId());
      }, CLICK_LOCK_MS + 20);
    },
    [computeActiveId]
  );

  return [activeId, setActiveFromClick];
}
