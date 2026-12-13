import { useCurrency } from '../../hooks/useCurrency.js';

// Projected Annual Leak stat card (copied 1:1 from old_frontend/dashboard/dashboard.html).
export default function ProjectedLeakCard({ totalMonthlyLeak }) {
  const { formatMoney } = useCurrency();

  return (
    <div className="h-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] flex flex-col justify-between overflow-hidden relative">
      <div className="p-space-md border-b-2 border-on-surface flex items-center justify-between bg-tertiary-fixed">
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-tertiary text-lg">warning</span>
          <span className="font-label-md text-label-md uppercase tracking-wider text-on-tertiary-fixed font-bold">
            Projected Annual Leak
          </span>
        </div>
        <span className="px-2 py-0.5 bg-tertiary-container text-on-error font-label-sm text-label-sm rounded-full border border-on-surface">
          CRITICAL
        </span>
      </div>
      <div className="p-space-lg flex flex-col gap-1 bg-surface-container-lowest">
        <div
          className="font-tabular-stat text-tabular-stat text-tertiary font-bold"
          id="stat-projected-leak"
        >
          {formatMoney((totalMonthlyLeak || 0) * 12)}
        </div>
        <p className="font-body-sm text-body-sm font-semibold text-tertiary flex items-center gap-1">
          <span className="material-symbols-outlined text-sm">priority_high</span>
          Action recommended
        </p>
      </div>
    </div>
  );
}
