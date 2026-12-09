import { useCurrency } from '../../hooks/useCurrency.js';

// Category Breakdown table card (copied 1:1 from old_frontend/reports/reports.html & js/script.js renderReports).
export default function CategoryTable({
  categories,
  overlapCats,
  loading,
  period = 'Monthly',
  multiplier = 1,
}) {
  const { formatMoney } = useCurrency();

  return (
    <div className="xl:col-span-12 bg-surface-container-lowest rounded-xl flex flex-col border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)]">
      {/* Table Top Control Utility */}
      <div className="p-space-lg bg-surface-container-low flex flex-col md:flex-row md:items-center justify-between gap-space-md border-b-2 border-on-surface">
        <div className="flex items-center gap-space-sm">
          <span className="font-headline-sm text-headline-sm text-on-surface">
            Category Breakdown
          </span>
          <span className="px-2.5 py-0.5 bg-surface-container-high rounded-full font-label-sm text-label-sm text-on-surface border border-on-surface">
            Live Data
          </span>
        </div>
      </div>

      {/* Structured Data Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-surface-container font-label-sm text-label-sm text-on-surface uppercase tracking-wider border-b-2 border-on-surface">
              <th className="py-space-md px-space-lg">Category Name</th>
              <th className="py-space-md px-space-md text-center">Active Services</th>
              <th className="py-space-md px-space-md text-right">{`${period} Spend`}</th>
              <th className="py-space-md px-space-md text-right">Annualized</th>
              <th className="py-space-md px-space-md text-center">Status</th>
            </tr>
          </thead>
          <tbody
            className="font-body-md text-body-md text-on-surface divide-y divide-surface-container"
            id="reports-table-body"
          >
            {!loading &&
              categories.map((c) => (
                <tr key={c.category} className="data-table-row">
                  <td className="py-4 px-4 font-medium">{c.category}</td>
                  <td className="py-4 px-4 text-center font-mono">{c.count ?? 0}</td>
                  <td className="py-4 px-4 text-right font-mono">
                    {formatMoney((c.monthly || 0) * multiplier)}
                  </td>
                  <td className="py-4 px-4 text-right font-mono text-on-surface-variant">
                    {formatMoney(c.annual || 0)}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {overlapCats.includes(c.category) ? (
                      <span className="bg-error-container text-error font-label-caps px-2 py-1 rounded">
                        Overlap
                      </span>
                    ) : (
                      <span className="bg-secondary-bg text-secondary font-label-caps px-2 py-1 rounded">
                        Healthy
                      </span>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
