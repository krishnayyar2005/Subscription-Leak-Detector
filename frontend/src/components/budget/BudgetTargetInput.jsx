import { useEffect, useRef, useState } from 'react';
import { useCurrency } from '../../hooks/useCurrency.js';

const PRESETS = [
  { key: '1500', label: '$1,500' },
  { key: '2000', label: '$2,000' },
  { key: '2500', label: '$2,500' },
  { key: 'custom', label: 'Custom' },
];

const INACTIVE_PRESET_CLASS =
  'preset-btn px-3 py-1 bg-surface-container border-2 border-on-surface rounded-md font-label-md text-label-md text-on-surface shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_var(--shadow-color)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all';
const ACTIVE_PRESET_CLASS =
  'preset-btn px-3 py-1 bg-primary text-on-primary border-2 border-on-surface rounded-md font-label-md text-label-md shadow-[2px_2px_0px_var(--shadow-color)] -translate-x-0.5 -translate-y-0.5 hover:shadow-[3px_3px_0px_var(--shadow-color)] transition-all';
const CUSTOM_PRESET_CLASS =
  'preset-btn px-3 py-1 bg-surface-container-high border-2 border-on-surface rounded-md font-label-md text-label-md text-on-surface shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_var(--shadow-color)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all';

// Top Budget Target Input Module with Quick Presets and Annualized Ceiling card (copied 1:1 from old_frontend/budget/budget.html & budget.js).
export default function BudgetTargetInput({ budget, onSaveBudget }) {
  const { toBase } = useCurrency();

  const [inputValue, setInputValue] = useState(() =>
    budget !== null ? budget.toFixed(2) : ''
  );
  const [activePreset, setActivePreset] = useState('2000');
  const [annualProjection, setAnnualProjection] = useState('$24,000.00');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const inputRef = useRef(null);
  const savedTimerRef = useRef(null);

  // Refresh the input from stored USD budget only when the user is not actively typing in it (old quirk).
  useEffect(() => {
    if (document.activeElement !== inputRef.current) {
      setInputValue(budget !== null ? budget.toFixed(2) : '');
    }
  }, [budget]);

  useEffect(() => {
    return () => {
      if (savedTimerRef.current) {
        clearTimeout(savedTimerRef.current);
      }
    };
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    const raw = parseFloat(val.replace(/[^0-9.]/g, '')) || 0;
    setAnnualProjection(
      '$' +
        (raw * 12).toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
    );
  };

  const handlePresetClick = (presetKey) => {
    setActivePreset(presetKey);
    if (presetKey !== 'custom') {
      const formatted = Number(presetKey).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      setInputValue(formatted);
      const annualized = (Number(presetKey) * 12).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      setAnnualProjection('$' + annualized);
    } else if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  };

  const handleSave = async () => {
    if (saving) return;
    if (!inputValue) return;
    const localVal = parseFloat(inputValue);
    if (Number.isNaN(localVal) || localVal < 0) return;

    const baseVal = toBase(localVal);
    setSaving(true);
    const result = await onSaveBudget(baseVal);
    setSaving(false);

    if (result && result.ok) {
      setSaved(true);
      if (savedTimerRef.current) {
        clearTimeout(savedTimerRef.current);
      }
      savedTimerRef.current = setTimeout(() => {
        setSaved(false);
      }, 1500);
    } else {
      window.alert((result && result.message) || 'Failed to save budget');
    }
  };

  return (
    <div className="w-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[6px_6px_0px_var(--shadow-color)] p-space-lg lg:p-space-xl">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg">
        {/* Left: Form Controls */}
        <div className="flex-1 w-full flex flex-col gap-space-sm">
          <div className="flex items-center justify-between">
            <label
              className="font-label-lg text-label-lg text-on-surface flex items-center gap-space-xs"
              htmlFor="monthlyBudgetInput"
            >
              <span className="material-symbols-outlined text-primary text-xl">tune</span>
              Target Monthly Ceiling
            </label>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              Updates live limits
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md">
            <div className="relative flex-1">
              <span className="absolute left-space-md top-1/2 -translate-y-1/2 font-headline-sm text-headline-sm text-on-surface-variant pointer-events-none">
                $
              </span>
              <input
                ref={inputRef}
                className="w-full bg-surface-container-low border-2 border-on-surface rounded-lg pl-8 pr-space-md py-3 font-tabular-stat text-headline-sm text-on-surface focus:outline-none focus:border-primary focus:shadow-[4px_4px_0px_#4338ca] transition-all"
                id="budget-input"
                placeholder="0.00"
                type="text"
                value={inputValue}
                onChange={handleInputChange}
              />
            </div>

            {/* Save CTA with Tactile Physics */}
            <button
              className="px-space-xl py-3.5 bg-primary text-on-primary font-headline-sm text-title-md uppercase tracking-wider border-2 border-on-surface rounded-lg shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-space-xs"
              disabled={saving}
              id="budget-save-btn"
              type="button"
              onClick={handleSave}
            >
              {saving ? (
                <span>Please wait...</span>
              ) : saved ? (
                <>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: 18 }}
                  >
                    check
                  </span>{' '}
                  Saved
                </>
              ) : (
                <>
                  <span>Save</span>
                  <span className="material-symbols-outlined text-lg">check_circle</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-space-xs pt-space-xs">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wide mr-1">
              Quick Presets:
            </span>
            {PRESETS.map((preset) => {
              const isActive = activePreset === preset.key;
              const btnClass = isActive
                ? ACTIVE_PRESET_CLASS
                : preset.key === 'custom'
                  ? CUSTOM_PRESET_CLASS
                  : INACTIVE_PRESET_CLASS;
              return (
                <button
                  key={preset.key}
                  className={btnClass}
                  type="button"
                  onClick={() => handlePresetClick(preset.key)}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Decorative Micro Metric Card */}
        <div className="w-full lg:w-72 bg-surface-container-low border-2 border-on-surface rounded-xl p-space-md shadow-[4px_4px_0px_var(--shadow-color)] flex flex-col justify-between self-stretch">
          <div className="flex items-center justify-between pb-space-xs border-b border-outline-variant">
            <span className="font-label-sm text-label-sm uppercase text-on-surface-variant font-bold">
              Annualized Ceiling
            </span>
            <span className="material-symbols-outlined text-primary text-sm">
              calendar_month
            </span>
          </div>
          <div className="py-2">
            <div
              className="font-tabular-stat text-headline-md text-on-surface font-bold"
              id="annualProjection"
            >
              {annualProjection}
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Includes recurring SaaS, licenses, and seat renewals.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-secondary font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-sm">verified_user</span>
            <span>Policy limit locked</span>
          </div>
        </div>
      </div>
    </div>
  );
}
