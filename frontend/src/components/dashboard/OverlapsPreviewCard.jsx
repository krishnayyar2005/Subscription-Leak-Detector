import { Link, useNavigate } from 'react-router-dom';
import { useCurrency } from '../../hooks/useCurrency.js';
import { normalizeCost } from '../../utils/normalizeCost.js';

// Identified Overlaps preview card showing up to 3 overlap groups (copied 1:1 from old_frontend/dashboard/dashboard.html & js/script.js).
export default function OverlapsPreviewCard({ overlaps, loading, error }) {
  const navigate = useNavigate();
  const { formatMoney } = useCurrency();
  const visibleOverlaps = overlaps.slice(0, 3);

  return (
    <div className="h-full lg:col-span-8 bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] flex flex-col overflow-hidden">
      <div className="p-space-lg border-b-2 border-on-surface bg-surface-container-low flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-space-sm">
          <div className="p-2 bg-tertiary-container text-on-error border-2 border-on-surface rounded-lg shadow-[2px_2px_0px_var(--shadow-color)]">
            <span className="material-symbols-outlined text-lg leading-none">call_split</span>
          </div>
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Identified Overlaps
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Duplicate functionality across concurrent tool subscriptions
            </p>
          </div>
        </div>
        <Link
          className="inline-flex items-center gap-1 px-3 py-1.5 bg-surface-container-lowest hover:bg-surface-container border-2 border-on-surface rounded-lg font-label-md text-label-md text-on-surface shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--shadow-color)] transition-all"
          to="/overlaps"
        >
          <span>View All</span>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      </div>

      <div className="p-space-lg flex flex-col gap-space-lg" id="dashboard-overlaps-container">
        {!loading &&
          (visibleOverlaps.length === 0 ? (
            !error && (
              <p className="font-body-sm text-on-surface-variant p-4">No overlaps identified.</p>
            )
          ) : (
            visibleOverlaps.map((o) => (
            <div
              key={o.category}
              className="border-2 border-on-surface rounded-xl p-space-md bg-surface-container-lowest flex flex-col gap-space-md shadow-[2px_2px_0px_var(--shadow-color)]"
            >
              <div className="flex items-center justify-between border-b border-outline-variant pb-space-xs">
                <span className="font-label-lg text-label-lg uppercase tracking-wide text-on-surface flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
                  {o.category}
                </span>
                <span className="font-label-sm text-label-sm text-tertiary font-bold bg-tertiary-fixed px-2 py-0.5 rounded-full border border-on-surface">
                  {`-${formatMoney((o.leak || 0) * 12)}/yr potential leak`}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md items-center">
                {o.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-space-sm bg-surface-container-low border-2 border-on-surface rounded-lg flex items-center justify-between"
                  >
                    <div className="flex items-center gap-space-sm">
                      <div
                        className={`w-9 h-9 rounded-lg bg-surface-container-lowest border border-on-surface flex items-center justify-center font-headline-sm text-headline-sm ${
                          idx === 0 ? 'text-primary' : 'text-tertiary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-xl">category</span>
                      </div>
                      <div className="flex flex-col ml-2">
                        <span className="font-title-md text-title-md text-on-surface font-bold">
                          {item.name}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {formatMoney(normalizeCost(item.cost, item.cycle))}/mo
                        </span>
                      </div>
                    </div>
                    {idx === 0 ? (
                      <span className="px-2.5 py-1 bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-bold rounded-full border border-on-surface flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">done</span> Kept
                      </span>
                    ) : (
                      <button
                        className="px-3 py-1 bg-tertiary-container text-on-error font-label-sm text-label-sm font-bold rounded-lg border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_var(--shadow-color)] transition-all whitespace-nowrap"
                        type="button"
                        onClick={() => navigate('/overlaps')}
                      >
                        Mark Redundant
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))
          ))}
      </div>
    </div>
  );
}
