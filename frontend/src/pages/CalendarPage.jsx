import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

// Placeholder for the billing calendar page (replaces old_frontend/calendar/calendar.html).
export default function CalendarPage() {
  useDocumentTitle('ESSARA - Renewal Calendar');

  return (
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-5rem)]">
      <div className="p-margin-desktop">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          CalendarPage (placeholder)
        </h1>
      </div>
    </main>
  );
}
