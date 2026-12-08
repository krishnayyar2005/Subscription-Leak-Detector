import { useCurrency } from '../../hooks/useCurrency.js';
import { getCategoryIcon } from '../../utils/budgetCategories.js';

// Category Breakdown structured list card (copied 1:1 from old_frontend/budget/budget.html & budget.js).
export default function CategoryBreakdown({ categories, budget, loading, error }) {
  const { formatMoney } = useCurrency();
  const budgetOrZero = budget || 0;

  return (
    <div className="w-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[6px_6px_0px_var(--shadow-color)] p-space-lg lg:p-space-xl flex flex-col gap-space-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-sm border-b-2 border-on-surface">
        <div className="flex items-center gap-space-sm">
          <div className="w-10 h-10 rounded-lg bg-surface-container-high border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)] flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-2xl">pie_chart</span>
          </div>
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Category Breakdown
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Monthly allocation across stack infrastructure and tools
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-label-sm text-label-sm uppercase px-2.5 py-1 bg-surface-container border border-on-surface rounded-full font-bold">
            100% Accounted
          </span>
        </div>
      </div>

      {/* Categories Structured List Items dynamically injected */}
      <div className="flex flex-col gap-space-md" id="budget-category-list">
        {!loading &&
          (categories.length === 0 ? (
            !error && <div className="budget-empty-state">No subscriptions added yet.</div>
          ) : (
            categories.map((cat) => {
              const catPct = budgetOrZero > 0 ? (cat.total / budgetOrZero) * 100 : 0;
              const icon = getCategoryIcon(cat.category);

              return (
                <div
                  key={cat.category}
                  className={cat.isLeak ? 'budget-row budget-row--leak' : 'budget-row'}
                >
                  <div className="budget-row-cat">
                    <div className="budget-cat-name">
                      <span className="material-symbols-outlined budget-cat-icon">{icon}</span>
                      {cat.category}
                      {cat.isLeak && (
                        <span className="budget-leak-tag">
                          <span className="material-symbols-outlined budget-leak-tag-icon">
                            warning
                          </span>{' '}
                          LEAK
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="budget-row-spend">
                    <div className="budget-row-spend-bar-bg">
                      <div
                        className="budget-row-spend-bar-fill"
                        style={{ width: `${Math.min(catPct, 100)}%` }}
                      ></div>
                    </div>
                    <span className="budget-row-spend-pct">{`${catPct.toFixed(0)}%`}</span>
                  </div>
                  <div className="budget-row-cost">
                    <span className="budget-row-cost-val">{formatMoney(cat.total)}</span>
                  </div>
                </div>
              );
            })
          ))}
      </div>
    </div>
  );
}
