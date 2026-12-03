// TEMPORARY: used by the remaining placeholder pages to test routes and the theme toggle until the Sidebar exists (Step 12).
import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme.js';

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

  return (
    <nav className="mt-space-lg flex flex-wrap items-center gap-space-sm">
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
    </nav>
  );
}
