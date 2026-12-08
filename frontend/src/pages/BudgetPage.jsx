import BudgetStats from '../components/budget/BudgetStats.jsx';
import BudgetTargetInput from '../components/budget/BudgetTargetInput.jsx';
import BudgetUtilization from '../components/budget/BudgetUtilization.jsx';
import CategoryBreakdown from '../components/budget/CategoryBreakdown.jsx';
import DataStatus from '../components/ui/DataStatus.jsx';
import { useBudget } from '../hooks/useBudget.js';
import { useCurrency } from '../hooks/useCurrency.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useSubscriptionData } from '../hooks/useSubscriptionData.js';
import { getCategoryBreakdown } from '../utils/budgetCategories.js';

// Budget Planner page (replaces old_frontend/budget/budget.html & budget/js/budget.js).
export default function BudgetPage() {
  useDocumentTitle('ESSARA - Budget');

  const { subs, loading, error, retry } = useSubscriptionData();
  const { budget, saveBudget } = useBudget();
  const { currency, rate, symbol } = useCurrency();

  const { monthlyTotal, categories } = loading
    ? { monthlyTotal: 0, categories: [] }
    : getCategoryBreakdown(subs);

  // Builds a UTF-8 BOM CSV summary + category breakdown matching the cards on this page.
  function handleExport() {
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    const formatCsvAmount = (usdValue) => {
      const converted = Number(usdValue || 0) * rate;
      if (converted.toFixed(2) === '-0.00') return `${symbol}0.00`;
      const sign = converted < 0 ? '-' : '';
      return `${sign}${symbol}${Math.abs(converted).toFixed(2)}`;
    };

    const budgetOrZero = budget || 0;
    const pctUsed = budgetOrZero > 0 ? (monthlyTotal / budgetOrZero) * 100 : 0;
    const status =
      budget === null
        ? 'Budget not set'
        : monthlyTotal > budget
          ? 'Over budget'
          : 'Within budget';

    const countByCategory = {};
    if (!loading) {
      for (const sub of subs) {
        const catName = sub.category || 'Other';
        countByCategory[catName] = (countByCategory[catName] || 0) + 1;
      }
    }

    const lines = [
      'ESSARA Budget Report',
      `Generated,${today}`,
      `Currency,${currency}`,
      '',
      'Summary',
      'Metric,Value',
      `Monthly Budget (Goal),${budget !== null ? formatCsvAmount(budget) : 'Not set'}`,
      `Annualized Ceiling,${budget !== null ? formatCsvAmount(budget * 12) : 'Not set'}`,
      `Current Monthly Spend,${formatCsvAmount(monthlyTotal)}`,
      `Remaining,${budget !== null ? formatCsvAmount(budget - monthlyTotal) : 'Not set'}`,
      `Budget Used,${pctUsed.toFixed(1)}%`,
      `Status,${status}`,
      '',
      'Category Breakdown',
      'Category,Subscriptions,Monthly Spend,Share of Budget,Leak',
    ];

    for (const cat of categories) {
      const name = String(cat.category || '').replace(/"/g, '""');
      const count = countByCategory[cat.category] || 0;
      const sharePct = budgetOrZero > 0 ? (cat.total / budgetOrZero) * 100 : 0;
      lines.push(
        `"${name}",${count},${formatCsvAmount(cat.total)},${sharePct.toFixed(1)}%,${cat.isLeak ? 'Yes' : 'No'}`
      );
    }

    const csv = lines.join('\n') + '\n';
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'essara_budget.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <main className="w-full pt-20 pb-space-xl bg-surface min-h-screen" id="view-budget">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-margin md:px-margin-desktop py-space-xl flex flex-col gap-space-xl">
          {/* Editorial Header with Geometric Tag */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md border-b-2 border-on-surface pb-space-lg">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-xs">
                <span className="px-2.5 py-0.5 bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-wider rounded border border-on-surface shadow-[2px_2px_0px_var(--shadow-color)]">
                  FY 2025
                </span>
                <span className="px-2.5 py-0.5 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold uppercase rounded border border-on-surface shadow-[2px_2px_0px_var(--shadow-color)]">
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

            {/* Live Burn Status Chip & Micro-actions */}
            <div className="flex items-center gap-space-sm self-start lg:self-auto">
              <div className="px-space-md py-2 bg-surface-container-lowest border-2 border-on-surface rounded-lg shadow-[3px_3px_0px_var(--shadow-color)] flex items-center gap-space-xs">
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
                className="p-2 bg-surface-container-low hover:bg-surface-container-high border-2 border-on-surface rounded-lg shadow-[3px_3px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_var(--shadow-color)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_var(--shadow-color)] transition-all"
                title="Export Cap Report"
                type="button"
                onClick={handleExport}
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
