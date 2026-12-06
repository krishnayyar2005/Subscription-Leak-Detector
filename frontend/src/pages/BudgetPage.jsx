import BudgetStats from '../components/budget/BudgetStats.jsx';
import BudgetTargetInput from '../components/budget/BudgetTargetInput.jsx';
import BudgetUtilization from '../components/budget/BudgetUtilization.jsx';
import CategoryBreakdown from '../components/budget/CategoryBreakdown.jsx';
import DataStatus from '../components/ui/DataStatus.jsx';
import { useBudget } from '../hooks/useBudget.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useSubscriptionData } from '../hooks/useSubscriptionData.js';
import { getCategoryBreakdown } from '../utils/budgetCategories.js';

// Budget Planner page (replaces old_frontend/budget/budget.html & budget/js/budget.js).
export default function BudgetPage() {
  useDocumentTitle('ESSARA - Budget');

  const { subs, loading, error, retry } = useSubscriptionData();
  const { budget, saveBudget } = useBudget();

  const { monthlyTotal, categories } = loading
    ? { monthlyTotal: 0, categories: [] }
    : getCategoryBreakdown(subs);

  return (
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-5rem)]" id="view-budget">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-space-xl flex flex-col gap-space-xl">
          {/* Editorial Header with Geometric Tag */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md border-b-2 border-on-surface pb-space-lg">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-xs">
                <span className="px-2.5 py-0.5 bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-wider rounded border border-on-surface shadow-[2px_2px_0px_#1a1a28]">
                  FY 2025
                </span>
                <span className="px-2.5 py-0.5 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold uppercase rounded border border-on-surface shadow-[2px_2px_0px_#1a1a28]">
                  Live Guardrail Active
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mt-1">
                Budget Planner
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                Set threshold limits, track burn rate, and avoid unplanned subscription bloat.
              </p>
            </div>

            {/* Live Burn Status Chip & Micro-actions (download button is inert as in the old page) */}
            <div className="flex items-center gap-space-sm self-start lg:self-auto">
              <div className="px-space-md py-2 bg-surface-container-lowest border-2 border-on-surface rounded-lg shadow-[3px_3px_0px_#1a1a28] flex items-center gap-space-xs">
                <span
                  className="material-symbols-outlined text-tertiary-container animate-pulse text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  warning
                </span>
                <span className="font-label-md text-label-md text-on-surface">
                  Pacing: <strong className="font-tabular-stat text-tertiary-container">Live</strong>
                </span>
              </div>
              <button
                className="p-2 bg-surface-container-low hover:bg-surface-container-high border-2 border-on-surface rounded-lg shadow-[3px_3px_0px_#1a1a28] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#1a1a28] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#1a1a28] transition-all"
                title="Export Cap Report"
                type="button"
              >
                <span className="material-symbols-outlined text-on-surface">download</span>
              </button>
            </div>
          </div>

          <DataStatus loading={loading} error={error} onRetry={retry} />

          <BudgetTargetInput budget={budget} onSaveBudget={saveBudget} />

          <BudgetStats monthlyTotal={monthlyTotal} budget={budget} />

          <BudgetUtilization
            monthlyTotal={monthlyTotal}
            budget={budget}
            categories={categories}
            loading={loading}
          />

          <CategoryBreakdown
            categories={categories}
            budget={budget}
            loading={loading}
            error={error}
          />
        </div>
      </div>
    </main>
  );
}
