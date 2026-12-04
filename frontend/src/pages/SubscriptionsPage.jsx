import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

// Placeholder for the subscriptions management page (replaces old_frontend/subscription/subscription.html).
export default function SubscriptionsPage() {
  useDocumentTitle('ESSARA - Subscriptions');

  return (
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-5rem)]">
      <div className="p-margin-desktop">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          SubscriptionsPage (placeholder)
        </h1>
      </div>
    </main>
  );
}
