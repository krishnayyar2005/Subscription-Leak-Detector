import ActiveSubsCard from '../components/dashboard/ActiveSubsCard.jsx';
import BudgetStatusCard from '../components/dashboard/BudgetStatusCard.jsx';
import DataStatus from '../components/ui/DataStatus.jsx';
import DashboardHeader from '../components/dashboard/DashboardHeader.jsx';
import LeakTideCard from '../components/dashboard/LeakTideCard.jsx';
import MonthlySpendCard from '../components/dashboard/MonthlySpendCard.jsx';
import OverlapsPreviewCard from '../components/dashboard/OverlapsPreviewCard.jsx';
import ProjectedLeakCard from '../components/dashboard/ProjectedLeakCard.jsx';
import UpcomingCard from '../components/dashboard/UpcomingCard.jsx';
import { useBudget } from '../hooks/useBudget.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useSubscriptionData } from '../hooks/useSubscriptionData.js';
import { buildOverlaps } from '../utils/overlaps.js';

// Complete dashboard overview page (replaces old_frontend/dashboard/dashboard.html).
export default function DashboardPage() {
  // old_frontend/dashboard/dashboard.html had no <title> tag, so keep 'ESSARA - Dashboard'.
  useDocumentTitle('ESSARA - Dashboard');

  const { subs, analysis, loading, error, retry } = useSubscriptionData();
  const { budget, saveBudget } = useBudget();

  const monthlyTotal = analysis.summary?.monthlyTotal || 0;
  const { overlaps, totalLeak } = buildOverlaps(analysis, subs);

  return (
    <main className="w-full pt-20 pb-space-xl bg-surface min-h-screen">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-margin md:px-margin-desktop py-space-xl grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-space-xl items-start">
          <DashboardHeader />

          <div className="min-w-0 flex flex-col gap-space-xl">
            <DataStatus loading={loading} error={error} onRetry={retry} />

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-desktop items-stretch">
              <ActiveSubsCard count={subs.length} />
              <MonthlySpendCard monthlyTotal={monthlyTotal} />
              <ProjectedLeakCard totalMonthlyLeak={totalLeak} />
              <BudgetStatusCard
                budget={budget}
                monthlyTotal={monthlyTotal}
                onSaveBudget={saveBudget}
              />
            </div>

            <div className="flex flex-col xl:grid xl:grid-cols-12 gap-gutter-desktop items-stretch">
              <OverlapsPreviewCard overlaps={overlaps} loading={loading} error={error} />
              <UpcomingCard subs={subs} loading={loading} error={error} />
            </div>

            <LeakTideCard monthlyTotal={monthlyTotal} totalLeak={totalLeak} budget={budget} />
          </div>
        </div>
      </div>
    </main>
  );
}
