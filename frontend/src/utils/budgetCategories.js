import { normalizeCost } from './normalizeCost.js';

const CATEGORY_ICONS = {
  Video: 'movie',
  Music: 'music_note',
  Gaming: 'sports_esports',
  'Cloud Storage': 'cloud',
  Fitness: 'fitness_center',
  News: 'newspaper',
  Productivity: 'work',
  Food: 'restaurant',
  Other: 'category',
};

// Maps a subscription category to its Material Symbol icon name (matches old_frontend/budget/js/budget.js).
export function getCategoryIcon(category) {
  if (category === 'Cloud Services') return 'cloud';
  if (category === 'Design Tools') return 'draft';
  if (category === 'Marketing') return 'campaign';
  if (category === 'Development') return 'code';
  return CATEGORY_ICONS[category] || 'category';
}

// Aggregates normalized monthly spend per category, sorted descending, and flags categories with >1 subscription as leaks.
export function getCategoryBreakdown(subs) {
  const totalsByCategory = {};
  const countsByCategory = {};
  let monthlyTotal = 0;

  subs.forEach((sub) => {
    const category = sub.category || 'Other';
    const norm = normalizeCost(sub.cost, sub.cycle);
    monthlyTotal += norm;
    totalsByCategory[category] = (totalsByCategory[category] || 0) + norm;
    countsByCategory[category] = (countsByCategory[category] || 0) + 1;
  });

  const categories = Object.keys(totalsByCategory)
    .sort((a, b) => totalsByCategory[b] - totalsByCategory[a])
    .map((category) => ({
      category,
      total: totalsByCategory[category],
      isLeak: countsByCategory[category] > 1,
    }));

  return { monthlyTotal, categories };
}
