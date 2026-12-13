import { Link } from 'react-router-dom';

// Interactive Demo Modal Lightbox triggered by the Hero "Watch 2-Min Demo" button (copied 1:1 from old_frontend/index/index.html).
export default function DemoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[10px_10px_0px_var(--shadow-color)] p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-on-surface pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">smart_display</span>
            <span className="font-headline-sm text-headline-sm font-bold">
              ESSARA Live Audit Engine
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo modal"
            className="w-8 h-8 rounded border-2 border-on-surface flex items-center justify-center hover:bg-surface-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        <div className="bg-surface-container-high border-2 border-on-surface rounded-lg p-6 flex flex-col items-center justify-center gap-4 text-center min-h-[13rem] sm:aspect-video">
          <span className="material-symbols-outlined text-6xl text-primary animate-bounce">
            tune
          </span>
          <div>
            <h4 className="font-title-lg text-title-lg font-bold">
              Real-Time Simulation Sandbox
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
              Scanning simulated statement for recurring duplicate licenses across AWS, Notion, Spotify, and Midjourney.
            </p>
          </div>
          <div className="w-full max-w-xs bg-surface-container-lowest rounded-full h-3 border border-on-surface overflow-hidden">
            <div className="bg-secondary h-full w-3/4 animate-pulse"></div>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 font-label-md text-label-md border-2 border-on-surface rounded shadow-[2px_2px_0px_var(--shadow-color)] hover:bg-surface-container transition-all"
          >
            Close Window
          </button>
          <Link
            className="px-6 py-2.5 bg-primary text-on-primary font-label-md text-label-md border-2 border-on-surface rounded shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 transition-all"
            to="/login#signup"
          >
            Create Account Free
          </Link>
        </div>
      </div>
    </div>
  );
}
