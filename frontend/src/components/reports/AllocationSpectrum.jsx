const SEGMENT_STYLES = [
  { swatch: 'bg-primary-container', bar: 'bg-primary-container text-on-primary' },
  { swatch: 'bg-secondary', bar: 'bg-secondary text-on-secondary' },
  { swatch: 'bg-surface-tint', bar: 'bg-surface-tint text-on-primary' },
  { swatch: 'bg-surface-dim', bar: 'bg-surface-dim text-on-surface' },
  { swatch: 'bg-outline-variant', bar: 'bg-outline-variant text-on-surface' },
];

// Category Allocation Spectrum card driven by real analysis.byCategory percentages.
export default function AllocationSpectrum({ categories = [], loading = false }) {
  return (
    <div className="xl:col-span-12 bg-surface-container-lowest rounded-xl p-space-lg flex flex-col gap-space-md border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <div>
          <h2 className="font-title-lg text-title-lg text-on-surface">
            Category Allocation Spectrum
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Relative investment distribution across active categories
          </p>
        </div>
        {!loading && categories.length > 0 && (
          <div className="flex items-center gap-space-md flex-wrap text-on-surface font-label-sm text-label-sm">
            {categories.map((c, idx) => {
              const style = SEGMENT_STYLES[idx % SEGMENT_STYLES.length];
              const pct = Number(c.percentage || 0);
              return (
                <span key={c.category} className="flex items-center gap-1.5">
                  <span className={`w-3 h-3 rounded ${style.swatch} border border-on-surface`}></span>{' '}
                  {`${c.category} ${pct.toFixed(1)}%`}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Solid multi-segment bar */}
      <div className="w-full h-8 bg-surface-container rounded-lg p-1 flex gap-1 border-2 border-on-surface overflow-hidden">
        {!loading && categories.length > 0 ? (
          categories.map((c, idx) => {
            const style = SEGMENT_STYLES[idx % SEGMENT_STYLES.length];
            const pct = Number(c.percentage || 0);
            return (
              <div
                key={c.category}
                className={`h-full ${style.bar} rounded flex items-center justify-center font-label-sm text-label-sm overflow-hidden px-0.5`}
                style={{ width: `${pct}%` }}
                title={`${c.category}: ${pct.toFixed(1)}%`}
              >
                {pct >= 6 && <span className="truncate">{`${pct.toFixed(1)}%`}</span>}
              </div>
            );
          })
        ) : (
          <div className="w-full h-full flex items-center justify-center font-label-sm text-label-sm text-on-surface-variant">
            {loading ? 'Loading allocation...' : 'No category spend data yet.'}
          </div>
        )}
      </div>
    </div>
  );
}
