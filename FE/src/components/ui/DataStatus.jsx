import { useEffect, useState } from 'react';

// Displays a neo-brutalist loading or error strip directly under a page header; renders nothing when idle.
export default function DataStatus({ loading, error, onRetry }) {
  const [slow, setSlow] = useState(false);

  // Show the cold-start hint only if loading takes longer than 5 seconds.
  useEffect(() => {
    if (!loading) return undefined;
    const timer = setTimeout(() => {
      setSlow(true);
    }, 5000);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [loading]);

  if (loading) {
    return (
      <div className="border-2 border-on-surface bg-surface-container-lowest rounded-lg shadow-[4px_4px_0px_var(--shadow-color)] p-space-md flex items-center gap-space-sm">
        <span className="material-symbols-outlined animate-spin text-primary">
          progress_activity
        </span>
        <div className="flex flex-col">
          <span className="font-label-md text-label-md text-on-surface font-bold">
            Loading your data...
          </span>
          {slow && (
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              The server may be waking up, this can take up to 30 seconds.
            </span>
          )}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="border-2 border-on-surface bg-error-container text-on-error-container rounded-lg shadow-[4px_4px_0px_var(--shadow-color)] p-space-md flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-sm">
          <span className="material-symbols-outlined text-error">error</span>
          <span className="font-body-md text-body-md font-medium">
            {`Couldn't load your data. ${error}`}
          </span>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="px-space-md py-1.5 bg-primary text-on-primary font-label-md text-label-md rounded-lg border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--shadow-color)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
        >
          Try again
        </button>
      </div>
    );
  }

  return null;
}
