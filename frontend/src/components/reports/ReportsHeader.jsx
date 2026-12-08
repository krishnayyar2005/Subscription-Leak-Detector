// Reports page header with inert period toggles and CSV export trigger (copied 1:1 from old_frontend/reports/reports.html).
export default function ReportsHeader({ onExport }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg border-b-2 border-on-surface pb-space-lg">
      <div className="flex flex-col gap-space-xs max-w-2xl">
        <div className="flex flex-wrap items-center gap-space-sm">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface border border-on-surface font-label-sm text-label-sm uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            Fiscal Audit Q3 Active
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant font-mono">
            REF: ESS-REP-2024-09
          </span>
        </div>
        <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
          Category Spend Report
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Detailed breakdown of software expenditures, tax deductions, and stack allocation.
        </p>
      </div>

      {/* Action Tools & Export (inert as in the old page) */}
      <div className="flex flex-wrap items-center gap-space-sm">
        <div className="inline-flex p-1 bg-surface-container-low rounded-lg shadow-sm border-2 border-on-surface">
          <button
            className="px-space-md py-1.5 font-label-md text-label-md text-on-surface rounded transition-all bg-surface border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)]"
            type="button"
          >
            Monthly
          </button>
          <button
            className="px-space-md py-1.5 font-label-md text-label-md text-on-surface-variant hover:text-on-surface rounded transition-all"
            type="button"
          >
            Quarterly
          </button>
          <button
            className="px-space-md py-1.5 font-label-md text-label-md text-on-surface-variant hover:text-on-surface rounded transition-all"
            type="button"
          >
            Yearly
          </button>
        </div>
        <div className="relative inline-block" id="exportMenuDropdown">
          <button
            className="flex items-center gap-space-xs px-space-lg py-2.5 bg-primary-container text-on-primary font-label-lg text-label-lg rounded-lg border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)] hover:shadow-[6px_6px_0px_var(--shadow-color)] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            id="reports-export-btn"
            type="button"
            onClick={onExport}
          >
            <span className="material-symbols-outlined text-lg">download</span>
            <span>Export Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}
