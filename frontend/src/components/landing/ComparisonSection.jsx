// Systematic Optimization (Before vs. After ESSARA) section (copied 1:1 from old_frontend/index/index.html).
export default function ComparisonSection() {
  return (
    <section className="w-full py-20 px-6 lg:px-12 bg-surface">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-3">
          <div className="inline-flex items-center justify-center gap-2 font-label-md text-label-md uppercase tracking-wider text-secondary font-bold">
            <span className="material-symbols-outlined text-base">tune</span>
            <span>Quantifiable Performance</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
            Systematic Optimization: Before vs. After ESSARA
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            See the stark contrast between ambiguous auto-renewals and systematic stack clarity.
          </p>
        </div>

        {/* Comparative Dual Bento Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* BEFORE: Chaotic & Leaking */}
          <div className="bg-error-container/30 border-2 border-on-surface rounded-xl p-8 shadow-[5px_5px_0px_var(--shadow-color)] flex flex-col justify-between gap-6 relative">
            <div className="absolute -top-3.5 left-6 bg-tertiary text-on-tertiary font-label-sm text-label-sm uppercase px-3 py-1 border-2 border-on-surface rounded-full shadow-[2px_2px_0px_var(--shadow-color)] font-bold">
              Status Quo / Unmonitored
            </div>
            <div className="flex flex-col gap-4 mt-2">
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary">cancel</span>
                Silent Cash Bleed
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Subscriptions auto-charge quietly on staggered dates across multiple credit cards. Micro-charges of $8, $14, and $29 accumulate into thousands in unaccounted overhead.
              </p>
              <ul className="space-y-3 pt-2 font-body-md text-body-md text-on-surface">
                <li className="flex items-center gap-3 bg-surface-container-lowest p-3 border-2 border-on-surface rounded-md">
                  <span className="material-symbols-outlined text-error text-lg">close</span>
                  <span>Unused Gym &amp; Fitness subscriptions billed continuously</span>
                </li>
                <li className="flex items-center gap-3 bg-surface-container-lowest p-3 border-2 border-on-surface rounded-md">
                  <span className="material-symbols-outlined text-error text-lg">close</span>
                  <span>Duplicate cloud photo storage across 3 ecosystems</span>
                </li>
                <li className="flex items-center gap-3 bg-surface-container-lowest p-3 border-2 border-on-surface rounded-md">
                  <span className="material-symbols-outlined text-error text-lg">close</span>
                  <span>Silent tier bumps after introductory 3-month trials</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t-2 border-on-surface flex items-center justify-between">
              <span className="font-label-md text-label-md uppercase text-on-surface-variant font-bold">
                Estimated Monthly Leakage
              </span>
              <span className="font-tabular-stat text-tabular-stat text-tertiary">
                +$182.40/mo
              </span>
            </div>
          </div>

          {/* AFTER: Optimized & Decisive */}
          <div className="bg-secondary-container/20 border-2 border-on-surface rounded-xl p-8 shadow-[5px_5px_0px_var(--shadow-color)] flex flex-col justify-between gap-6 relative">
            <div className="absolute -top-3.5 left-6 bg-secondary text-on-secondary font-label-sm text-label-sm uppercase px-3 py-1 border-2 border-on-surface rounded-full shadow-[2px_2px_0px_var(--shadow-color)] font-bold">
              With ESSARA Structured Audit
            </div>
            <div className="flex flex-col gap-4 mt-2">
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">check_circle</span>
                Total Sovereignty &amp; Clean Stack
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Every recurrent transaction is cross-checked against utility indexes. Redundancies are flagged instantly with pre-scripted 1-click cancellation paths.
              </p>
              <ul className="space-y-3 pt-2 font-body-md text-body-md text-on-surface">
                <li className="flex items-center gap-3 bg-surface-container-lowest p-3 border-2 border-on-surface rounded-md">
                  <span className="material-symbols-outlined text-secondary text-lg">check</span>
                  <span>Instant single-pane consolidation of all household cards</span>
                </li>
                <li className="flex items-center gap-3 bg-surface-container-lowest p-3 border-2 border-on-surface rounded-md">
                  <span className="material-symbols-outlined text-secondary text-lg">check</span>
                  <span>Zero unintentional trial conversions via pre-alerts</span>
                </li>
                <li className="flex items-center gap-3 bg-surface-container-lowest p-3 border-2 border-on-surface rounded-md">
                  <span className="material-symbols-outlined text-secondary text-lg">check</span>
                  <span>Automated negotiation triggers for enterprise and SaaS seats</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t-2 border-on-surface flex items-center justify-between">
              <span className="font-label-md text-label-md uppercase text-on-surface-variant font-bold">
                Monthly Capital Preserved
              </span>
              <span className="font-tabular-stat text-tabular-stat text-secondary">
                $2,188/year
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
