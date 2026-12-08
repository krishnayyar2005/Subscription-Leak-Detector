import { useCurrency } from '../../hooks/useCurrency.js';

// 3-card summary row on the Overlaps page (copied 1:1 from old_frontend/overlaps/index.html & js/script.js).
export default function OverlapsStats({ groupCount, totalLeak }) {
  const { formatMoney } = useCurrency();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg items-stretch">
      {/* Stat 1: Groups Detected */}
      <div className="h-full bg-surface-container-lowest rounded-xl p-space-lg flex flex-col justify-between relative overflow-hidden border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)]">
        <div className="flex items-center justify-between pb-space-sm border-b-2 border-on-surface">
          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
            Cluster Detection
          </span>
          <span className="p-1 rounded bg-surface-container text-primary border border-on-surface">
            <span className="material-symbols-outlined text-lg">stacks</span>
          </span>
        </div>
        <div className="mt-space-md">
          <div className="font-tabular-stat text-tabular-stat text-on-surface">
            <span id="stat-active-groups">{groupCount}</span> Groups
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
            Active overlapping utility categories
          </p>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center gap-1.5 text-primary">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="font-label-sm text-label-sm font-semibold uppercase tracking-wide">
            Live sync active
          </span>
        </div>
      </div>

      {/* Stat 2: Total Leak */}
      <div className="h-full bg-surface-container-lowest rounded-xl p-space-lg flex flex-col justify-between relative overflow-hidden border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)]">
        <div className="flex items-center justify-between pb-space-sm border-b-2 border-on-surface">
          <span className="font-label-md text-label-md text-on-tertiary-container uppercase tracking-wider">
            Total Monthly Leak
          </span>
          <span className="p-1 rounded bg-error-container text-tertiary border border-on-surface">
            <span className="material-symbols-outlined text-lg">warning</span>
          </span>
        </div>
        <div className="mt-space-md">
          <div className="font-tabular-stat text-tabular-stat text-tertiary">
            <span id="stat-total-leak">{formatMoney(totalLeak * 12)}</span>{' '}
            <span className="font-headline-sm text-headline-sm text-on-surface-variant">/yr</span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
            Directly actionable redundancy bleeding from main card
          </p>
        </div>
        <div className="mt-space-md inline-flex items-center gap-space-xs px-2 py-0.5 rounded-full bg-error-container text-on-error-container w-fit border border-on-error-container">
          <span className="material-symbols-outlined text-sm">trending_up</span>
          <span className="font-label-sm text-label-sm font-bold">Priority Resolution</span>
        </div>
      </div>

      {/* Stat 3: Savings Target */}
      <div className="h-full bg-surface-container-lowest rounded-xl p-space-lg flex flex-col justify-between relative overflow-hidden border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)]">
        <div className="flex items-center justify-between pb-space-sm border-b-2 border-on-surface">
          <span className="font-label-md text-label-md text-on-secondary-container uppercase tracking-wider">
            Annual Opportunity
          </span>
          <span className="p-1 rounded bg-secondary-container text-secondary border border-on-surface">
            <span className="material-symbols-outlined text-lg">savings</span>
          </span>
        </div>
        <div className="mt-space-md">
          <div className="font-tabular-stat text-tabular-stat text-secondary">
            <span id="stat-savings-target">{formatMoney(totalLeak * 12 * 0.8)}</span>{' '}
            <span className="font-headline-sm text-headline-sm text-on-surface-variant">/yr</span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
            Cumulative annual savings if marked tools are pruned
          </p>
        </div>
        <div className="mt-space-md inline-flex items-center gap-space-xs px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed border border-secondary">
          <span className="material-symbols-outlined text-sm">check_circle</span>
          <span className="font-label-sm text-label-sm font-bold">100% safe to cut</span>
        </div>
      </div>
    </div>
  );
}
