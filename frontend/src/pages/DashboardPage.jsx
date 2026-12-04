import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

// Placeholder for the main dashboard page (replaces old_frontend/dashboard/dashboard.html).
export default function DashboardPage() {
  // old_frontend/dashboard/dashboard.html had no <title> tag, so use 'ESSARA - Dashboard'.
  useDocumentTitle('ESSARA - Dashboard');

  return (
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-5rem)]">
      <div className="p-margin-desktop">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          DashboardPage (placeholder)
        </h1>
      </div>
    </main>
  );
}
