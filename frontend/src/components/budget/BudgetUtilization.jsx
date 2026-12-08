import { useCurrency } from '../../hooks/useCurrency.js';

// Budget Utilization card with segmented progress bar (copied 1:1 from old_frontend/budget/budget.html & budget.js).
export default function BudgetUtilization({ monthlyTotal, budget, categories, loading }) {
  const { formatMoney } = useCurrency();
  const budgetOrZero = budget || 0;
  const pctUsed = budgetOrZero > 0 ? (monthlyTotal / budgetOrZero) * 100 : 0;

  return (
    <div className="w-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[6px_6px_0px_var(--shadow-color)] p-space-lg lg:p-space-xl flex flex-col gap-space-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-sm border-b-2 border-on-surface">
        <div className="flex items-center gap-space-sm">
          <div className="w-10 h-10 rounded-lg bg-primary text-on-primary border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)] flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">speed</span>
          </div>
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Budget Utilization
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant" id="budget-utilization-text">
              {`You have used ${pctUsed.toFixed(0)}% of your monthly budget.`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-space-xs self-start sm:self-auto">
          <span
            className="font-tabular-stat text-headline-md text-tertiary-container font-bold"
            id="budget-utilization-pct"
          >
            {`${pctUsed.toFixed(1)}%`}
          </span>
          <span className="font-label-lg text-label-lg text-on-surface-variant">Utilized</span>
        </div>
      </div>

      {/* Playful Solid Progress Bar / Track */}
      <div className="flex flex-col gap-space-xs">
        <div className="relative w-full h-10 bg-surface-container-low border-2 border-on-surface rounded-lg p-1 overflow-hidden shadow-inner">
          {/* Segmented Striped Bar with Hard Offset Border */}
          <div
            id="budget-progress-track"
            className="h-full bg-surface-container-low rounded border-r-2 border-on-surface transition-all duration-700 relative overflow-hidden flex"
            style={{ width: '100%' }}
          >
            {!loading &&
              budgetOrZero > 0 &&
              categories.length > 0 &&
              categories.map((cat) => {
                const segPct = (cat.total / budgetOrZero) * 100;
                return (
                  <div
                    key={cat.category}
                    className={`budget-progress-segment${
                      cat.isLeak ? ' budget-progress-segment--leak' : ''
                    }`}
                    style={{ width: `${segPct}%`, minWidth: '2px' }}
                  />
                );
              })}
          </div>
          {/* Patterned Slanted Hash Stripes for tactile feel */}
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, #000 0, #000 10px, transparent 10px, transparent 20px)',
            }}
          ></div>
        </div>

        {/* Scale Labels */}
        <div className="flex flex-wrap items-center justify-between gap-1 font-tabular-stat font-label-md text-label-md text-on-surface-variant px-1">
          <span className="flex items-center gap-1 font-bold text-on-surface">
            <span className="w-2 h-2 bg-on-surface rounded-full"></span>{' '}
            <span id="budget-utilization-min">{formatMoney(0)}</span> (Min)
          </span>
          <span className="font-label-sm text-label-sm text-outline tracking-wider uppercase">
            80% Alert Threshold
          </span>
          <span className="flex items-center gap-1 font-bold text-on-surface">
            <span id="budget-utilization-max">{formatMoney(budgetOrZero)}</span>{' '}
            <span className="w-2 h-2 bg-tertiary-container rounded-full"></span>
          </span>
        </div>
      </div>
    </div>
  );
}
