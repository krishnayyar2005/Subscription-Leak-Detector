// Maps backend analysis overlaps to real subscription objects (matches old_frontend/js/script.js getOverlaps).
export function buildOverlaps(analysis, subs) {
  if (!analysis || !analysis.overlaps || !analysis.overlaps.overlaps) {
    return { overlaps: [], totalLeak: 0 };
  }

  const overlaps = [];
  analysis.overlaps.overlaps.forEach((entry) => {
    const rawItems = [entry.keep, ...(entry.redundant || [])];
    const items = [];
    rawItems.forEach((item) => {
      if (!item) return;
      const matchedSub = subs.find((s) => s.id === item.id);
      if (matchedSub) {
        items.push(matchedSub);
      }
    });

    if (items.length > 0) {
      overlaps.push({
        category: entry.category,
        items,
        leak: entry.monthlyLeak,
      });
    }
  });

  const totalLeak = analysis.overlaps.totalMonthlyLeak || 0;
  return { overlaps, totalLeak };
}
