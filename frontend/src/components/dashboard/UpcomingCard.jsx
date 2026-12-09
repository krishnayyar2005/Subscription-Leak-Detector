import { Link } from 'react-router-dom';
import { useCurrency } from '../../hooks/useCurrency.js';

// Computes the 3 soonest upcoming renewals using the exact date-bump heuristic from old_frontend/js/script.js.
function getUpcomingRenewals(subs) {
  const today = new Date();
  return subs
    .map((s) => {
      const date = new Date(s.date);
      if (date < today) date.setMonth(date.getMonth() + 1); // rough Next Billing Date
      const diffDays = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
      return { ...s, diffDays };
    })
    .filter((s) => s.diffDays >= 0)
    .sort((a, b) => a.diffDays - b.diffDays)
    .slice(0, 3);
}

// Upcoming renewals card (copied 1:1 from old_frontend/dashboard/dashboard.html & js/script.js).
export default function UpcomingCard({ subs, loading, error }) {
  const { formatMoney } = useCurrency();
  const upcoming = getUpcomingRenewals(subs);
  const upcomingTotal = upcoming.reduce((sum, s) => sum + Number(s.cost || 0), 0);

  return (
    <div className="h-full lg:col-span-4 bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] flex flex-col overflow-hidden">
      <div className="p-space-lg border-b-2 border-on-surface bg-surface-container-low flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-on-surface text-xl">event_upcoming</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Upcoming</h2>
        </div>
        <Link
          className="inline-flex items-center gap-1 font-label-md text-label-md text-primary font-bold hover:underline"
          to="/calendar"
        >
          <span>Calendar</span>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      </div>

      <div
        className="flex-1 p-space-md flex flex-col gap-space-sm divide-y-2 divide-surface-container-high"
        id="dashboard-upcoming-container"
      >
        {!loading &&
          (upcoming.length === 0 ? (
            !error && (
              <p className="font-body-sm text-on-surface-variant p-4">No upcoming renewals.</p>
            )
          ) : (
            upcoming.map((s, index) => (
            <div
              key={s.id}
              className={`${
                index === 0 ? 'pt-space-xs' : 'pt-space-sm'
              } flex items-center justify-between gap-space-sm`}
            >
              <div className="flex items-center gap-space-sm">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high border-2 border-on-surface flex items-center justify-center font-headline-sm text-headline-sm text-on-surface">
                  <span className="material-symbols-outlined text-lg">event</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title-md text-title-md text-on-surface">{s.name}</span>
                  <span className="inline-block px-2 py-0.5 bg-surface-container-highest text-on-surface border border-on-surface rounded text-label-sm font-label-sm w-fit font-bold mt-0.5">
                    {s.diffDays === 0 ? 'Today' : 'In ' + s.diffDays + ' days'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-tabular-stat text-title-lg text-on-surface">
                  {formatMoney(s.cost)}
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant">{s.cycle}</span>
              </div>
            </div>
          ))
          ))}
      </div>

      <div className="p-space-md bg-surface-container-low border-t-2 border-on-surface">
        <div className="flex items-center justify-between text-body-sm font-body-sm">
          <span className="text-on-surface-variant">7-day projected impact</span>
          <span className="font-bold text-on-surface font-tabular-stat text-label-lg">
            {formatMoney(upcomingTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}
