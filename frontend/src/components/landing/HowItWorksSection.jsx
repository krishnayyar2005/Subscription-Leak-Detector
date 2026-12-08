const STEPS = [
  {
    number: '01',
    badgeClass: 'bg-primary text-on-primary',
    title: 'Connect Accounts',
    description:
      'Securely link your payment cards and accounts with Plaid. Read-only tokenization guarantees ESSARA can never move funds or execute transactions without consent.',
    footerIcon: 'lock',
    footerLabel: 'Read-Only 256-Bit TLS',
  },
  {
    number: '02',
    badgeClass: 'bg-secondary text-on-secondary',
    title: 'Detect Overlaps',
    description:
      'The proprietary ESSARA Cross-Overlap Algorithm indexes every active recurring bill, highlighting overlapping utility, zombie subscriptions, and price creep.',
    footerIcon: 'auto_graph',
    footerLabel: 'Sub-Second Heuristic Matching',
  },
  {
    number: '03',
    badgeClass: 'bg-tertiary text-on-tertiary',
    title: 'Slash Redundant Spend',
    description:
      'Review your personalized action plan. Tap to cancel unneeded services using direct cancellation portals or auto-generated contractual termination letters.',
    footerIcon: 'savings',
    footerLabel: 'Immediate Retained Cash',
  },
];

// How It Works 3-step roadmap section (copied 1:1 from old_frontend/index/index.html).
export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="w-full py-20 px-6 lg:px-12 bg-surface-container-high border-t-2 border-b-2 border-on-surface"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 font-label-md text-label-md uppercase tracking-wider text-primary font-bold">
              <span className="material-symbols-outlined text-base">route</span>
              <span>Three Simple Steps</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
              How It Works
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Zero spreadsheet manual inputs. Secure, read-only institutional bank sync takes less than 60 seconds.
          </p>
        </div>

        {/* 3 Tactile Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-surface-container-lowest border-2 border-on-surface rounded-xl p-8 shadow-[5px_5px_0px_var(--shadow-color)] flex flex-col gap-6 relative"
            >
              <div
                className={`w-12 h-12 ${step.badgeClass} font-headline-md text-headline-md font-bold rounded-lg border-2 border-on-surface flex items-center justify-center shadow-[3px_3px_0px_var(--shadow-color)]`}
              >
                {step.number}
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {step.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {step.description}
                </p>
              </div>
              <div className="mt-auto pt-4 border-t border-outline-variant flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm uppercase font-bold">
                <span className="material-symbols-outlined text-sm">{step.footerIcon}</span>
                <span>{step.footerLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
