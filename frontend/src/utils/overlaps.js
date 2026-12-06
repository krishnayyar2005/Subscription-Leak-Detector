// Maps backend analysis overlaps to real subscription objects (matches old_frontend/js/script.js getOverlaps).
export function buildOverlaps(analysis, subs) {
  if (!analysis || !analysis.overlaps || !Array.isArray(analysis.overlaps.overlaps)) {
    return { overlaps: [], totalLeak: 0 };
  }

  const safeSubs = Array.isArray(subs) ? subs : [];
  const overlaps = [];
  analysis.overlaps.overlaps.forEach((entry) => {
    if (!entry) return;
    const redundant = Array.isArray(entry.redundant) ? entry.redundant : [];
    const rawItems = [entry.keep, ...redundant];
    const items = [];
    rawItems.forEach((item) => {
      if (!item) return;
      const matchedSub = safeSubs.find((s) => s.id === item.id);
      if (matchedSub) {
        items.push(matchedSub);
      }
    });

    if (items.length > 0) {
      overlaps.push({
        category: entry.category || 'Other',
        items,
        leak: entry.monthlyLeak || 0,
      });
    }
  });

  const totalLeak = analysis.overlaps.totalMonthlyLeak || 0;
  return { overlaps, totalLeak };
}
