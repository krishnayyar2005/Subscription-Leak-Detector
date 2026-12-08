import OverlapCluster from '../components/overlaps/OverlapCluster.jsx';
import OverlapsStats from '../components/overlaps/OverlapsStats.jsx';
import DataStatus from '../components/ui/DataStatus.jsx';
import { useDeleteSubscription } from '../hooks/useDeleteSubscription.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useSubscriptionData } from '../hooks/useSubscriptionData.js';
import { buildOverlaps } from '../utils/overlaps.js';

// Overlaps detection and cluster resolution page (replaces old_frontend/overlaps/index.html).
export default function OverlapsPage() {
  useDocumentTitle('ESSARA - Overlaps');

  const { subs, analysis, loading, error, reload, retry } = useSubscriptionData();
  const { overlaps, totalLeak } = buildOverlaps(analysis, subs);
  const handleDelete = useDeleteSubscription(reload);

  return (
    <main className="w-full pt-20 pb-space-xl bg-surface min-h-screen">
      <div className="flex flex-col w-full">
        {/* Interactive Audit & Resolution Bar */}
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-margin md:px-margin-desktop py-space-xl flex flex-col gap-space-xl">
          {/* Header Context */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md border-b-2 border-on-surface pb-space-lg">
            <div className="flex flex-col gap-space-xs">
              <div className="inline-flex items-center gap-space-xs self-start px-space-sm py-0.5 rounded-full bg-surface-container-high text-on-surface border border-on-surface">
                <span className="material-symbols-outlined text-base text-primary">rule_folder</span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Redundancy Engine v3.4
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                Subscription Overlaps
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                Automated analysis detected duplicate capabilities across active accounts. Pruning marked redundancies will instantly recover trapped budget.
              </p>
            </div>
          </div>

          <DataStatus loading={loading} error={error} onRetry={retry} />

          <OverlapsStats groupCount={overlaps.length} totalLeak={totalLeak} />

          {/* Redundancy Cluster Deck Header */}
          <div className="flex items-center justify-between mt-space-sm pt-space-xs">
            <div className="flex items-center gap-space-sm">
              <h2 className="font-title-lg text-title-lg text-on-surface font-bold">
                Detected Overlap Clusters
              </h2>
            </div>
            <div className="text-on-surface-variant font-body-sm text-body-sm hidden sm:block">
              Sorted by highest financial bleed
            </div>
          </div>

          {/* Dynamic Injection Container */}
          <section className="flex flex-col gap-6 w-full" id="overlaps-list-container">
            {!loading &&
              (overlaps.length > 0 ? (
                overlaps.map((overlap) => (
                  <OverlapCluster
                    key={overlap.category}
                    overlap={overlap}
                    onDelete={handleDelete}
                  />
                ))
              ) : !error ? (
                <div className="p-4 text-center font-body text-on-surface-variant">
                  No overlaps yet.
                </div>
              ) : null)}
          </section>
        </div>
      </div>
    </main>
  );
}
