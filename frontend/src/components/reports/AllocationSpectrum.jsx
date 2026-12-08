// Static Category Allocation Spectrum card (copied 1:1 from old_frontend/reports/reports.html).
export default function AllocationSpectrum() {
  return (
    <div className="xl:col-span-12 bg-surface-container-lowest rounded-xl p-space-lg flex flex-col gap-space-md border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <div>
          <h2 className="font-title-lg text-title-lg text-on-surface">
            Category Allocation Spectrum
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Relative monthly investment distribution across operational layers
          </p>
        </div>
        <div className="flex items-center gap-space-md flex-wrap text-on-surface font-label-sm text-label-sm">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-primary-container border border-on-surface"></span>{' '}
            Infrastructure 60.9%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-secondary border border-on-surface"></span> Dev
            Tools 23.5%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-surface-tint border border-on-surface"></span> AI
            &amp; Design 9.2%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-surface-dim border border-on-surface"></span> Notes
            3.7%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-outline-variant border border-on-surface"></span>{' '}
            Media 2.7%
          </span>
        </div>
      </div>

      {/* Solid multi-segment bar */}
      <div className="w-full h-8 bg-surface-container rounded-lg p-1 flex gap-1 border-2 border-on-surface overflow-hidden">
        <div
          className="h-full bg-primary-container rounded flex items-center justify-center text-on-primary font-label-sm text-label-sm overflow-hidden px-0.5"
          style={{ width: '60.87%' }}
          title="Infrastructure & Cloud: 60.9%"
        >
          <span className="truncate">60.9%</span>
        </div>
        <div
          className="h-full bg-secondary rounded flex items-center justify-center text-on-secondary font-label-sm text-label-sm overflow-hidden px-0.5"
          style={{ width: '23.48%' }}
          title="Dev Tools: 23.5%"
        >
          <span className="truncate">23.5%</span>
        </div>
        <div
          className="h-full bg-surface-tint rounded flex items-center justify-center text-on-primary font-label-sm text-label-sm overflow-hidden px-0.5"
          style={{ width: '9.24%' }}
          title="AI & Design: 9.2%"
        >
          <span className="truncate">9.2%</span>
        </div>
        <div
          className="h-full bg-surface-dim rounded"
          style={{ width: '3.7%' }}
          title="Productivity: 3.7%"
        ></div>
        <div
          className="h-full bg-outline-variant rounded"
          style={{ width: '2.71%' }}
          title="Media & Utilities: 2.7%"
        ></div>
      </div>
    </div>
  );
}
