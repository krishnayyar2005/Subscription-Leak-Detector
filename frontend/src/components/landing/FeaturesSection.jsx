const FEATURES = [
  {
    icon: 'radar',
    iconBoxClass:
      'bg-surface-container-high text-primary group-hover:bg-primary group-hover:text-on-primary',
    title: 'Automated Detection',
    description:
      'Deep scans parse statements across 11,000+ banks. ESSARA automatically strips merchant masking codes to reveal the real recurring entity behind obscure charge IDs.',
    leftLabel: 'Masked Raw String',
    rightLabel: 'Clean Resolved',
    leftValue: 'AMZN*MKTP_US*8481',
    leftValueClass: 'line-through opacity-60',
    rightValue: 'Audible Gold Plan',
    rightValueClass: 'text-primary font-bold',
  },
  {
    icon: 'join_inner',
    iconBoxClass:
      'bg-tertiary-fixed text-tertiary group-hover:bg-tertiary group-hover:text-on-tertiary',
    title: 'Duplicate Intelligence',
    description:
      'Our capability taxonomy evaluates overlap across streaming, VPNs, design tools, and generative AI. It flags when two products are serving the identical functional purpose.',
    leftLabel: 'Category Conflict',
    rightLabel: 'Potential Cut',
    leftValue: 'NordVPN + ExpressVPN',
    leftValueClass: 'font-bold',
    rightValue: '$12.95/mo Save',
    rightValueClass: 'text-tertiary font-bold',
  },
  {
    icon: 'alarm_on',
    iconBoxClass:
      'bg-secondary-fixed text-secondary group-hover:bg-secondary group-hover:text-on-secondary',
    title: 'Pre-Charge Renewal Alerts',
    description:
      'Never get shocked by an annual $380 renewal slip again. ESSARA pings you 72 hours before payment processing, accompanied by one-tap cancellation links.',
    leftLabel: 'Next Big Renewal',
    rightLabel: 'Notice Window',
    leftValue: 'Figma Annual Team',
    leftValueClass: 'font-bold',
    rightValue: 'In 3 Days ($180)',
    rightValueClass: 'text-secondary font-bold',
  },
];

// Precision Subscription Management section (copied 1:1 from old_frontend/index/index.html).
export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="w-full py-20 px-6 lg:px-12 bg-surface-container-low border-t-2 border-b-2 border-on-surface"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-label-md text-label-md uppercase tracking-wider text-primary font-bold">
              <span className="material-symbols-outlined text-base">architecture</span>
              <span>Feature Suite 01</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
              Precision Subscription Management
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Built from scratch for unyielding audit accuracy. No estimated categorizations or vague charts—just razor-sharp, actionable ledger control.
            </p>
          </div>
          <div className="hidden md:block">
            <span className="px-4 py-2 bg-surface-container-lowest border-2 border-on-surface rounded-lg shadow-[3px_3px_0px_var(--shadow-color)] font-label-md text-label-md uppercase font-bold text-on-surface">
              Deterministic Engine
            </span>
          </div>
        </div>

        {/* 3 Structured Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-surface-container-lowest border-2 border-on-surface rounded-xl p-6 shadow-[5px_5px_0px_var(--shadow-color)] hover:-translate-y-1 hover:shadow-[7px_7px_0px_var(--shadow-color)] transition-all flex flex-col justify-between gap-6 group"
            >
              <div className="flex flex-col gap-4">
                <div
                  className={`w-12 h-12 rounded-lg border-2 border-on-surface flex items-center justify-center shadow-[3px_3px_0px_var(--shadow-color)] transition-colors ${feature.iconBoxClass}`}
                >
                  <span className="material-symbols-outlined text-2xl">{feature.icon}</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {feature.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {feature.description}
                </p>
              </div>
              <div className="bg-surface-container p-3 rounded-lg border-2 border-on-surface">
                <div className="flex items-center justify-between font-label-sm text-label-sm uppercase font-bold text-on-surface-variant pb-1">
                  <span>{feature.leftLabel}</span>
                  <span>{feature.rightLabel}</span>
                </div>
                <div className="flex items-center justify-between font-label-md text-label-md text-on-surface">
                  <span className={feature.leftValueClass}>{feature.leftValue}</span>
                  <span className={feature.rightValueClass}>{feature.rightValue}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
