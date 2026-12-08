import { useTheme } from '../../hooks/useTheme.js';

// Interactive Top Control Bar / Ambient Marquee Bar (copied 1:1 from old_frontend/index/index.html).
export default function LandingTopBar() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="w-full bg-primary text-on-primary py-2.5 px-4 overflow-hidden border-b-2 border-on-surface">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-secondary-container text-on-secondary-fixed text-xs font-bold">
            ✓
          </span>
          <p className="font-label-md text-label-md tracking-wide uppercase">
            Audit Engine v2.4 Live • Detected $4.8M in Overlapping Subscriptions This Week
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-4">
          <span className="font-label-sm text-label-sm opacity-80">
            SOC2 Certified • Bank-Grade 256-bit AES
          </span>
          <button
            type="button"
            aria-label="Toggle display theme"
            onClick={toggleTheme}
            className="px-2.5 py-1 text-xs font-label-md uppercase bg-surface-container-lowest text-on-surface border-2 border-on-surface rounded shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
            <span>{isDark ? 'Dark Grid' : 'Light Grid'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
