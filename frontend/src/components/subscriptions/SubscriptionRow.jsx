import { useCurrency } from '../../hooks/useCurrency.js';
import { normalizeCost } from '../../utils/normalizeCost.js';

// Single subscription row inside the directory table (copied 1:1 from old_frontend/js/script.js renderSubscriptions).
export default function SubscriptionRow({ sub, isRedundant, onDelete }) {
  const { formatMoney } = useCurrency();

  return (
    <tr className="data-table-row">
      <td>
        <div className="sub-item">
          <div className="sub-icon">
            <span className="material-symbols-outlined text-primary">category</span>
          </div>
          <div className="sub-details">
            <span className="sub-name">{sub.name}</span>
            <div className="sub-tags">
              <span className="tag tag--neutral">{sub.category}</span>
              {isRedundant && (
                <span className="tag tag--error">
                  <span className="material-symbols-outlined tag-icon">warning</span> Redundant
                </span>
              )}
            </div>
          </div>
        </div>
      </td>
      <td>{sub.cycle}</td>
      <td>{sub.date}</td>
      <td className="text-right font-mono text-on-surface">
        {formatMoney(normalizeCost(sub.cost, sub.cycle))}
      </td>
      <td className="text-center">
        <div className="action-btns">
          <button
            type="button"
            className="icon-action-btn icon-action-btn--delete"
            onClick={() => onDelete(sub)}
          >
            <span className="material-symbols-outlined">delete</span>
          </button>
        </div>
      </td>
    </tr>
  );
}
