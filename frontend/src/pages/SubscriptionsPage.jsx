import SubscriptionDirectory from '../components/subscriptions/SubscriptionDirectory.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useSubscriptionData } from '../hooks/useSubscriptionData.js';

// Subscriptions management page (replaces old_frontend/subscription/subscription.html; add form comes in Step 16).
export default function SubscriptionsPage() {
  useDocumentTitle('ESSARA - Subscriptions');

  const { subs, analysis, loading, reload } = useSubscriptionData();

  return (
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-5rem)]">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-space-xl flex flex-col gap-space-xl">
          {/* PAGE HEADER BLOCK */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md border-b-2 border-on-surface pb-space-lg">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-sm">
                <span className="px-space-sm py-0.5 bg-primary text-on-primary font-label-sm text-label-sm uppercase rounded border-2 border-on-surface shadow-[2px_2px_0px_#1a1a28]">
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

          {/* MAIN TWO-COLUMN SPLIT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
            {/* TEMPORARY: add-subscription form comes in Step 16 */}
            <section className="lg:col-span-5 bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_#1a1a28] p-space-lg text-on-surface-variant font-body-md text-body-md">
              Add-subscription form comes in Step 16.
            </section>

            <SubscriptionDirectory
              subs={subs}
              analysis={analysis}
              loading={loading}
              reload={reload}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
