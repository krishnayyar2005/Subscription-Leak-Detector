import AllocationSpectrum from '../components/reports/AllocationSpectrum.jsx';
import CategoryTable from '../components/reports/CategoryTable.jsx';
import ReportsHeader from '../components/reports/ReportsHeader.jsx';
import ReportsMetrics from '../components/reports/ReportsMetrics.jsx';
import DataStatus from '../components/ui/DataStatus.jsx';
import { useCurrency } from '../hooks/useCurrency.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useSubscriptionData } from '../hooks/useSubscriptionData.js';
import { buildOverlaps } from '../utils/overlaps.js';

// Category Spend Reports page (replaces old_frontend/reports/reports.html & js/script.js renderReports).
export default function ReportsPage() {
  useDocumentTitle('ESSARA - Reports');

  const { subs, analysis, loading, error, retry } = useSubscriptionData();
  const { rate, symbol } = useCurrency();

  const monthlyTotal = analysis?.summary?.monthlyTotal || 0;
  const categories = Array.isArray(analysis?.byCategory) ? analysis.byCategory : [];
  const overlapCats = buildOverlaps(analysis, subs).overlaps.map((o) => o.category);

  // Builds a UTF-8 BOM CSV from the category breakdown and downloads it as essara_reports.csv.
  function handleExport() {
    const rows = Array.isArray(analysis?.byCategory) ? analysis.byCategory : [];
    const overlapSet = new Set(buildOverlaps(analysis, subs).overlaps.map((o) => o.category));

    let csv = 'Category,Count,Monthly Total,Annual Total,Status\n';
    for (const row of rows) {
      const name = String(row.category || '').replace(/"/g, '""');
      const count = row.count ?? 0;
      const monthly = `${symbol}${(Number(row.monthly || 0) * rate).toFixed(2)}`;
      const annual = `${symbol}${(Number(row.annual || 0) * rate).toFixed(2)}`;
      const status = overlapSet.has(row.category) ? 'Overlap' : 'Healthy';
      csv += `"${name}",${count},${monthly},${annual},${status}\n`;
    }

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'essara_reports.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <main className="w-full pt-20 pb-space-xl bg-surface min-h-screen" id="view-reports">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-margin md:px-margin-desktop py-space-xl flex flex-col gap-space-xl">
          <ReportsHeader onExport={handleExport} />

          <DataStatus loading={loading} error={error} onRetry={retry} />

          <ReportsMetrics monthlyTotal={monthlyTotal} />

          {/* Spending Breakdown & Structural Visual Distribution */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg items-start">
            <AllocationSpectrum />

            <CategoryTable
              categories={categories}
              overlapCats={overlapCats}
              loading={loading}
            />

            {/* Domain Overlap Insight & Redundancy Alert Banner (static placeholder as in the old page) */}
            <div className="xl:col-span-12 bg-surface-container-lowest rounded-xl p-space-lg flex flex-col md:flex-row items-center justify-between gap-space-lg border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)]">
              <div className="flex items-center gap-space-md">
                <div className="w-14 h-14 rounded-xl bg-tertiary-container border-2 border-on-surface flex items-center justify-center text-on-tertiary flex-shrink-0 shadow-[2px_2px_0px_var(--shadow-color)]">
                  <span className="material-symbols-outlined text-3xl">auto_fix_high</span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      AI &amp; Design Stack Overlap Identified
                    </h3>
                    <span className="px-2 py-0.5 bg-tertiary-container text-on-tertiary rounded-full font-label-sm text-label-sm border border-on-surface">
                      High Impact
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                    Midjourney ($30/mo) and OpenAI DALL-E enterprise credits show a 94% prompt capability overlap. Consolidation yields{' '}
                    <strong className="text-secondary font-bold">$360.00/yr</strong> in reclaimed capital.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm flex-shrink-0 w-full md:w-auto">
                <button
                  className="w-full md:w-auto px-space-lg py-2.5 bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md rounded-lg transition-all border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)]"
                  type="button"
                >
                  Dismiss
                </button>
                <button
                  className="w-full md:w-auto px-space-lg py-2.5 bg-tertiary-container text-on-tertiary font-label-lg text-label-lg rounded-lg transition-all flex items-center justify-center gap-1.5 border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--shadow-color)]"
                  type="button"
                >
                  <span className="material-symbols-outlined text-lg">merge</span>
                  <span>Consolidate Stack</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
