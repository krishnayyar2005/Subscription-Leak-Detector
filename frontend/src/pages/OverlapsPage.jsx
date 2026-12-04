import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

// Placeholder for the duplicate/overlap detector page (replaces old_frontend/overlaps/index.html).
export default function OverlapsPage() {
  useDocumentTitle('ESSARA - Overlaps');

  return (
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-5rem)]">
      <div className="p-margin-desktop">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          OverlapsPage (placeholder)
        </h1>
      </div>
    </main>
  );
}
