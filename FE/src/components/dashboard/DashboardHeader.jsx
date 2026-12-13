// Overview page header card (copied 1:1 from old_frontend/dashboard/dashboard.html; "Sync Accounts" is inert as in the old app).
export default function DashboardHeader() {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md bg-surface-container-lowest p-space-lg rounded-xl border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)] relative overflow-hidden">
      <div className="flex flex-col gap-space-xs z-10">
        <div className="inline-flex items-center gap-2 self-start px-2.5 py-1 bg-primary-fixed text-on-primary-fixed rounded-full border-2 border-on-surface text-label-sm font-label-sm uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          Audit Active • Cycle Q2
        </div>
        <h1 className="font-headline-lg text-headline-lg text-on-surface uppercase tracking-tight">
          Overview
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
          Monitor redundant subscriptions, track leakage, and optimize your monthly burn.
        </p>
      </div>
      <div className="flex items-center gap-space-sm z-10">
        <div className="flex items-center gap-2 px-3 py-2 bg-surface-container-high border-2 border-on-surface rounded-lg shadow-[2px_2px_0px_var(--shadow-color)]">
          <span className="material-symbols-outlined text-secondary text-base">verified</span>
          <span className="font-label-md text-label-md text-on-surface font-bold">
            14 Apps Audited
          </span>
        </div>
        <button
          className="flex items-center gap-1.5 px-4 py-2 bg-primary-container text-on-primary font-label-lg text-label-lg rounded-lg border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
          type="button"
        >
          <span className="material-symbols-outlined text-base">sync</span>
          Sync Accounts
        </button>
      </div>
    </div>
  );
}
