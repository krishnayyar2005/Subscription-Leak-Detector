// Active Subscriptions stat card (copied 1:1 from old_frontend/dashboard/dashboard.html).
export default function ActiveSubsCard({ count }) {
  return (
    <div className="h-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[4px_4px_0px_var(--shadow-color)] flex flex-col justify-between overflow-hidden">
      <div className="p-space-md border-b-2 border-on-surface flex items-center justify-between bg-surface-container-low">
        <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant font-bold">
          Active Subs
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm rounded-full border border-on-surface">
          +3 this month
        </span>
      </div>
      <div className="p-space-lg flex flex-col gap-1">
        <div className="font-tabular-stat text-tabular-stat text-on-surface" id="stat-active-subs">
          {count}
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
          <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
          All providers responsive
        </p>
      </div>
    </div>
  );
}
