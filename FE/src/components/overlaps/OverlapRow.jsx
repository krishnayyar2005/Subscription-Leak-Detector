import { useCurrency } from '../../hooks/useCurrency.js';
import { normalizeCost } from '../../utils/normalizeCost.js';

// Single row inside an overlap cluster table (copied 1:1 from old_frontend/js/script.js renderOverlaps).
export default function OverlapRow({ item, isKept, onDelete }) {
  const { formatMoney } = useCurrency();

  return (
    <tr
      className={`transition-colors ${
        !isKept ? 'bg-error-container/20 hover:bg-error-container/30' : 'hover:bg-surface-container-low'
      }`}
    >
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <div
            className={`w-6 h-6 rounded bg-surface-variant flex items-center justify-center font-display text-xs font-bold ${
              !isKept ? 'text-error' : 'text-primary'
            }`}
          >
            {`${(item.name || '').charAt(0)}`}
          </div>
          <span className="font-body-sm text-body-sm font-semibold">{item.name}</span>
        </div>
      </td>
      <td className="py-3 px-4 font-body-sm text-body-sm">{item.cycle}</td>
      <td className="py-3 px-4 font-body-sm text-body-sm">{item.date}</td>
      <td className="py-3 px-4 font-tabular-stat text-lg text-right">
        {formatMoney(normalizeCost(item.cost, item.cycle))}
      </td>
      <td className="py-3 px-4 text-center">
        {isKept ? (
          <span className="inline-flex items-center gap-1 bg-secondary-container/30 text-secondary border border-secondary/30 px-2 py-1 rounded text-xs font-semibold">
            <span className="material-symbols-outlined text-sm">check_circle</span> Keep
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 bg-error-container/30 text-error border border-error/30 px-2 py-1 rounded text-xs font-semibold">
            <span className="material-symbols-outlined text-sm">warning</span> Redundant
          </span>
        )}
      </td>
      <td className="py-3 px-4 text-center">
        <button
          type="button"
          className="text-on-surface-variant hover:text-primary transition-colors"
          onClick={() => onDelete(item)}
        >
          <span className="material-symbols-outlined text-lg">delete</span>
        </button>
      </td>
    </tr>
  );
}
