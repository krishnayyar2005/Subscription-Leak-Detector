import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthErrorBanner from '../components/auth/AuthErrorBanner.jsx';
import LoginForm from '../components/auth/LoginForm.jsx';
import SignupForm from '../components/auth/SignupForm.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

// Login / Sign up page (copied 1:1 from old_frontend/login/login.html; validation & API submission wired in Step 10).
export default function LoginPage() {
  useDocumentTitle('ESSARA - Authentication');

  const location = useLocation();
  const navigate = useNavigate();

  // Tab state is driven by the URL hash (#signup vs default login) so Back/Forward and #signup links stay in sync.
  const isSignup = location.hash === '#signup';

  // set by the submit handlers in Step 10
  const [errorMessage, setErrorMessage] = useState('');

  // Clear the error banner whenever the active tab changes.
  useEffect(() => {
    setErrorMessage('');
  }, [isSignup]);

  return (
    <main className="w-full min-h-screen bg-surface flex items-center justify-center p-4 sm:p-8">
      <div className="flex flex-col w-full">
        <div className="relative w-full max-w-lg mx-auto my-auto flex flex-col items-center">
          {/* Subtle Background Geometric Accents */}
          <div className="absolute -top-10 -left-12 w-28 h-28 bg-surface-container-high rounded-full -z-10 pointer-events-none opacity-60"></div>
          <div className="absolute top-1/2 -right-16 w-32 h-32 bg-secondary-container/20 rounded-xl rotate-12 -z-10 pointer-events-none"></div>
          <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-primary-fixed/40 rounded-lg -rotate-6 -z-10 pointer-events-none"></div>
          <div className="absolute -bottom-12 right-12 w-24 h-24 border-2 border-outline-variant/40 rounded-full border-dashed -z-10 pointer-events-none"></div>

          {/* Main Solid Card Layout */}
          <div className="w-full bg-surface-container-lowest border-2 border-on-surface rounded-xl overflow-hidden shadow-[6px_6px_0px_#1e1b4b] transition-all">
            {/* Top Branding Section */}
            <div className="p-6 sm:p-8 pb-6 bg-surface-container-low border-b-2 border-on-surface">
              <div className="flex items-center justify-between mb-4">
                <Link to="/" className="flex items-center gap-2 text-on-surface">
                  <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary flex items-center justify-center border-2 border-on-surface shadow-[2px_2px_0px_#1e1b4b]">
                    <span className="material-symbols-outlined text-xl">account_balance_wallet</span>
                  </div>
                  <span className="font-display text-headline-sm uppercase tracking-tight text-on-surface">
                    ESSARA
                  </span>
                </Link>
                <span className="font-label-sm text-on-surface-variant bg-surface-container px-2.5 py-1 rounded-full border border-on-surface uppercase tracking-wider">
                  Audit v2.4
                </span>
              </div>
              <h1 className="font-headline-md text-headline-md text-on-surface mb-1">
                Welcome to ESSARA
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Identify subscription leaks and duplicate software in seconds.
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="grid grid-cols-2 bg-surface-container-high border-b-2 border-on-surface p-1.5 gap-1.5">
              <button
                type="button"
                className={`py-2.5 px-4 font-label-lg text-label-lg rounded-lg transition-all flex items-center justify-center gap-2 ${
                  !isSignup ? 'auth-tab-active' : 'auth-tab-inactive'
                }`}
                id="tab-login"
                onClick={() => navigate('/login')}
              >
                <span className="material-symbols-outlined text-base">login</span>
                Log in
              </button>
              <button
                type="button"
                className={`py-2.5 px-4 font-label-lg text-label-lg rounded-lg transition-all flex items-center justify-center gap-2 ${
                  isSignup ? 'auth-tab-active' : 'auth-tab-inactive'
                }`}
                id="tab-signup"
                onClick={() => navigate('/login#signup')}
              >
                <span className="material-symbols-outlined text-base">person_add</span>
                Sign up
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Inline Warning / Error Validation Box */}
              <AuthErrorBanner
                message={errorMessage}
                onClose={() => setErrorMessage('')}
              />

              {/* Keyed by tab so switching tabs unmounts/remounts and clears all inputs (matching old switchTab) */}
              {isSignup ? <SignupForm key="signup" /> : <LoginForm key="login" />}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
