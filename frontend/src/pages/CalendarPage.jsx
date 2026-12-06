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
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-5rem)]" id="view-calendar">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-gutter md:px-margin-desktop py-space-xl flex flex-col gap-space-xl">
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
