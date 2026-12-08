import { useCurrency } from '../../hooks/useCurrency.js';
import { normalizeCost } from '../../utils/normalizeCost.js';

// Single subscription row inside the directory table (copied 1:1 from old_frontend/js/script.js renderSubscriptions).
export default function SubscriptionRow({ sub, isRedundant, onDelete }) {
  const { formatMoney } = useCurrency();

  return (
    <tr className="data-table-row">
      <td className="py-space-md px-space-md align-middle">
        <div className="flex items-center gap-space-md">
          <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg border-2 border-on-surface bg-surface-container-low">
            <span className="material-symbols-outlined text-primary text-xl">category</span>
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-title-md text-title-md text-on-surface font-bold truncate">
              {sub.name}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant border border-on-surface font-label-sm text-label-sm uppercase">
                {sub.category}
              </span>
              {isRedundant && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-error-container text-on-error-container border border-error font-label-sm text-label-sm uppercase">
                  <span className="material-symbols-outlined text-xs">warning</span> Redundant
                </span>
              )}
            </div>
          </div>
        </div>
      </td>
      <td className="py-space-md px-space-md align-middle font-body-md text-body-md text-on-surface whitespace-nowrap">
        {sub.cycle}
      </td>
      <td className="py-space-md px-space-md align-middle font-body-md text-body-md text-on-surface-variant whitespace-nowrap">
        {sub.date}
      </td>
      <td className="py-space-md px-space-md align-middle text-right font-tabular-stat text-title-md text-on-surface whitespace-nowrap">
        {formatMoney(normalizeCost(sub.cost, sub.cycle))}
      </td>
      <td className="py-space-md px-space-md align-middle text-center">
        <div className="inline-flex items-center justify-center">
          <button
            type="button"
            aria-label={`Delete ${sub.name}`}
            className="p-2 border-2 border-on-surface rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-error-container hover:text-on-error-container hover:border-error transition-colors"
            onClick={() => onDelete(sub)}
          >
            <span className="material-symbols-outlined text-lg leading-none block">delete</span>
          </button>
        </div>
      </td>
    </tr>
  );
}
