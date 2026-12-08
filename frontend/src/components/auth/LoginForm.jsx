import { useState } from 'react';

// Controlled Login form (copied 1:1 from old_frontend/login/login.html).
export default function LoginForm({ onSubmit, fieldErrors = {}, submitting = false }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ email: email.trim(), password });
    }
  };

  return (
    <form className="space-y-5" id="form-login" noValidate onSubmit={handleSubmit}>
      <div className="space-y-1.5">
        <label className="font-label-md text-label-md text-on-surface block" htmlFor="login-email">
          Work Email Address
        </label>
        <div className="relative">
          <input
            className={`form-input w-full px-3.5 py-2.5 bg-surface-container-lowest text-on-surface font-body-md text-body-md border-2 border-on-surface rounded-lg placeholder:text-outline focus:outline-none focus:border-primary-container focus:shadow-[3px_3px_0px_#4338ca] transition-all${
              fieldErrors.email ? ' has-error' : ''
            }`}
            id="login-email"
            placeholder="name@company.com"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <span className="material-symbols-outlined absolute right-3 top-2.5 text-outline text-xl pointer-events-none">
            mail
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            className="font-label-md text-label-md text-on-surface block"
            htmlFor="login-password"
          >
            Password
          </label>
        </div>
        <div className="relative">
          <input
            className={`form-input w-full px-3.5 py-2.5 bg-surface-container-lowest text-on-surface font-body-md text-body-md border-2 border-on-surface rounded-lg placeholder:text-outline focus:outline-none focus:border-primary-container focus:shadow-[3px_3px_0px_#4338ca] transition-all${
              fieldErrors.password ? ' has-error' : ''
            }`}
            id="login-password"
            placeholder="••••••••••••"
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>

      <button
        className="w-full py-3 px-4 bg-primary-container text-on-primary font-headline-sm text-headline-sm rounded-lg border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-[0px_0px_0px_var(--shadow-color)] transition-all flex items-center justify-center gap-2"
        type="submit"
        id="btn-login"
        disabled={submitting}
      >
        <span>{submitting ? 'Please wait...' : 'Log in'}</span>
        <span className="material-symbols-outlined text-lg">arrow_forward</span>
      </button>
    </form>
  );
}
