import { useState } from 'react';

// Controlled Sign up form (copied 1:1 from old_frontend/login/login.html).
export default function SignupForm({ onSubmit, fieldErrors = {}, submitting = false }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ name: name.trim(), email: email.trim(), password });
    }
  };

  return (
    <form className="space-y-5" id="form-signup" noValidate onSubmit={handleSubmit}>
      <div className="space-y-1.5">
        <label className="font-label-md text-label-md text-on-surface block" htmlFor="signup-name">
          Full Name
        </label>
        <div className="relative">
          <input
            className={`form-input w-full px-3.5 py-2.5 bg-surface-container-lowest text-on-surface font-body-md text-body-md border-2 border-on-surface rounded-lg placeholder:text-outline focus:outline-none focus:border-primary-container focus:shadow-[3px_3px_0px_#4338ca] transition-all${
              fieldErrors.name ? ' has-error' : ''
            }`}
            id="signup-name"
            placeholder="Alex Chen"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <span className="material-symbols-outlined absolute right-3 top-2.5 text-outline text-xl pointer-events-none">
            badge
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="font-label-md text-label-md text-on-surface block" htmlFor="signup-email">
          Work Email Address
        </label>
        <div className="relative">
          <input
            className={`form-input w-full px-3.5 py-2.5 bg-surface-container-lowest text-on-surface font-body-md text-body-md border-2 border-on-surface rounded-lg placeholder:text-outline focus:outline-none focus:border-primary-container focus:shadow-[3px_3px_0px_#4338ca] transition-all${
              fieldErrors.email ? ' has-error' : ''
            }`}
            id="signup-email"
            placeholder="alex@company.com"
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
        <label
          className="font-label-md text-label-md text-on-surface block"
          htmlFor="signup-password"
        >
          Create Password
        </label>
        <div className="relative">
          <input
            className={`form-input w-full px-3.5 py-2.5 bg-surface-container-lowest text-on-surface font-body-md text-body-md border-2 border-on-surface rounded-lg placeholder:text-outline focus:outline-none focus:border-primary-container focus:shadow-[3px_3px_0px_#4338ca] transition-all${
              fieldErrors.password ? ' has-error' : ''
            }`}
            id="signup-password"
            minLength={8}
            placeholder="Min 8 characters, 1 uppercase, 1 special character"
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>

      <button
        className="w-full py-3 px-4 bg-secondary text-on-secondary font-headline-sm text-headline-sm rounded-lg border-2 border-on-surface shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-[0px_0px_0px_var(--shadow-color)] transition-all flex items-center justify-center gap-2"
        type="submit"
        id="btn-signup"
        disabled={submitting}
      >
        <span>{submitting ? 'Please wait...' : 'Create Account'}</span>
        <span className="material-symbols-outlined text-lg">bolt</span>
      </button>
    </form>
  );
}
