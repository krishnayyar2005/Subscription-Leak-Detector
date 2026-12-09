import { useEffect, useRef, useState } from 'react';
import { useCurrency } from '../../hooks/useCurrency.js';

// Budget Status stat card + inline budget popover (copied 1:1 from old_frontend/dashboard/dashboard.html and js/script.js).
export default function BudgetStatusCard({ budget, monthlyTotal, onSaveBudget }) {
  const { rate, symbol, formatMoney } = useCurrency();

  const [popoverOpen, setPopoverOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [saving, setSaving] = useState(false);

  const cardRef = useRef(null);
  const popoverRef = useRef(null);

  // Close the popover whenever the user clicks outside the budget card.
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setPopoverOpen(false);
      }
    };
    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  const handleCardClick = (e) => {
    // Ignore clicks inside the popover itself (input, Save button, etc.).
    if (popoverRef.current && popoverRef.current.contains(e.target)) return;

    if (!popoverOpen) {
      setInputValue(budget !== null ? (budget * rate).toFixed(2) : '');
      setPopoverOpen(true);
    } else {
      setPopoverOpen(false);
    }
  };

  const handleSave = async () => {
    if (saving) return;
    const rawVal = parseFloat(inputValue);
    if (Number.isNaN(rawVal) || rawVal < 0) return;

    setSaving(true);
    const result = await onSaveBudget(rawVal / rate);
    setSaving(false);

    if (result && result.ok) {
      setPopoverOpen(false);
    } else {
      window.alert((result && result.message) || 'Failed to save budget');
    }
  };

  // Replicate old renderOverview() budget status formatting and legacy class switching.
  let statusText = 'Not set';
  let statusClass = 'stat-card__value stat-card__value--mono';
  let changeText = 'Click to set monthly budget';
  let changeClass = 'stat-card__change';

  if (budget !== null) {
    const remaining = budget * 12 - monthlyTotal * 12;
    statusText = formatMoney(remaining);
    if (remaining < 0) {
      statusClass = 'stat-card__value stat-card__value--mono stat-card__value--error';
      changeClass = 'stat-card__change stat-card__change--error';
      changeText = 'Over budget';
    } else {
      statusClass = 'stat-card__value stat-card__value--mono';
      changeClass = 'stat-card__change stat-card__change--success';
      changeText = 'Remaining this year';
    }
  }

  return (
    <div
      ref={cardRef}
      onClick={handleCardClick}
      className="h-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] flex flex-col justify-between relative overflow-visible"
      id="budget-status-card"
    >
      <div className="p-space-md border-b-2 border-on-surface flex items-center justify-between bg-surface-container-low">
        <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant font-bold">
          Budget Status
        </span>
        <button
          className="p-1 bg-surface-container-lowest border border-on-surface rounded hover:bg-surface-container transition-colors"
          id="budget-popover-toggle"
          title="Adjust Budget"
          type="button"
        >
          <span className="material-symbols-outlined text-on-surface text-base">tune</span>
        </button>
      </div>

      <div className="p-space-lg flex flex-col gap-2">
        <div className={statusClass} id="stat-budget-status">
          {statusText}
        </div>
        <div className="w-full bg-surface-container-high h-2.5 rounded-full border border-on-surface overflow-hidden">
          <div
            className="h-full bg-primary-container"
            id="budget-progress-bar"
            style={{ width: '92%' }}
          ></div>
        </div>
        <div className="flex justify-between items-center text-label-sm font-label-sm text-on-surface-variant">
          <span className={changeClass} id="stat-budget-text">
            {changeText}
          </span>
          {budget !== null ? (
            <span className={budget >= monthlyTotal ? 'text-secondary font-bold' : 'text-tertiary font-bold'}>
              {budget >= monthlyTotal
                ? `${formatMoney(budget - monthlyTotal)} left`
                : `${formatMoney(monthlyTotal - budget)} over`}
            </span>
          ) : (
            <span className="text-on-surface-variant font-bold">No budget set</span>
          )}
        </div>
      </div>

      <div
        ref={popoverRef}
        className={`${
          popoverOpen ? 'flex' : 'hidden'
        } absolute top-full right-0 mt-2 z-50 w-72 max-w-[calc(100vw-2rem)] bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[6px_6px_0px_var(--shadow-color)] p-space-md flex-col gap-space-sm`}
        id="budget-popover"
      >
        <div className="flex items-center justify-between border-b border-outline-variant pb-2">
          <span className="font-title-md text-title-md text-on-surface">Set Yearly Budget</span>
          <button
            className="text-on-surface-variant hover:text-on-surface"
            id="budget-popover-close"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPopoverOpen(false);
            }}
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Define target subscription ceiling for the rolling 12 months.
        </p>
        <div className="flex flex-col gap-1">
          <label
            className="font-label-sm text-label-sm text-on-surface uppercase"
            htmlFor="yearly-budget-input"
          >
            Yearly Limit
          </label>
          <div className="relative flex items-center">
            <span
              className="absolute left-3 text-on-surface font-bold text-label-lg"
              id="budget-popover-symbol"
            >
              {symbol}
            </span>
            <input
              className="w-full pl-7 pr-3 py-1.5 bg-surface-container-low border-2 border-on-surface rounded-lg font-tabular-stat text-label-lg focus:outline-none focus:border-primary shadow-[2px_2px_0px_var(--shadow-color)]"
              id="budget-popover-input"
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </div>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {budget !== null ? `Equals ~${formatMoney(budget)}/mo cap` : 'No budget set'}
          </span>
        </div>
        <button
          className="w-full mt-1 py-1.5 bg-primary-container text-on-primary font-label-md text-label-md rounded-lg border-2 border-on-surface shadow-[3px_3px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all text-center"
          disabled={saving}
          id="budget-popover-save"
          type="button"
          onClick={handleSave}
        >
          {saving ? 'Please wait...' : 'Save'}
        </button>
      </div>
    </div>
  );
}
