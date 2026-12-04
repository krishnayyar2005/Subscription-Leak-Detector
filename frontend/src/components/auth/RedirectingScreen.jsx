// Transitional screen shown after login or when visiting /login while already authenticated (matches old_frontend/js/script.js).
export default function RedirectingScreen() {
  return (
    <div className="auth-main">
      <div className="text-center">
        <span
          className="material-symbols-outlined font-display text-primary animate-fade-in"
          style={{ fontSize: 48, fontVariationSettings: "'FILL' 1" }}
        >
          sync
        </span>
        <h2 className="font-headline mt-4">Redirecting to Dashboard...</h2>
      </div>
    </div>
  );
}
