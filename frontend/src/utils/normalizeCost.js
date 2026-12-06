// Converts Weekly or Yearly subscription cost to a monthly equivalent (matches old_frontend/js/script.js).
export function normalizeCost(cost, cycle) {
  const c = parseFloat(cost);
  if (Number.isNaN(c)) return 0;
  if (cycle === 'Weekly') return c * 4.345;
  if (cycle === 'Yearly') return c / 12;
  return c; // Monthly
}
