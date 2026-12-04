import { useCurrency } from '../../hooks/useCurrency.js';
import { normalizeCost } from '../../utils/normalizeCost.js';
import OverlapRow from './OverlapRow.jsx';

// One category overlap cluster card with combined monthly spend, projected leak, and item table (copied 1:1 from old_frontend/js/script.js renderOverlaps).
export default function OverlapCluster({ overlap, onDelete }) {
  const { formatMoney } = useCurrency();

  const combinedMonthly = overlap.items.reduce(
    (sum, item) => sum + normalizeCost(item.cost, item.cycle),
    0
  );

  return (
    <div className="bg-surface border border-outline-variant rounded-lg overflow-hidden shadow-sm">
      <div className="bg-surface-container-low p-4 border-b border-outline-variant flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-surface-variant text-primary p-2 rounded-full">
            <span className="material-symbols-outlined">design_services</span>
          </div>
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              {overlap.category}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {overlap.items.length} active subscriptions
            </p>
          </div>
        </div>
        <div className="flex gap-6 text-right">
          <div>
            <p className="font-label-caps text-label-caps text-on-surface-variant">
              Combined Monthly
            </p>
            <p className="font-data-mono text-data-mono text-on-surface">
              {formatMoney(combinedMonthly)}
            </p>
          </div>
          <div className="bg-error-10 px-3 py-1 rounded flex flex-col justify-center border border-error-20">
            <p className="font-label-caps text-label-caps text-error">Projected Leak</p>
            <p className="font-data-mono text-data-mono text-error font-bold">
              {formatMoney(overlap.leak * 12)}/yr
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface border-b border-outline-variant text-on-surface-variant">
              <th className="py-3 px-4 font-label-caps text-label-caps font-semibold">Service</th>
              <th className="py-3 px-4 font-label-caps text-label-caps font-semibold">
                Billing Cycle
              </th>
              <th className="py-3 px-4 font-label-caps text-label-caps font-semibold">
                Next Renewal
              </th>
              <th className="py-3 px-4 font-label-caps text-label-caps font-semibold text-right">
                Monthly Eq. Cost
              </th>
              <th className="py-3 px-4 font-label-caps text-label-caps font-semibold text-center">
                Status Recommendation
              </th>
              <th className="py-3 px-4 font-label-caps text-label-caps font-semibold text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {overlap.items.map((item, idx) => (
              <OverlapRow
                key={item.id}
                item={item}
                isKept={idx === 0}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
