import {
  getRenewalsForMonth,
  getUrgencyClass,
  MONTH_NAMES,
} from '../../utils/renewals.js';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Calendar controls bar + 7-column month grid (copied 1:1 from old_frontend/calendar/calendar.html & js/calendar.js).
export default function CalendarGrid({
  subs,
  loading,
  today,
  viewMonth,
  viewYear,
  onPrevMonth,
  onNextMonth,
}) {
  const firstDay = new Date(viewYear, viewMonth, 1).getDay(); // 0 (Sun) to 6 (Sat)
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const renewalsByDay = {};
  if (!loading) {
    const gridRenewals = getRenewalsForMonth(subs, viewYear, viewMonth);
    gridRenewals.forEach((r) => {
      const day = r.gridDate.getDate();
      if (!renewalsByDay[day]) renewalsByDay[day] = [];
      renewalsByDay[day].push(r);
    });
  }

  const leadingDays = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    leadingDays.push(daysInPrevMonth - i);
  }

  const totalCells = firstDay + daysInMonth;
  const trailingCount = totalCells <= 35 ? 35 - totalCells : 42 - totalCells;
  const trailingDays = [];
  for (let i = 1; i <= trailingCount; i++) {
    trailingDays.push(i);
  }

  return (
    <>
      {/* Calendar Controls Bar */}
      <div className="bg-surface-container-lowest border-2 border-on-surface rounded-xl p-space-md shadow-[4px_4px_0px_var(--shadow-color)] flex flex-col md:flex-row items-center justify-between gap-space-md">
        {/* Navigation Month/Year */}
        <div className="flex items-center gap-space-md w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-space-xs">
            <button
              aria-label="Previous Month"
              id="cal-prev"
              className="w-10 h-10 rounded-lg bg-surface-container-low border-2 border-on-surface flex items-center justify-center shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              type="button"
              onClick={onPrevMonth}
            >
              <span className="material-symbols-outlined text-on-surface">chevron_left</span>
            </button>
            <button
              aria-label="Next Month"
              id="cal-next"
              className="w-10 h-10 rounded-lg bg-surface-container-low border-2 border-on-surface flex items-center justify-center shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              type="button"
              onClick={onNextMonth}
            >
              <span className="material-symbols-outlined text-on-surface">chevron_right</span>
            </button>
          </div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span
              className="font-headline-md text-headline-md text-on-surface tracking-tight"
              id="cal-month-label"
            >
              {loading ? 'Month 2025' : `${MONTH_NAMES[viewMonth]} ${viewYear}`}
            </span>
            <span className="font-label-md text-label-md px-2 py-0.5 bg-primary-fixed text-on-primary-fixed border border-on-surface rounded-full font-bold">
              Active Cycle
            </span>
          </div>
        </div>

        {/* Quick View Toggles & Export (inert as in the old page) */}
        <div className="flex items-center gap-space-sm w-full md:w-auto justify-end">
          <button
            className="p-2 sm:px-space-md sm:py-2 bg-surface-container-lowest border-2 border-on-surface rounded-lg font-label-md text-label-md text-on-surface shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center gap-1.5"
            type="button"
          >
            <span className="material-symbols-outlined text-base">file_download</span>
            <span className="hidden sm:inline">Export .iCal</span>
          </button>
        </div>
      </div>

      {/* Calendar Viewport */}
      <div className="w-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] overflow-hidden flex flex-col">
        <div className="w-full overflow-x-auto">
          <div className="min-w-[540px] md:min-w-0">
            {/* Days of Week Header */}
            <div className="grid grid-cols-7 border-b-2 border-on-surface bg-surface-container-high text-center">
              {WEEKDAYS.map((day, idx) => (
                <div
                  key={day}
                  className={`py-2.5 font-label-lg text-label-lg text-on-surface ${
                    idx < WEEKDAYS.length - 1 ? 'border-r-2 border-on-surface ' : ''
                  }uppercase tracking-wider`}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* 7x5 / 7x6 Calendar Matrix */}
            <div className="grid grid-cols-7 auto-rows-fr bg-on-surface gap-[2px]" id="calendar-grid">
              {!loading && (
                <>
                  {leadingDays.map((dayNum) => (
                    <div
                      key={`prev-${dayNum}`}
                      className="calendar-cell calendar-cell--empty min-w-0"
                    >
                      <span className="calendar-date-number">{dayNum}</span>
                    </div>
                  ))}

                  {Array.from({ length: daysInMonth }, (_, idx) => {
                    const day = idx + 1;
                    const isToday =
                      day === today.getDate() &&
                      viewMonth === today.getMonth() &&
                      viewYear === today.getFullYear();
                    const cellClass = isToday
                      ? 'calendar-cell calendar-cell--today min-w-0'
                      : 'calendar-cell min-w-0';
                    const dateLabel = isToday ? `${day} (Today)` : day;
                    const daySubs = renewalsByDay[day] || [];

                    return (
                      <div key={`day-${day}`} className={cellClass}>
                        <span className="calendar-date-number">{dateLabel}</span>
                        {daySubs.map((sub, subIdx) => {
                          const absDiffDays = Math.floor(
                            (new Date(viewYear, viewMonth, day) - today) / 86400000
                          );
                          const urg = getUrgencyClass(absDiffDays);
                          return (
                            <div
                              key={`${sub.id}-${subIdx}`}
                              className={`calendar-tag calendar-tag--${urg} min-w-0`}
                            >
                              {urg === 'overdue' && (
                                <span className="material-symbols-outlined shrink-0">warning</span>
                              )}
                              <span className="truncate">{sub.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}

                  {trailingDays.map((dayNum) => (
                    <div
                      key={`next-${dayNum}`}
                      className="calendar-cell calendar-cell--empty min-w-0"
                    >
                      <span className="calendar-date-number">{dayNum}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
