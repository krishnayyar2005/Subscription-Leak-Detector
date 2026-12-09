import { Link, useNavigate } from 'react-router-dom';

// Hero section with value proposition, CTAs, and interactive overlap radar card (copied 1:1 from old_frontend/index/index.html).
export default function HeroSection({ onWatchDemo }) {
  const navigate = useNavigate();
  return (
    <section
      id="overview"
      className="relative w-full py-16 lg:py-24 px-6 lg:px-12 bg-surface"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Copy & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 z-10">
          {/* Category Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-surface-container-high border-2 border-on-surface rounded-full shadow-[3px_3px_0px_var(--shadow-color)]">
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary animate-pulse"></span>
            <span className="font-label-md text-label-md uppercase text-on-surface font-bold">
              Continuous SaaS &amp; Household Audit
            </span>
          </div>

          {/* Master Headline */}
          <h1 className="font-display text-display text-on-surface font-bold tracking-tight">
            Stop the{' '}
            <span className="bg-tertiary text-on-tertiary px-3 py-0.5 inline-block -rotate-1 rounded-sm shadow-[4px_4px_0px_var(--shadow-color)]">
              Subscription
            </span>{' '}
            Leak.
          </h1>

          {/* Subheadline */}
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            Duplicate AI assistants, orphaned cloud instances, forgotten workout apps, and stealth auto-renewals. ESSARA cross-examines your micro-billing channels and recovers tactile cash in real time.
          </p>

          {/* CTA Buttons Row */}
          <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
            <Link
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-headline-sm text-headline-sm text-on-primary bg-primary border-2 border-on-surface px-8 py-4 rounded-lg shadow-[6px_6px_0px_var(--shadow-color)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              to="/login#signup"
            >
              <span>Start Stopping Leaks</span>
              <span className="material-symbols-outlined font-bold">arrow_forward</span>
            </Link>

            {/* Opens the interactive demo lightbox modal */}
            <button
              type="button"
              onClick={onWatchDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-label-lg text-label-lg text-on-surface bg-surface-container-lowest border-2 border-on-surface px-6 py-4 rounded-lg shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-primary">play_circle</span>
              <span>Watch 2-Min Demo</span>
            </button>
          </div>

          {/* Trust Stamp */}
          <div className="flex items-center gap-4 pt-4 text-on-surface-variant font-label-md text-label-md">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-on-surface bg-secondary-container flex items-center justify-center font-bold text-xs text-on-secondary-fixed">
                JD
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-on-surface bg-primary-fixed flex items-center justify-center font-bold text-xs text-on-primary-fixed">
                MR
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-on-surface bg-tertiary-fixed flex items-center justify-center font-bold text-xs text-on-tertiary-fixed">
                SL
              </div>
            </div>
            <span>
              Guaranteed ROI: Average household reclaims <strong>$148/month</strong>
            </span>
          </div>
        </div>

        {/* Right Column: Tactile Hero Interactive Visualizer & Overlap Radar */}
        <div className="lg:col-span-5 relative">
          {/* Floating Accent 1: Savings Flag */}
          <div className="absolute -top-6 -left-2 sm:-left-6 z-20 bg-secondary-container text-on-secondary-fixed px-4 py-2 border-2 border-on-surface rounded-md shadow-[4px_4px_0px_var(--shadow-color)] -rotate-3 hover:rotate-0 transition-transform cursor-pointer">
            <div className="font-label-sm text-label-sm uppercase tracking-wider font-bold">
              Monthly Waste Removed
            </div>
            <div className="font-tabular-stat text-tabular-stat leading-tight">
              -$42.00/mo
            </div>
          </div>

          {/* Floating Accent 2: Urgent Redundancy Badge */}
          <div className="absolute -bottom-6 -right-2 sm:-right-4 z-20 bg-tertiary text-on-tertiary px-4 py-2.5 border-2 border-on-surface rounded-md shadow-[5px_5px_0px_var(--shadow-color)] rotate-2 hover:rotate-0 transition-transform">
            <div className="flex items-center gap-1.5 font-label-sm text-label-sm uppercase font-bold">
              <span className="material-symbols-outlined text-sm">warning</span>
              <span>Duplicate AI Tools Detected!</span>
            </div>
            <div className="font-body-sm text-body-sm opacity-90">
              ChatGPT Plus &amp; Claude Pro active
            </div>
          </div>

          {/* Main Focal Card: Radar Overlap Engine */}
          <div className="w-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[8px_8px_0px_var(--shadow-color)] p-6 flex flex-col gap-5 relative">
            <div className="flex items-center justify-between border-b-2 border-on-surface pb-4">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-error border border-on-surface"></span>
                <span className="w-3.5 h-3.5 rounded-full bg-secondary-fixed-dim border border-on-surface"></span>
                <span className="w-3.5 h-3.5 rounded-full bg-primary-fixed border border-on-surface"></span>
                <span className="ml-2 font-label-md text-label-md text-on-surface uppercase font-bold">
                  ESSARA Stack Inspector
                </span>
              </div>
              <span className="px-2 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm border border-on-surface rounded">
                3 LEAKS FOUND
              </span>
            </div>

            {/* Overlap Demonstration Box 1 */}
            <div className="bg-surface-container border-2 border-on-surface rounded-lg p-3.5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant font-bold">
                  Functional Collision: Cloud Storage
                </span>
                <span className="text-tertiary font-label-md text-label-md font-bold">
                  High Overlap (94%)
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="bg-surface-container-lowest p-2 border-2 border-on-surface rounded flex items-center justify-between">
                  <div>
                    <div className="font-title-md text-title-md font-bold">Dropbox 2TB</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      $11.99/mo
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant">
                    folder_copy
                  </span>
                </div>
                <div className="bg-surface-container-lowest p-2 border-2 border-on-surface rounded flex items-center justify-between">
                  <div>
                    <div className="font-title-md text-title-md font-bold">Google One 2TB</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      $9.99/mo
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant">
                    cloud
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Both sync Desktop files simultaneously
                </span>
                <button
                  type="button"
                  onClick={() => navigate('/login#signup')}
                  className="px-2.5 py-1 bg-tertiary-container text-on-tertiary font-label-sm text-label-sm border-2 border-on-surface rounded shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                >
                  Consolidate Now
                </button>
              </div>
            </div>

            {/* Overlap Demonstration Box 2 */}
            <div className="bg-surface-container-low border-2 border-on-surface rounded-lg p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-primary-container text-on-primary flex items-center justify-center font-bold border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)]">
                  <span className="material-symbols-outlined">smart_toy</span>
                </div>
                <div>
                  <div className="font-title-md text-title-md font-bold">
                    GitHub Copilot + Cursor Pro
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Identical model access detected
                  </div>
                </div>
              </div>
              <span className="font-tabular-stat text-tabular-stat text-tertiary">
                -$20.00
              </span>
            </div>

            {/* Micro Telemetry Footer */}
            <div className="pt-2 flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant border-t border-outline-variant">
              <span>Linked: Chase Personal, Amex Platinum, Apple Pay</span>
              <span className="text-secondary font-bold">Sync: 12 seconds ago</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
