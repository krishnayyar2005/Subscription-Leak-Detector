// Inline warning / error validation alert box for the login and signup forms (copied 1:1 from old_frontend/login/login.html).
export default function AuthErrorBanner({ message, onClose }) {
  if (!message) return null;

  return (
    <div
      className="flex items-start gap-3 p-3.5 bg-error-container text-on-error-container border-2 border-error rounded-lg shadow-[3px_3px_0px_#93000a] transition-all"
      id="error-banner"
    >
      <span className="material-symbols-outlined text-error shrink-0 mt-0.5">error</span>
      <div className="flex-1 min-w-0">
        <p className="font-label-md text-label-md font-bold uppercase tracking-wider text-error">
          Validation Alert
        </p>
        <p className="font-body-sm text-body-sm text-on-error-container mt-0.5" id="error-message">
          {message}
        </p>
      </div>
      <button
        className="text-on-error-container hover:text-error shrink-0"
        type="button"
        aria-label="Dismiss error"
        onClick={onClose}
      >
        <span className="material-symbols-outlined text-lg">close</span>
      </button>
    </div>
  );
}
