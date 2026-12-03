// Temporary Step 2 smoke test page (will be replaced in Step 3).
export default function App() {
  return (
    <main className="min-h-screen p-margin-desktop flex flex-col items-start gap-space-lg">
      <h1 className="font-headline-lg text-headline-lg text-on-surface">
        ESSARA
      </h1>

      <button
        type="button"
        className="font-label-lg text-label-lg text-on-primary bg-primary border-2 border-on-surface px-space-lg py-2 rounded-lg shadow-[4px_4px_0px_#1a1a28] flex items-center gap-2"
      >
        <span className="material-symbols-outlined">pie_chart</span>
        <span>Primary Action</span>
      </button>

      <div className="glass-card bg-surface-container-lowest border-2 border-on-surface p-space-lg w-full max-w-md !h-auto !justify-start">
        <div className="relative z-10 flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">menu</span>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Theme test: add class &apos;dark&apos; to &lt;html&gt; in devtools to preview dark mode
          </p>
        </div>
      </div>
    </main>
  );
}
