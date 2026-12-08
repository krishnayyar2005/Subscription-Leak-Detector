// Overview page header (pill, title, and description; stacks above content below lg, sticky side column on lg+).
export default function DashboardHeader() {
  return (
    <header className="flex flex-col gap-space-xs pb-space-lg border-b-2 border-on-surface lg:pb-0 lg:pr-space-lg lg:border-b-0 lg:border-r-2 lg:sticky lg:top-28 lg:self-start">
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
    </header>
  );
}
