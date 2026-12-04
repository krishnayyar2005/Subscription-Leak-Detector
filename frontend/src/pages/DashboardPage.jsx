import ActiveSubsCard from '../components/dashboard/ActiveSubsCard.jsx';
import BudgetStatusCard from '../components/dashboard/BudgetStatusCard.jsx';
import DashboardHeader from '../components/dashboard/DashboardHeader.jsx';
import MonthlySpendCard from '../components/dashboard/MonthlySpendCard.jsx';
import ProjectedLeakCard from '../components/dashboard/ProjectedLeakCard.jsx';
import { useBudget } from '../hooks/useBudget.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useSubscriptionData } from '../hooks/useSubscriptionData.js';

// Main dashboard overview page (replaces old_frontend/dashboard/dashboard.html; Step 14A implements header + 4 stat cards).
export default function DashboardPage() {
  // old_frontend/dashboard/dashboard.html had no <title> tag, so keep 'ESSARA - Dashboard'.
  useDocumentTitle('ESSARA - Dashboard');

  const { subs, analysis } = useSubscriptionData();
  const { budget, saveBudget } = useBudget();

  const monthlyTotal =
    analysis && analysis.summary ? analysis.summary.monthlyTotal || 0 : 0;
  const totalMonthlyLeak =
    analysis && analysis.overlaps ? analysis.overlaps.totalMonthlyLeak || 0 : 0;

  return (
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-5rem)]">
      <div className="flex flex-col w-full">
        <div className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-margin md:px-margin-desktop py-space-xl flex flex-col gap-space-xl">
          <DashboardHeader />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-desktop">
            <ActiveSubsCard count={subs.length} />
            <MonthlySpendCard monthlyTotal={monthlyTotal} />
            <ProjectedLeakCard totalMonthlyLeak={totalMonthlyLeak} />
            <BudgetStatusCard
              budget={budget}
              monthlyTotal={monthlyTotal}
              onSaveBudget={saveBudget}
            />
          </div>

          {/* TEMPORARY: overlaps / upcoming / leak tide come in Step 14B */}
          <div className="p-space-lg bg-surface-container-lowest border-2 border-on-surface rounded-xl text-on-surface-variant font-body-md text-body-md">
            Dashboard overlaps, upcoming renewals, and leak tide come in Step 14B.
          </div>
        </div>
      </div>
    </main>
  );
}
