// TEMPORARY: used by the remaining placeholder pages to test routes, theme toggle, API connectivity, and auth until the Sidebar exists (Step 12).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme.js';
import { useAuth } from '../hooks/useAuth.js';
import { API_URL, apiRequest } from '../services/api.js';

const DEV_ROUTES = [
  { label: 'Landing', to: '/' },
  { label: 'Login', to: '/login' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Subscriptions', to: '/subscriptions' },
  { label: 'Overlaps', to: '/overlaps' },
  { label: 'Reports', to: '/reports' },
  { label: 'Budget', to: '/budget' },
  { label: 'Calendar', to: '/calendar' },
];

export default function DevNav() {
  const { isDark, toggleTheme } = useTheme();
  const { user, isAuthenticated, login, logout } = useAuth();

  // TEMPORARY, remove in Step 12
  const [apiResult, setApiResult] = useState(null);
  const [testingApi, setTestingApi] = useState(false);

  // TEMPORARY, remove in Step 12
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authResult, setAuthResult] = useState(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // TEMPORARY, remove in Step 12
  const handleTestApi = async () => {
    setTestingApi(true);
    const res = await apiRequest('/subscriptions');
    setApiResult(res);
    setTestingApi(false);
  };

  // TEMPORARY, remove in Step 12
  const handleTestLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    const res = await login(email, password);
    setAuthResult({
      status: res.status,
      message: res.data && res.data.message ? res.data.message : '(no message)',
    });
    setLoggingIn(false);
  };

  return (
    <div className="mt-space-lg space-y-4">
      <nav className="flex flex-wrap items-center gap-space-sm">
        {DEV_ROUTES.map((route) => (
          <Link
            key={route.to}
            to={route.to}
            className="font-label-md text-label-md text-on-surface border-2 border-on-surface px-space-md py-1 rounded bg-surface-container-lowest hover:bg-surface-container transition-colors"
          >
            {route.label}
          </Link>
        ))}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle Dark Mode"
          className="p-2 bg-surface-container-low border-2 border-on-surface rounded-lg shadow-[2px_2px_0px_#1a1a28] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#1a1a28] transition-all"
        >
          <span className="material-symbols-outlined text-on-surface text-xl">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        {/* TEMPORARY, remove in Step 12 */}
        <button
          type="button"
          onClick={handleTestApi}
          disabled={testingApi}
          className="font-label-md text-label-md text-on-primary bg-primary border-2 border-on-surface px-space-md py-1.5 rounded-lg shadow-[2px_2px_0px_#1a1a28] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all disabled:opacity-60"
        >
          {testingApi ? 'Testing...' : 'Test API'}
        </button>
      </nav>

      {/* TEMPORARY, remove in Step 12 */}
      <div className="p-4 bg-surface-container-low border-2 border-on-surface rounded-lg space-y-3 max-w-xl">
        <p className="font-label-md text-label-md text-on-surface">
          {isAuthenticated
            ? `Auth: logged in as ${user.name} (${user.email})`
            : 'Auth: logged out'}
        </p>

        <form onSubmit={handleTestLogin} className="flex flex-wrap items-center gap-2">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="px-3 py-1.5 bg-surface-container-lowest text-on-surface border-2 border-on-surface rounded text-sm"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="px-3 py-1.5 bg-surface-container-lowest text-on-surface border-2 border-on-surface rounded text-sm"
          />
          <button
            type="submit"
            disabled={loggingIn}
            className="font-label-md text-label-md text-on-primary bg-primary border-2 border-on-surface px-3 py-1.5 rounded shadow-[2px_2px_0px_#1a1a28] disabled:opacity-60"
          >
            {loggingIn ? 'Logging in...' : 'Test Login'}
          </button>
          <button
            type="button"
            onClick={() => {
              logout();
              setAuthResult(null);
            }}
            className="font-label-md text-label-md text-on-surface bg-surface-container-lowest border-2 border-on-surface px-3 py-1.5 rounded shadow-[2px_2px_0px_#1a1a28]"
          >
            Test Logout
          </button>
        </form>

        {authResult && (
          <p className="text-xs font-body-sm text-on-surface-variant">
            Status {authResult.status}: {authResult.message}
          </p>
        )}
      </div>

      {/* TEMPORARY, remove in Step 12 */}
      {apiResult && (
        <pre className="p-3 bg-surface-container-low border-2 border-on-surface rounded-lg text-xs text-on-surface overflow-x-auto">
          {`API_URL: ${API_URL}\n` + JSON.stringify(apiResult, null, 2)}
        </pre>
      )}
    </div>
  );
}
