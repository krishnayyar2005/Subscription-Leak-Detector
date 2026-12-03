// TEMPORARY: used only for testing routes. Delete when the real Navbar/Sidebar exist (Steps 5 and 12).
import { Link } from 'react-router-dom';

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
  return (
    <nav className="mt-space-lg flex flex-wrap gap-space-sm">
      {DEV_ROUTES.map((route) => (
        <Link
          key={route.to}
          to={route.to}
          className="font-label-md text-label-md text-on-surface border-2 border-on-surface px-space-md py-1 rounded bg-surface-container-lowest hover:bg-surface-container transition-colors"
        >
          {route.label}
        </Link>
      ))}
    </nav>
  );
}
