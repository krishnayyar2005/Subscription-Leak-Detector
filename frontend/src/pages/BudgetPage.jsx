import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

// Placeholder for the budget caps page (replaces old_frontend/budget/budget.html).
export default function BudgetPage() {
  useDocumentTitle('ESSARA - Budget');

  return (
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-5rem)]">
      <div className="p-margin-desktop">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          BudgetPage (placeholder)
        </h1>
      </div>
    </main>
  );
}
