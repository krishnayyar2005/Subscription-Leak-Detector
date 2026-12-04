import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

// Placeholder for the analytics & reports page (replaces old_frontend/reports/reports.html).
export default function ReportsPage() {
  useDocumentTitle('ESSARA - Reports');

  return (
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-5rem)]">
      <div className="p-margin-desktop">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          ReportsPage (placeholder)
        </h1>
      </div>
    </main>
  );
}
