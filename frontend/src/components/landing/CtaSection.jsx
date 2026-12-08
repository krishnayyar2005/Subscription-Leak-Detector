import { useState } from 'react';

// Secondary closing CTA section with email audit dispatch alert (copied 1:1 from old_frontend/index/index.html).
export default function CtaSection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Match old inline onsubmit behavior exactly.
    alert('Verification audit link dispatched to ' + email);
  };

  return (
    <section className="w-full py-20 px-6 lg:px-12 bg-surface">
      <div className="max-w-5xl mx-auto">
        <div className="w-full bg-primary text-on-primary border-2 border-on-surface rounded-2xl p-8 lg:p-14 shadow-[8px_8px_0px_var(--shadow-color)] flex flex-col items-center text-center gap-8 relative overflow-hidden">
          {/* Decorative geometric background badge */}
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary-container rounded-full border-2 border-on-surface opacity-40 pointer-events-none"></div>
          <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-secondary-container rounded-full border-2 border-on-surface opacity-30 pointer-events-none"></div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-surface-container-lowest text-on-surface border-2 border-on-surface rounded-full shadow-[3px_3px_0px_var(--shadow-color)] font-label-sm text-label-sm uppercase font-bold">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            Immediate 14-Day Full Access
          </div>

          <div className="flex flex-col gap-3 max-w-2xl z-10">
            <h2 className="font-headline-lg text-headline-lg font-bold tracking-tight">
              Ready to stop the leak?
            </h2>
            <p className="font-body-lg text-body-lg text-on-primary-container">
              Connect in 2 minutes. Audit your full SaaS and personal subscriptions stack. Cancel what you don&apos;t use, optimize what you keep.
            </p>
          </div>

          {/* Conversion Form with Solid Shadow Input */}
          <form
            className="w-full max-w-md flex flex-col sm:flex-row items-center gap-3 z-10"
            onSubmit={handleSubmit}
          >
            <input
              className="w-full px-4 py-3.5 bg-surface-container-lowest text-on-surface placeholder:text-outline border-2 border-on-surface rounded-lg shadow-[4px_4px_0px_var(--shadow-color)] focus:outline-none focus:border-secondary transition-all font-body-md text-body-md"
              placeholder="Enter your work or personal email..."
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              className="w-full sm:w-auto shrink-0 px-8 py-3.5 bg-secondary-container text-on-secondary-fixed font-headline-sm text-headline-sm border-2 border-on-surface rounded-lg shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer font-bold"
              type="submit"
            >
              Audit Stack
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-label-sm uppercase tracking-wider text-on-primary-container z-10">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">verified_user</span> No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">bolt</span> Instant statement parse
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">cancel</span> One-click cancel
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
