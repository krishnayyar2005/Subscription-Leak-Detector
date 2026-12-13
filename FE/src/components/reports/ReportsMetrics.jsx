import { useBudget } from '../../hooks/useBudget.js';
import { useCurrency } from '../../hooks/useCurrency.js';

const PERIOD_DAYS = {
  Monthly: '30 Days',
  Quarterly: '90 Days',
  Yearly: '365 Days',
};

const PERIOD_SUFFIX = {
  Monthly: '/mo',
  Quarterly: '/qtr',
  Yearly: '/yr',
};

// Totals & high-level metric tiles on the Reports page.
export default function ReportsMetrics({ monthlyTotal, period = 'Monthly', multiplier = 1 }) {
  const { formatMoney } = useCurrency();
  const { budget } = useBudget();
  const periodTotal = (monthlyTotal || 0) * multiplier;
  const suffix = PERIOD_SUFFIX[period] || '/mo';
  const hasBudget = budget !== null && budget !== undefined;
  const variance = hasBudget ? ((monthlyTotal || 0) - budget) * multiplier : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg items-stretch">
      {/* Period Total Card */}
      <div className="h-full bg-surface-container-lowest rounded-xl p-space-lg flex flex-col justify-between gap-space-md relative overflow-hidden group border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)]">
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-surface-container rounded-full opacity-60 pointer-events-none"></div>
        <div className="flex items-center justify-between">
          <span className="font-label-md text-label-md uppercase tracking-wide text-on-surface-variant flex items-center gap-1.5">
            <span className="material-symbols-outlined text-base text-primary">calendar_month</span>
            {`${period} Total`}
          </span>
          <span className="px-2 py-0.5 bg-surface-container-high rounded-full font-label-sm text-label-sm text-on-surface border border-on-surface">
            {PERIOD_DAYS[period] || '30 Days'}
          </span>
        </div>
        <div>
          <div
            className="font-tabular-stat text-tabular-stat text-on-surface tracking-tight group-hover:text-primary transition-colors"
            id="reports-monthly-total"
          >
            {formatMoney(periodTotal)}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            Direct card autopay &amp; corporate credit
          </p>
        </div>
        <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden border border-on-surface">
          <div className="h-full bg-primary-container rounded-full" style={{ width: '100%' }}></div>
        </div>
      </div>

      {/* Annualized Total Card */}
      <div className="h-full bg-surface-container-lowest rounded-xl p-space-lg flex flex-col justify-between gap-space-md relative overflow-hidden group border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)]">
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-surface-container-high rounded-full opacity-60 pointer-events-none"></div>
        <div className="flex items-center justify-between">
          <span className="font-label-md text-label-md uppercase tracking-wide text-on-surface-variant flex items-center gap-1.5">
            <span className="material-symbols-outlined text-base text-secondary">trending_up</span>
            Annual Total (Run-rate)
          </span>
          <span className="px-2 py-0.5 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm rounded-full border border-secondary">
            Projected
          </span>
        </div>
        <div>
          <div
            className="font-tabular-stat text-tabular-stat text-on-surface tracking-tight group-hover:text-secondary transition-colors"
            id="reports-annual-total"
          >
            {formatMoney(monthlyTotal * 12)}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            Estimated annual recurring SaaS footprint
          </p>
        </div>
        <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden border border-on-surface">
          <div className="h-full bg-secondary rounded-full" style={{ width: '100%' }}></div>
        </div>
      </div>

      {/* Comparative Quarter Variance with Playful Geometric Badge (static placeholder) */}
      <div className="h-full bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between gap-space-md relative overflow-hidden border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)]">
        <div className="flex items-center justify-between">
          <span className="font-label-md text-label-md uppercase tracking-wide text-on-surface-variant">
            Variance Analysis
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant font-mono">
            Q2 → Q3
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {/* Playful geometric badge */}
          <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 bg-tertiary-container text-on-tertiary rounded-lg border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)]">
            <span className="material-symbols-outlined text-base animate-pulse">north_east</span>
            <span className="font-headline-sm text-headline-sm leading-none">
              +12% vs prior quarter
            </span>
          </div>
          <div className="font-body-md text-body-md text-on-surface-variant mt-1">
            Driven by 2 new compute clusters in AWS and mid-tier design seats.
          </div>
        </div>
        <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-on-surface-variant font-label-sm text-label-sm">
          <span>
            {hasBudget ? `Target Cap: ${formatMoney(budget * multiplier)}${suffix}` : 'No budget set'}
          </span>
          {hasBudget ? (
            variance > 0 ? (
              <span className="text-tertiary font-bold">
                {`+${formatMoney(variance)} over target`}
              </span>
            ) : (
              <span className="text-secondary font-bold">
                {`${formatMoney(Math.abs(variance))} under target`}
              </span>
            )
          ) : (
            <span className="text-on-surface-variant">Set a budget on the Budget page</span>
          )}
        </div>
      </div>
    </div>
  );
}
