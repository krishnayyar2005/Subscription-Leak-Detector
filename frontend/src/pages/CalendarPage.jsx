import { useState } from 'react';
import CalendarGrid from '../components/calendar/CalendarGrid.jsx';
import UpcomingRenewals from '../components/calendar/UpcomingRenewals.jsx';
import DataStatus from '../components/ui/DataStatus.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useSubscriptionData } from '../hooks/useSubscriptionData.js';

function getTodayZeroed() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

// Renewal Calendar page (replaces old_frontend/calendar/calendar.html & calendar/js/calendar.js).
export default function CalendarPage() {
  useDocumentTitle('ESSARA - Renewal Calendar');

  const [today] = useState(getTodayZeroed);
  const [viewMonth, setViewMonth] = useState(() => today.getMonth());
  const [viewYear, setViewYear] = useState(() => today.getFullYear());

  const { subs, loading, error, retry } = useSubscriptionData();

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <main className="w-full pt-20 pb-space-xl bg-surface min-h-screen" id="view-calendar">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-margin md:px-margin-desktop py-space-xl flex flex-col gap-space-xl">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md border-b-2 border-on-surface pb-space-lg">
            <div className="flex flex-col gap-space-xs">
              <div className="inline-flex items-center gap-space-xs self-start px-space-sm py-0.5 rounded-full bg-surface-container-high text-on-surface border border-on-surface">
                <span className="material-symbols-outlined text-base text-primary">calendar_month</span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Billing Schedule
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                Renewal Calendar
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                Track upcoming renewal dates, overdue debits, and monthly billing cadence.
              </p>
            </div>
          </div>

          <DataStatus loading={loading} error={error} onRetry={retry} />
          <CalendarGrid
            subs={subs}
            loading={loading}
            today={today}
            viewMonth={viewMonth}
            viewYear={viewYear}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
          />
          <UpcomingRenewals subs={subs} loading={loading} error={error} today={today} />
        </div>
      </div>
    </main>
  );
}
