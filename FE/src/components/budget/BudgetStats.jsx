import { useCurrency } from '../../hooks/useCurrency.js';

// 3-card Budget metrics row: Current Spend, Goal, Remaining (copied 1:1 from old_frontend/budget/budget.html & budget.js).
export default function BudgetStats({ monthlyTotal, budget }) {
  const { formatMoney } = useCurrency();
  const budgetOrZero = budget || 0;
  const remainingBase = budgetOrZero - monthlyTotal;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg items-stretch">
      {/* Card 1: Current Spend */}
      <div className="h-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] transition-all flex flex-col overflow-hidden">
        <div className="px-space-md py-space-sm bg-surface-container-low border-b-2 border-on-surface flex items-center justify-between">
          <span className="font-label-lg text-label-lg text-on-surface uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-primary rounded-full border border-on-surface"></span>
            Current Spend
          </span>
          <span className="px-2 py-0.5 bg-surface text-on-surface font-label-sm text-label-sm border border-on-surface rounded">
            Month-to-Date
          </span>
        </div>
        <div className="p-space-lg flex flex-col justify-between flex-1">
          <div>
            <div
              className="font-tabular-stat text-tabular-stat text-on-surface"
              id="budget-stat-current"
            >
              {formatMoney(monthlyTotal)}
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Total active commitments across subscriptions.
            </p>
          </div>
          <div className="mt-space-md pt-space-sm border-t border-outline-variant flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
            <span>Live synchronized</span>
          </div>
        </div>
      </div>

      {/* Card 2: Goal */}
      <div className="h-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] transition-all flex flex-col overflow-hidden">
        <div className="px-space-md py-space-sm bg-surface-container-low border-b-2 border-on-surface flex items-center justify-between">
          <span className="font-label-lg text-label-lg text-on-surface uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-primary-container rounded-full border border-on-surface"></span>
            Goal
          </span>
          <span className="px-2 py-0.5 bg-surface-container-high text-on-surface font-label-sm text-label-sm border border-on-surface rounded">
            Capped
          </span>
        </div>
        <div className="p-space-lg flex flex-col justify-between flex-1">
          <div>
            <div
              className="font-tabular-stat text-tabular-stat text-on-surface"
              id="budget-stat-goal"
            >
              {formatMoney(budgetOrZero)}
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Configured maximum monthly expenditure limit.
            </p>
          </div>
          <div className="mt-space-md pt-space-sm border-t border-outline-variant flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
            <span className="text-secondary font-bold flex items-center gap-0.5">
              <span className="material-symbols-outlined text-sm">lock</span>Enforced
            </span>
          </div>
        </div>
      </div>

      {/* Card 3: Remaining with Warning Indicator */}
      <div className="h-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] transition-all flex flex-col overflow-hidden relative">
        <div className="px-space-md py-space-sm bg-tertiary-fixed border-b-2 border-on-surface flex items-center justify-between">
          <span className="font-label-lg text-label-lg text-on-tertiary-fixed uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-tertiary-container rounded-full border border-on-surface animate-ping"></span>
            Remaining
          </span>
          <span className="px-2.5 py-0.5 bg-tertiary-container text-on-primary font-label-sm text-label-sm border border-on-surface rounded-full shadow-[1px_1px_0px_var(--shadow-color)]">
            Limit Tracker
          </span>
        </div>
        <div className="p-space-lg flex flex-col justify-between flex-1 bg-gradient-to-b from-surface-container-low to-transparent">
          <div>
            <div
              className="font-tabular-stat text-tabular-stat text-tertiary-container"
              id="budget-stat-remaining"
            >
              {budget === null ? 'Not set' : formatMoney(remainingBase)}
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Available headroom for remaining in cycle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
