import AddSubscriptionForm from '../components/subscriptions/AddSubscriptionForm.jsx';
import SubscriptionDirectory from '../components/subscriptions/SubscriptionDirectory.jsx';
import DataStatus from '../components/ui/DataStatus.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useSubscriptionData } from '../hooks/useSubscriptionData.js';

// Complete Subscriptions management page (replaces old_frontend/subscription/subscription.html).
export default function SubscriptionsPage() {
  useDocumentTitle('ESSARA - Subscriptions');

  const { subs, analysis, loading, error, reload, retry } = useSubscriptionData();

  return (
    <main className="w-full pt-20 pb-space-xl bg-surface min-h-screen">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-margin md:px-margin-desktop pt-space-md pb-space-xl flex flex-col gap-space-lg">
          {/* PAGE HEADER BLOCK */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md border-b-2 border-on-surface pb-space-md">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-sm">
                <span className="px-space-sm py-0.5 bg-primary text-on-primary font-label-sm text-label-sm uppercase rounded border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)]">
                  LEDGER v4.2
                </span>
                <span className="flex items-center gap-1 font-label-md text-label-md text-secondary font-bold">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-secondary border border-on-surface animate-pulse"></span>
                  ACTIVE RECURRENCES
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                Subscriptions
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                Manage active services, billing cycles, and payment methods with precision stack reconciliation.
              </p>
            </div>
          </div>

          <DataStatus loading={loading} error={error} onRetry={retry} />

          {/* MAIN TWO-COLUMN SPLIT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch">
            <AddSubscriptionForm onAdded={reload} />

            <SubscriptionDirectory
              subs={subs}
              analysis={analysis}
              loading={loading}
              error={error}
              reload={reload}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
