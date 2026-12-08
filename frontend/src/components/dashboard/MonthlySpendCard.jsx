import { useCurrency } from '../../hooks/useCurrency.js';

// Monthly Spend stat card (copied 1:1 from old_frontend/dashboard/dashboard.html).
export default function MonthlySpendCard({ monthlyTotal }) {
  const { formatMoney } = useCurrency();

  return (
    <div className="h-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] flex flex-col justify-between overflow-hidden">
      <div className="p-space-md border-b-2 border-on-surface flex items-center justify-between bg-surface-container-low">
        <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant font-bold">
          Monthly Spend
        </span>
        <span className="material-symbols-outlined text-on-surface-variant text-lg">
          credit_card
        </span>
      </div>
      <div className="p-space-lg flex flex-col gap-1">
        <div
          className="font-tabular-stat text-tabular-stat text-on-surface"
          id="stat-monthly-spend"
        >
          {formatMoney(monthlyTotal)}
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant" id="stat-annual-approx">
          {`≈ ${formatMoney(monthlyTotal * 12)}/yr`}
        </p>
      </div>
    </div>
  );
}
