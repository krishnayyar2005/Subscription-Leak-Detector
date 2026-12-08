import { useCurrency } from '../../hooks/useCurrency.js';
import {
  formatDateShort,
  getIconForCategory,
  getNextRenewal,
  getUrgencyClass,
} from '../../utils/renewals.js';

// Chronological list of up to 10 upcoming/recently-overdue renewals (copied 1:1 from old_frontend/calendar/calendar.html & js/calendar.js).
export default function UpcomingRenewals({ subs, loading, error, today }) {
  const { formatMoney } = useCurrency();

  const datedSubs = subs.filter((sub) => sub.date);
  const upcoming = datedSubs
    .map((sub) => getNextRenewal(sub, today))
    .filter(Boolean)
    .sort((a, b) => a.diffDays - b.diffDays)
    .slice(0, 10);

  return (
    <div className="bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] flex flex-col overflow-hidden">
      {/* Section Header */}
      <div className="p-space-lg border-b-2 border-on-surface flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm bg-surface-container-low">
        <div className="flex items-center gap-space-sm">
          <div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)]">
            <span className="material-symbols-outlined text-base">format_list_bulleted</span>
          </div>
          <div>
            <h2 className="font-title-lg text-title-lg text-on-surface font-bold">
              Upcoming Renewals
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Chronological schedule of impending debit transactions.
            </p>
          </div>
        </div>
      </div>

      {/* Renewals Feed */}
      <div className="divide-y-2 divide-on-surface" id="upcoming-renewals-list">
        {!loading &&
          (datedSubs.length === 0 || upcoming.length === 0 ? (
            !error && <div className="empty-state-text">No upcoming renewals</div>
          ) : (
            upcoming.map((sub) => {
              const urg = getUrgencyClass(sub.diffDays);

              let statusText = '';
              if (urg === 'overdue') {
                statusText = `Overdue (${formatDateShort(sub.nextDate)})`;
              } else if (sub.diffDays === 0) {
                statusText = 'Due today';
              } else if (sub.diffDays === 1) {
                statusText = `Tomorrow (${formatDateShort(sub.nextDate)})`;
              } else {
                statusText = `In ${sub.diffDays} days (${formatDateShort(sub.nextDate)})`;
              }

              return (
                <div key={sub.id} className={`upcoming-item upcoming-item--${urg}`}>
                  <div className="upcoming-icon">
                    <span className="material-symbols-outlined">
                      {getIconForCategory(sub.category)}
                    </span>
                  </div>
                  <div className="upcoming-content">
                    <span className="upcoming-name">{sub.name}</span>
                    <span className="upcoming-status">{statusText}</span>
                  </div>
                  <div className="upcoming-cost-col">
                    <span className="upcoming-cost">{formatMoney(sub.cost)}</span>
                  </div>
                </div>
              );
            })
          ))}
      </div>
    </div>
  );
}
